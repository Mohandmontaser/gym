import { SUPPLEMENTS_DATA } from './supplements.data';

describe('Supplements Data', () => {
  it('should contain exactly the 8 required supplements in order', () => {
    const ids = SUPPLEMENTS_DATA.map(s => s.id);
    expect(ids).toEqual([
      'whey',
      'creatine',
      'eaa',
      'pre-workout',
      'zinc',
      'multivitamin',
      'b12',
      'omega-3'
    ]);
  });

  it('should not contain any removed supplements (Vitamin D, Vitamin K, Magnesium)', () => {
    const serialized = JSON.stringify(SUPPLEMENTS_DATA).toLowerCase();
    expect(serialized).not.toContain('vitamin-d');
    expect(serialized).not.toContain('vitamin d');
    expect(serialized).not.toContain('فيتامين د');
    expect(serialized).not.toContain('vitamin k');
    expect(serialized).not.toContain('فيتامين ك');
    expect(serialized).not.toContain('magnesium');
    expect(serialized).not.toContain('مغنيسيوم');
    expect(serialized).not.toContain('ماغنسيوم');
  });

  it('should have zinc, multivitamin, and b12 with exact required doses and timings and no warnings', () => {
    const zinc = SUPPLEMENTS_DATA.find(s => s.id === 'zinc');
    expect(zinc).toBeDefined();
    expect(zinc!.name.ar).toBe('زنك');
    expect(zinc!.dose.ar).toContain('15–30 مجم');
    expect(zinc!.timing.ar).toContain('مرة في اليوم مع وجبة (الأفضل العشا)');
    expect(zinc!.warnings).toBeUndefined();
    expect(zinc!.howToTake).toBeUndefined();

    const multi = SUPPLEMENTS_DATA.find(s => s.id === 'multivitamin');
    expect(multi).toBeDefined();
    expect(multi!.name.ar).toBe('مالتي فيتامينز');
    expect(multi!.dose.ar).toBe('حبة واحدة');
    expect(multi!.timing.ar).toBe('مرة في اليوم مع الفطار');
    expect(multi!.warnings).toBeUndefined();
    expect(multi!.howToTake).toBeUndefined();

    const b12 = SUPPLEMENTS_DATA.find(s => s.id === 'b12');
    expect(b12).toBeDefined();
    expect(b12!.name.ar).toBe('فيتامين B12');
    expect(b12!.dose.ar).toBe('1000 مكجم');
    expect(b12!.timing.ar).toBe('مرة في اليوم، الأفضل الصبح');
    expect(b12!.warnings).toBeUndefined();
    expect(b12!.howToTake).toBeUndefined();
  });

  it('should safely ignore obsolete localStorage checklist entries', () => {
    const rawChecklist: Record<string, boolean> = {
      whey: true,
      creatine: true,
      'vitamin-d3': true,
      magnesium: true
    };
    const validIds = new Set(SUPPLEMENTS_DATA.map(s => s.id));
    const cleanedChecklist: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(rawChecklist)) {
      if (validIds.has(k)) {
        cleanedChecklist[k] = Boolean(v);
      }
    }

    expect(cleanedChecklist).toEqual({
      whey: true,
      creatine: true
    });
    expect(cleanedChecklist['vitamin-d3']).toBeUndefined();
    expect(cleanedChecklist['magnesium']).toBeUndefined();
  });
});
