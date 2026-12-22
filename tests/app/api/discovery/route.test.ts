import { GET } from '../../../src/app/api/discovery/route.ts';
import { getCertificationGraph, getSupplementalSkills } from '../../../src/lib/graphify-schema.ts';
import { describe, it, expect, vi } from 'vitest';

// Mock the graphify-schema module
vi.mock('../../../src/lib/graphify-schema.ts', () => ({
  getCertificationGraph: vi.fn(),
  getSupplementalSkills: vi.fn(),
}));

describe('Discovery API', () => {
  it('should return path and recommendations', async () => {
    // Setup mocks
    vi.mocked(getCertificationGraph).mockResolvedValue({
      id: 'cert-1',
      title: 'Certification 1',
      skills: ['skill-1'],
      prerequisites: [],
    });
    vi.mocked(getSupplementalSkills).mockResolvedValue([
      { id: 'skill-2', name: 'Skill 2', relatedCertifications: ['cert-1'] }
    ]);

    const request = new Request('http://localhost/api/discovery?id=cert-1');
    const response = await GET(request);

    expect(response.status).toBe(200);
    const body = await response.json();

    expect(body).toHaveProperty('path');
    expect(body.path).toHaveProperty('id', 'cert-1');
    expect(body).toHaveProperty('recommendations');
    expect(Array.isArray(body.recommendations)).toBe(true);
  });
});
