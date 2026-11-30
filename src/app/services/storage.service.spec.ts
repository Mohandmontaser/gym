import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    localStorage.clear();
    service = new StorageService();
  });

  it('should initialize and set/get item with ironlog:v2: prefix', () => {
    const key = 'test_item';
    const data = { hello: 'ironlog', count: 42 };

    const success = service.setItem(key, data);
    expect(success).toBe(true);

    const retrieved = service.getItem(key, null);
    expect(retrieved).toEqual(data);

    // Verify localStorage key has v2 prefix
    expect(localStorage.getItem('ironlog:v2:test_item')).not.toBeNull();
  });

  it('should return defaultValue if key does not exist', () => {
    const result = service.getItem('non_existent', 'default_val');
    expect(result).toBe('default_val');
  });

  it('should handle removeItem and clearAll', () => {
    service.setItem('item1', 'val1');
    service.setItem('item2', 'val2');

    expect(service.getItem('item1', '')).toBe('val1');
    service.removeItem('item1');
    expect(service.getItem('item1', '')).toBe('');

    service.clearAll();
    expect(service.getItem('item2', '')).toBe('');
  });

  it('should migrate old v1 logs to v2 mapping Sat->Day 1, Sun->Day 2, etc.', () => {
    localStorage.clear();
    const oldMonth = {
      id: 'm1',
      name: 'Month 1',
      logs: {
        'w1_push-1': { completed: true, exercises: { bench: { sets: [] } } },
        'w1_pull-1': { completed: false, exercises: {} },
        'w1_legs-1': { completed: false, exercises: {} },
        'w1_rest': { completed: false, exercises: {} },
        'w1_push-2': { completed: false, exercises: {} },
        'w1_pull-2': { completed: false, exercises: {} },
        'w1_legs-2': { completed: false, exercises: {} }
      }
    };
    localStorage.setItem('ironlog:v1:active_month', JSON.stringify(oldMonth));

    // Initialize new service instance to trigger migration
    const newService = new StorageService();
    const migratedMonth: any = newService.getItem('active_month', null);

    expect(migratedMonth).not.toBeNull();
    expect(migratedMonth.logs['w1_day-1']).toBeDefined();
    expect(migratedMonth.logs['w1_day-2']).toBeDefined();
    expect(migratedMonth.logs['w1_day-3']).toBeDefined();
    expect(migratedMonth.logs['w1_day-4']).toBeDefined();
    expect(migratedMonth.logs['w1_day-5']).toBeDefined();
    expect(migratedMonth.logs['w1_day-6']).toBeDefined();
    expect(migratedMonth.logs['w1_day-7']).toBeDefined();
    expect(migratedMonth.logs['w1_day-1'].completed).toBe(true);
  });

  it('should handle corrupted JSON gracefully without crashing', () => {
    localStorage.setItem('ironlog:v2:corrupt', '{bad_json:');
    const res = service.getItem('corrupt', 'fallback');
    expect(res).toBe('fallback');
  });

  it('should debounce writes when setItemDebounced is used', async () => {
    vi.useFakeTimers();
    service.setItemDebounced('debounced_key', 'first_val', 200);
    service.setItemDebounced('debounced_key', 'final_val', 200);

    expect(service.getItem('debounced_key', null)).toBeNull();

    vi.advanceTimersByTime(250);
    expect(service.getItem('debounced_key', null)).toBe('final_val');
    vi.useRealTimers();
  });
});
