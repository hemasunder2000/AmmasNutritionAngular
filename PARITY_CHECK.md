# UI Parity Checklist

This document maps each original React page/component to its Angular counterpart. Use the checkboxes while visually verifying in the browser. (Icons intentionally deferred.)

Legend:
- ✅ = Confirmed visually matches (structure/layout/content)
- 🔧 = Minor polish difference acceptable / planned
- ⏭️ = Deferred (e.g., icons) per current scope

---
## 1. Global / Layout
| Aspect | React Source (Representative) | Angular Implementation | Notes | Status |
|--------|--------------------------------|------------------------|-------|--------|
| Global Layout Shell | `App.tsx` + `Layout.tsx` | `app.component` + layout wrapper (if added) | Contains navigation + `<router-outlet>` | [ ] |
| Navigation Bar | `components/Navigation.tsx` | `navigation` component (Angular) | Cart toggle, links, responsive menu | [ ] |
| Footer | Part of `Layout` (if present) | Angular layout/footer region | Ensure text/links parity | [ ] |
| Color Tokens / Theme | Tailwind config + CSS vars | Tailwind + global styles | Colors replicated | [ ] |
| Currency Display (INR) | Mixed USD->converted | All services/components | Confirm every price shows `₹` | [ ] |

---
## 2. Home Page
| Section | React Reference | Angular File | Elements to Confirm | Status |
|---------|-----------------|-------------|----------------------|--------|
| Hero | `pages/Home.tsx` (hero segment) | `home-page.component.ts` | Heading, subtext, CTA(s), background styling | [ ] |
| Story / About | Same file | Same | Icons/placeholders, text blocks (3+) | [ ] |
| Featured Horizontal Scroll | `lib/products.ts` fed grid | Same | Scrollable row, card spacing, hover states | [ ] |
| Why Choose Us Grid | Home page | Same | 4+ feature cards, backgrounds, spacing | [ ] |
| B2B Banner / CTA | Home page | Same | Email field / CTA styling | [ ] |

---
## 3. Menu Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Page Heading | `pages/Menu.tsx` | `menu-page.component.ts` | Text + typography | [ ] |
| Category Pills | React list | Angular signal list | Active state color & spacing | [ ] |
| Product Grid | ProductCard | ProductCard | Titles, prices (₹), quick view trigger | [ ] |
| Loading State | Possibly skeleton/spinner | Simple spinner / conditional | Accept difference unless skeleton needed | [ ] |
| Empty State | Conditional rendering | Same | Message clarity | [ ] |

---
## 4. B2B Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Hero / Banner | `pages/B2B.tsx` | `b2b-page.component.ts` | Background image / overlay parity | [ ] |
| Services Cards | Hardcoded | Signal array | Titles, descriptions count | [ ] |
| Trusted Companies Grid | Logos / placeholders | Text or placeholders | Accept placeholders if images absent | [ ] |
| Inquiry Form | Form fields | Reactive Form | Validation errors appear on touch/submit | [ ] |
| Success State | Toast / inline | Toast + state | Message tone | [ ] |

---
## 5. Contact Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Two-Column Layout | `pages/Contact.tsx` | `contact-page.component.ts` | Breakpoint behavior | [ ] |
| Form Fields | Name/email/msg/etc. | Reactive form | Required + validation error styling | [ ] |
| Info Blocks (Address, Phone, Email, Hours) | Provided | Implemented containers | Icon placeholders ok | [ ] |
| Map Placeholder | Div / embed | Placeholder box | Replace with real map later | [ ] |
| Social Links Section | Icons | Placeholder links | Accept until icons added | [ ] |

---
## 6. Login / Signup Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Dual Panel Layout | `pages/Login.tsx` | `login-page.component.ts` | Image/gradient side + form card | [ ] |
| Toggle (Login/Signup) | State toggle | Signals | Button active styles | [ ] |
| Login Form | Email/password | Reactive form | Validation + disabled state (if any) | [ ] |
| Signup Form | Extra confirm password | Reactive form + custom validator | Password match error logic | [ ] |
| Post-Login Dashboard | Conditional render | `loggedIn` signal view | Welcome text + mock points | [ ] |

---
## 7. Order Tracking Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Hero Heading | `pages/OrderTracking.tsx` | `order-tracking-page.component.ts` | Same structure & text | [ ] |
| Order Summary Card | CardContent block | Card-like div | Items list + total (₹) | [ ] |
| Delivery Details Panel | Right column | Implemented | Address, estimated time, phone | [ ] |
| Status Callout | Out for Delivery badge | Inline alert box | Pulsing indicator | [ ] |
| Progress Bar | Static 75% width | Computed width | Accept dynamic unless fixed required | [ ] |
| Timeline Steps | Icon states | Numbered bubbles | Replace with icons later | [ ] |
| Order History List | Image + meta | Image + meta | Hover background change | [ ] |
| View More Button | Text link | Button | Style & text parity | [ ] |

---
## 8. Not Found Page
| Element | React | Angular | Notes | Status |
|---------|-------|---------|-------|--------|
| Centered Card | `pages/not-found.tsx` | `not-found.component.ts` | Width, padding, border | [ ] |
| Alert Icon | Lucide icon | Placeholder circle ! | Icon deferred | [ ] |
| Heading Text | 404 Page Not Found | Same | Exact wording | [ ] |
| Helper Text | Router hint | Same | Text parity | [ ] |
| Return Link | (If existed) | Home link button | Styling acceptable | [ ] |

---
## 9. Shared / Components
| Component | React | Angular | Notes | Status |
|-----------|-------|---------|-------|--------|
| Product Card | `components/ProductCard.tsx` | ProductCard component | Hover/scale, price, image placeholder | [ ] |
| Quick View Modal | QuickViewModal | Angular modal + product preview | Open/close behavior | [ ] |
| Cart Sidebar | CartSidebar.tsx | Angular cart sidebar | Items, total (₹), remove, checkout CTA | [ ] |
| Toasts | Custom hooks | ToastService + container | Timing + styling | [ ] |
| Modal Service | Local state | Signal service | Body scroll lock (if needed) | [ ] |

---
## 10. Deferred / Known Differences
| Area | Reason | Action Later |
|------|--------|--------------|
| Icons (lucide) | Skipped per instruction | Add lucide-angular wrapper components |
| Advanced animations | Not in scope | Add optional motion pass |
| A11y aria attributes | Minimal current | Add roles/aria-* in enhancement sprint |
| Dark mode variants | Not requested | Add `dark:` classes + toggle |
| Skeleton loaders | Not implemented | Add skeleton components |

---
## Verification Instructions
1. Start backend (.NET API) if needed (or mock):
```powershell
# From backend directory
dotnet build
(dotnet run) # or use launch profile
```
2. Start Angular client:
```powershell
cd angular-client
npm install
npm run dev
```
3. Open `http://localhost:5173` (or shown Vite/Angular dev server port) in two windows: React reference (if still runnable) vs Angular.
4. For each table row above, visually inspect and tick checkbox in this file.
5. Record any mismatches under a new section: "Discrepancies".

---
## Discrepancies (Fill During Review)
- [ ] (example) Menu page category pill spacing off by 4px.
- [ ] (example) Home featured scroll missing snap behavior.

---
## Sign-off
When all required boxes are checked (excluding accepted deferred items), UI parity is complete.

Signed Off By: ____________________   Date: ____________
