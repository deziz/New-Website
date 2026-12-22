# Learning Path Discovery Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a hybrid discovery engine on Cloudflare that provides curated "Master Paths" for English certifications while using `graphify` to suggest supplemental skills.

**Architecture:** A Next.js application running on Cloudflare Workers, using a dedicated API route to fetch predefined paths and augment them with real-time knowledge graph queries via `graphify`.

**Tech Stack:** Next.js (Vinext), Cloudflare Workers, `graphify`.

**Spec:** `docs/superpowers/specs/2026-12-22-learning-path-discovery-design.md`

## Global Constraints
- Must be hosted on Cloudflare Workers/Next.js.
- Must utilize `graphify` for skill and certification mapping.
- All code must be idiomatic Next.js/Cloudflare.

## Review Focus
- **Graph Query Failure:** If `graphify` is unreachable, the engine should gracefully fallback to just the "Master Path".
- **Path Serialization:** Ensure the hybrid result (Master Path + Recommendations) is cleanly serialized for the frontend.
- **Latency:** Ensure graph traversals for supplemental data don't increase API response times beyond acceptable thresholds.
- **Data Freshness:** Verify the caching mechanism for "Master Paths" doesn't serve stale data.
- **Accessibility:** Ensure the discovery UI is fully screen-reader compatible.

---

### Task 1: Scaffolding & Configuration

**Files:**
- Modify: `package.json`
- Modify: `next.config.js`

**Interfaces:**
- Produces: Base project structure configured for Cloudflare deployment.

- [ ] **Step 1: Configure project for Cloudflare**
Ensure dependencies are set for Next.js on Cloudflare (Vinext).
- [ ] **Step 2: Run verification**
Verify dev server starts.
- [ ] **Step 3: Commit**
`git add . && git commit -m "scaffold project for cloudflare"`

### Task 2: Graphify Schema Definition

**Files:**
- Create: `src/lib/graphify-schema.ts`
- Test: `tests/lib/graphify-schema.test.ts`

**Interfaces:**
- Produces: `getCertificationGraph(id: string)`, `getSupplementalSkills(id: string)`

- [ ] **Step 1: Write test for schema definitions**
- [ ] **Step 2: Run test (verify failure)**
- [ ] **Step 3: Define schema in `src/lib/graphify-schema.ts`**
- [ ] **Step 4: Run test (verify pass)**
- [ ] **Step 5: Commit**
`git add src/lib/graphify-schema.ts tests/lib/graphify-schema.test.ts && git commit -m "define graphify schema"`

### Task 3: Discovery Engine API

**Files:**
- Create: `src/app/api/discovery/route.ts`
- Test: `tests/app/api/discovery/route.test.ts`

**Interfaces:**
- Consumes: `getCertificationGraph`, `getSupplementalSkills` from Task 2.
- Produces: JSON response `{ path: [...], recommendations: [...] }`.

- [ ] **Step 1: Write test for API route**
- [ ] **Step 2: Run test (verify failure)**
- [ ] **Step 3: Implement route handler**
- [ ] **Step 4: Run test (verify pass)**
- [ ] **Step 5: Commit**
`git add src/app/api/discovery/route.ts tests/app/api/discovery/route.test.ts && git commit -m "implement discovery engine api"`

### Task 4: Discovery UI Component

**Files:**
- Create: `src/components/DiscoveryEngine.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: API response from Task 3.

- [ ] **Step 1: Write component for path display**
- [ ] **Step 2: Implement UI**
- [ ] **Step 3: Verify integration**
- [ ] **Step 4: Commit**
`git add src/components/DiscoveryEngine.tsx src/app/page.tsx && git commit -m "implement discovery ui"`

---
