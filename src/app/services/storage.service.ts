import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly PREFIX = 'ironlog:v2:';
  private readonly OLD_PREFIX = 'ironlog:v1:';
  private inMemoryFallback = new Map<string, string>();
  private debounceTimeouts = new Map<string, any>();

  constructor() {
    this.runMigrationIfNeeded();
  }

  private isLocalStorageAvailable(): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return false;
      }
      const testKey = `${this.PREFIX}__test__`;
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Migrate data from ironlog:v1: to ironlog:v2:
   * Maps Sat->Day 1, Sun->Day 2, Mon->Day 3, Tue->Day 5, Wed->Day 6, Thu->Day 7, Fri->Day 4
   */
  public runMigrationIfNeeded(): void {
    if (!this.isLocalStorageAvailable()) return;

    try {
      const v2MonthKey = `${this.PREFIX}active_month`;
      const v1MonthKey = `${this.OLD_PREFIX}active_month`;

      if (!window.localStorage.getItem(v2MonthKey)) {
        const oldMonthRaw = window.localStorage.getItem(v1MonthKey);
        if (oldMonthRaw) {
          try {
            const oldMonth = JSON.parse(oldMonthRaw);
            const migratedMonth = this.migrateMonthData(oldMonth);
            window.localStorage.setItem(v2MonthKey, JSON.stringify(migratedMonth));
          } catch (e) {
            console.warn('[StorageService] Error migrating active_month:', e);
          }
        }
      }

      const v2ArchivedKey = `${this.PREFIX}archived_months`;
      const v1ArchivedKey = `${this.OLD_PREFIX}archived_months`;
      if (!window.localStorage.getItem(v2ArchivedKey)) {
        const oldArchivedRaw = window.localStorage.getItem(v1ArchivedKey);
        if (oldArchivedRaw) {
          try {
            const oldArchives = JSON.parse(oldArchivedRaw);
            if (Array.isArray(oldArchives)) {
              const migrated = oldArchives.map(m => this.migrateMonthData(m));
              window.localStorage.setItem(v2ArchivedKey, JSON.stringify(migrated));
            }
          } catch (e) {
            console.warn('[StorageService] Error migrating archived_months:', e);
          }
        }
      }

      // Migrate supplements log if present
      const v2SuppsKey = `${this.PREFIX}supplements_log`;
      const v1SuppsKey = `${this.OLD_PREFIX}supplements_log`;
      if (!window.localStorage.getItem(v2SuppsKey)) {
        const oldSupps = window.localStorage.getItem(v1SuppsKey);
        if (oldSupps) {
          window.localStorage.setItem(v2SuppsKey, oldSupps);
        }
      }
    } catch (err) {
      console.warn('[StorageService] Migration check encountered an error:', err);
    }
  }

  public migrateMonthData(month: any): any {
    if (!month || !month.logs) return month;

    const dayIdMap: Record<string, string> = {
      'push-1': 'day-1',
      'sat': 'day-1',
      'pull-1': 'day-2',
      'sun': 'day-2',
      'legs-1': 'day-3',
      'mon': 'day-3',
      'rest': 'day-4',
      'fri': 'day-4',
      'push-2': 'day-5',
      'tue': 'day-5',
      'pull-2': 'day-6',
      'wed': 'day-6',
      'legs-2': 'day-7',
      'thu': 'day-7'
    };

    const newLogs: Record<string, any> = {};
    for (const [key, val] of Object.entries(month.logs)) {
      const match = key.match(/^w(\d+)_(.+)$/);
      if (match) {
        const weekNo = match[1];
        const oldDayId = match[2];
        const newDayId = dayIdMap[oldDayId] || oldDayId;
        newLogs[`w${weekNo}_${newDayId}`] = val;
      } else {
        newLogs[key] = val;
      }
    }

    return {
      ...month,
      logs: newLogs
    };
  }

  public getItem<T>(key: string, defaultValue: T): T {
    const fullKey = `${this.PREFIX}${key}`;
    try {
      let raw: string | null = null;
      if (this.isLocalStorageAvailable()) {
        raw = window.localStorage.getItem(fullKey);
      } else {
        raw = this.inMemoryFallback.get(fullKey) || null;
      }

      if (raw === null || raw === undefined) {
        return defaultValue;
      }
      return JSON.parse(raw) as T;
    } catch (err) {
      console.warn(`[StorageService] Failed to read key "${key}", returning default`, err);
      return defaultValue;
    }
  }

  public setItem<T>(key: string, value: T): boolean {
    const fullKey = `${this.PREFIX}${key}`;
    try {
      const serialized = JSON.stringify(value);
      if (this.isLocalStorageAvailable()) {
        window.localStorage.setItem(fullKey, serialized);
      }
      this.inMemoryFallback.set(fullKey, serialized);
      return true;
    } catch (err) {
      console.error(`[StorageService] Failed to save key "${key}" to localStorage. Storage may be full.`, err);
      try {
        this.inMemoryFallback.set(fullKey, JSON.stringify(value));
      } catch (memErr) {
        console.error('[StorageService] In-memory fallback failed', memErr);
      }
      return false;
    }
  }

  public setItemDebounced<T>(key: string, value: T, delayMs: number = 300): void {
    if (this.debounceTimeouts.has(key)) {
      clearTimeout(this.debounceTimeouts.get(key));
    }
    const timeout = setTimeout(() => {
      this.setItem(key, value);
      this.debounceTimeouts.delete(key);
    }, delayMs);
    this.debounceTimeouts.set(key, timeout);
  }

  public removeItem(key: string): boolean {
    const fullKey = `${this.PREFIX}${key}`;
    try {
      if (this.isLocalStorageAvailable()) {
        window.localStorage.removeItem(fullKey);
      }
      this.inMemoryFallback.delete(fullKey);
      return true;
    } catch (err) {
      console.warn(`[StorageService] Failed to remove key "${key}"`, err);
      return false;
    }
  }

  public clearAll(): boolean {
    try {
      if (this.isLocalStorageAvailable()) {
        const keysToRemove: string[] = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && (k.startsWith(this.PREFIX) || k.startsWith(this.OLD_PREFIX))) {
            keysToRemove.push(k);
          }
        }
        for (const k of keysToRemove) {
          window.localStorage.removeItem(k);
        }
      }
      this.inMemoryFallback.clear();
      return true;
    } catch (err) {
      console.error('[StorageService] Error clearing storage', err);
      return false;
    }
  }
}
