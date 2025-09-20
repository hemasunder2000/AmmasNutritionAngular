# Admin Dashboard Guide

## Credentials (Hard-Coded)
Use one of the following accounts on the login page:

Role | Email | Password
---- | ----- | ---------
Admin | admin1@example.com | pass123
Admin | admin2@example.com | pass123
Agent | agent1@example.com | pass123
Agent | agent2@example.com | pass123
Agent | agent3@example.com | pass123
Customer | arjun@example.com | pass123
Customer | meera@example.com | pass123
Customer | ravi@example.com | pass123
Customer | latha@example.com | pass123
Customer | vijay@example.com | pass123

(Passwords unified for demo simplicity.)

## Dashboard Sections

1. KPI Cards
   - Total Customers, Active Orders, Revenue (₹), Open Tickets
   - Trend % values are illustrative mock deltas
   - Sparklines show 7-day sales trend derived from mock orders

2. 7-Day Sales Chart
   - Inline SVG line chart (no external dependency)
   - Uses computed salesHistory based on order placedAt dates with filler values to keep continuity

3. Order Status Donut
   - Shows distribution across Pending / Preparing / Out for Delivery / Delivered
   - Center number = total orders considered

4. Notifications
   - Mock operational messages (orders, tickets, B2B, system)
   - Clicking a notification marks it as read (fades opacity & dot color changes)

5. Agent Performance
   - Lists agents with deliveries count & success rate bar
   - Success percentage drives bar width (0–100%)

6. Legacy Tables (Below Charts)
   - Recent Orders: basic operational snapshot
   - B2B Quotes: pipeline overview
   - Customers: spend & points summary
   - Support Tickets: current status tracking

## Enhancements (Visual Pass 2)
- Gradient header band with descriptive subtitle.
- KPI cards retain sparklines; future-ready for tooltips.
- 7-Day Sales chart area ambience via subtle overlay and fade.
- Order Status donut now includes color legend.
- Tables: color-coded rounded badges (orders, quotes, tickets) + hover rows.

## Agent Dashboard Features
- Tabs: My Orders, Unassigned, All (counts live update).
- Claim / Unassign workflow; only claimed orders show progression controls.
- Status progression button advances through Pending → Preparing → Out for Delivery → Delivered.
- Status stepper visualizes stage with numbered nodes.
- Color-coded status pills and gradient hover highlight.

## Customer Dashboard Features
- Hero section with progress ring (points toward 1000 milestone) & referral panel.
- Redeem button (demo: deducts 100 points if available).
- Points timeline: chronological point earnings/redemptions with delta formatting.
- Orders list: card layout with inline stepper + reorder action (clones order as new Pending).
- Support form upgraded (focus rings, layout grids).
- Recommended products horizontal scroller (stub data; replace with dynamic suggestions later).

## New Components
- progress-ring (radial percentage + center label/value)
- status-stepper (linear multi-stage progress)
- points-timeline (vertical events list)

## Data Layer Additions
- Order model: optional assignedAgentId.
- Customer model: pointsHistory events array.
- Methods: assignOrder, unassignOrder, addPoints, redeemPoints, reorder.

## Usage Flow (Demo)
1. Login as agent (agent1@example.com / pass123) → Claim unassigned orders → advance statuses.
2. Login as customer (arjun@example.com / pass123) → Reorder a delivered order → points unaffected (mock) → Redeem if ≥100.
3. Login as admin to observe donut & stats updating after reorder (Pending count rises).

## Future Ideas
- Persist assignment & points history to localStorage for session continuity.
- Add filtering controls (date range, status multi-select) atop admin tables.
- Introduce comparative analytics (week-over-week deltas) with small glyphs.
- Add agent workload balancing suggestions.

## Tech & Style Consistency
- All components remain standalone & Tailwind-styled
- Charts implemented as lightweight Angular standalone components (`mini-line`, `mini-donut`)
- No third-party chart libraries to keep bundle lean

## File Reference
- `src/app/services/data.service.ts` (analytics signals & mock data)
- `src/app/components/charts.ts` (inline SVG chart components)
- `src/app/pages/admin/admin-dashboard.component.ts` (layout & integration)

---
This guide reflects the current fully hard-coded, UI-consistent implementation.
