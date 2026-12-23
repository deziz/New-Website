# Discovery Engine UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the Discovery UI component that renders curated Master Paths and supplemental skills.

**Architecture:** A Next.js component (`DiscoveryEngine`) that fetches path data from the Discovery API (`/api/discovery`) and renders the path and recommendations.

**Tech Stack:** Next.js (Vinext), React, Tailwind CSS.

**Spec:** `D:/new website/.superpowers/sdd/2026-12-22-learning-path-discovery-plan/task-4-brief.md`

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

### Task 1: DiscoveryEngine Component

**Files:**
- Create: `src/components/DiscoveryEngine.tsx`
- Test: `tests/components/DiscoveryEngine.test.tsx`

**Interfaces:**
- Consumes: `{ path: [...], recommendations: [...] }` from API.
- Produces: `DiscoveryEngine` component.

- [ ] **Step 1: Write the failing test**

```tsx
// tests/components/DiscoveryEngine.test.tsx
import { render, screen } from '@testing-library/react';
import { DiscoveryEngine } from '@/components/DiscoveryEngine';

test('renders discovery engine with mock data', async () => {
    // Mock data based on API response
    const mockData = { path: [{ id: '1', title: 'Test Path' }], recommendations: [{ id: '2', title: 'Test Skill' }] };
    render(<DiscoveryEngine initialData={mockData} />);
    expect(screen.getByText('Test Path')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (Component does not exist)

- [ ] **Step 3: Implement `DiscoveryEngine` in `src/components/DiscoveryEngine.tsx`**

Implement a functional component that accepts `initialData` and renders the path and recommendations.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/DiscoveryEngine.tsx tests/components/DiscoveryEngine.test.tsx
git commit -m "implement discovery engine component"
```

### Task 2: Page Integration

**Files:**
- Create: `src/app/page.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `DiscoveryEngine` component.
- Produces: `page.tsx` entry point.

- [ ] **Step 1: Write the failing test**

```tsx
// tests/app/page.test.tsx
import { render, screen } from '@testing-library/react';
import Page from '@/app/page';

test('page renders DiscoveryEngine', async () => {
    render(<Page />);
    // Check if the engine is present (or a loading state)
    expect(screen.getByRole('main')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (Page does not exist)

- [ ] **Step 3: Implement `src/app/page.tsx`**

Implement the page component, fetching data from the Discovery API and rendering `DiscoveryEngine`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx tests/app/page.test.tsx
git commit -m "integrate discovery engine into main page"
```
