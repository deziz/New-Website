import { NextResponse } from 'next/server';
import { getCertificationGraph, getSupplementalSkills } from '../../../lib/graphify-schema';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Missing certification ID' }, { status: 400 });
  }

  try {
    // Attempt to fetch graph data, with fallback to graceful degradation
    let path;
    let recommendations = [];

    try {
      path = await getCertificationGraph(id);
    } catch (e) {
      console.warn('Failed to fetch certification graph, falling back to basic path');
      path = [{ id, title: 'Unknown Certification', skills: [], prerequisites: [] }];
    }

    try {
      recommendations = await getSupplementalSkills(id);
    } catch (e) {
      console.warn('Failed to fetch supplemental skills, returning empty list');
    }

    return NextResponse.json({ path, recommendations });
  } catch (error) {
    console.error('Discovery engine error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
