import { describe, expect, it } from 'vitest';
import { backingsFor } from '@/lib/options';

describe('backing choices', () => {
  it('PVC and UV PVC offer only sew on or velcro', () => {
    for (const t of ['PVC', 'UV PVC']) {
      expect(backingsFor(t).map((b) => b.label)).toEqual(['Sew on', 'Velcro']);
    }
  });
  it('other patch types keep iron on', () => {
    expect(backingsFor('Embroidered').map((b) => b.label)).toContain('Iron on');
  });
});
