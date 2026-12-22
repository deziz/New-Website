import { getCertificationGraph, getSupplementalSkills } from '../../src/lib/graphify-schema';

describe('graphify-schema', () => {
  it('should return certification graph data', async () => {
    const data = await getCertificationGraph('cert-123');
    expect(data).toBeDefined();
    expect(data).toHaveProperty('id', 'cert-123');
  });

  it('should return supplemental skills', async () => {
    const skills = await getSupplementalSkills('cert-123');
    expect(Array.isArray(skills)).toBe(true);
  });
});
