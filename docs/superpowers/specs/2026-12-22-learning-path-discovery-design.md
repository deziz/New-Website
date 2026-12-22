# Learning Path Discovery Engine Design

## Intent and Why
To bridge the gap between Moroccan learners and international career opportunities by providing actionable, personalized learning paths for English-language certifications. The system must be trustworthy, accessible, and high-performance.

## Goals, Non-Goals, and Anti-Goals
*   **Goals:** Launch with curated paths; demonstrate intelligent recommendation using `graphify`; deploy to Cloudflare for high performance.
*   **Non-Goals:** Building original course content (we link to existing certificates).
*   **Anti-Goals:** Over-engineering generic path generation; allowing slow, unoptimized graph queries to impact UI performance.

## Constraints
*   Must be hosted on Cloudflare (Workers/Next.js/Durable Objects).
*   Must use `graphify` for skill/certification mapping.

## Approaches
*   **Chosen:** Hybrid Approach. Uses "Master Paths" for high-traffic certifications while leveraging the `graphify` knowledge graph for personalized supplemental skill recommendations and alternative pathways.
*   **Rejected:** Fully Dynamic Graph (too complex to start) and Fully Rule-Based (too brittle).

## Decided How-Parts
*   Architecture: Next.js on Cloudflare (Vinext/Workers).
*   Mapping: `graphify` knowledge graph.
*   Frontend: High-performance, accessible UI.

## What's Left to the Builder
*   Finalizing the `graphify` schema.
*   Selecting the initial set of English-certification "Master Paths" to curate.
*   Developing the API for the discovery engine.

---
Approved by user on 2026-12-22.
