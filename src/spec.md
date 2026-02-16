# Specification

## Summary
**Goal:** Improve the readability and usability of the Owner page appointments list while keeping the existing password-unlock flow and appointment data unchanged.

**Planned changes:**
- Update `frontend/src/pages/OwnerPage.tsx` to present appointments with clearer visual separation, consistent spacing/typography, and a responsive layout that avoids horizontal scrolling on mobile (stacked/card layout on small screens and table-like layout on larger screens).
- Make contact fields actionable in the Owner appointment list: render phone numbers as `tel:` links and emails as `mailto:` links, and omit email rows when an appointment has no email.
- Add a lightweight client-side search input (shown after unlock) that filters loaded appointments by customer name, phone, email, or service (case-insensitive), including an empty-state message when no matches are found.

**User-visible outcome:** After entering the correct owner password, appointments are easier to scan on desktop and mobile, contact info can be tapped/clicked to call or email, and a search box helps quickly filter appointments without any backend changes.
