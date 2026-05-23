---
name: get-shit-done-planner
description: Use when an audit, brainstorm, or feature request has produced a long list of changes and you need to turn them into a sequenced, shippable plan with clear stop-the-bleeding fixes versus polish. Pairs with superpowers:writing-plans for the formal plan doc.
---

# Get-Shit-Done Planner

Long lists kill momentum. This skill compresses an unsorted backlog into
**three buckets** and a **first-week shippable slice** so work starts now,
not after another planning round.

## When to invoke

- After `frontend-audit` produces a findings list
- After `superpowers:brainstorming` produces a feature wishlist
- Whenever a stakeholder says "fix everything" — translate that into priorities
- Before invoking `superpowers:writing-plans` for the formal plan

## The three buckets

Sort every item into exactly one:

1. **Blockers** — would embarrass us in front of the client. Lorem ipsum,
   broken links, 50MB pages, wrong contact info, copyright year wrong,
   crashes, security issues. **Fix before any demo.**
2. **High-leverage polish** — moves the perceived-quality needle a lot for a
   small amount of work. Image optimisation, hero video, stagger animations,
   real testimonials. **Fix before handoff/sale.**
3. **Nice-to-have** — adds value but won't make or break the sale.
   Multi-page routing, CMS integration, i18n, dark mode. **Park in a
   follow-up doc; don't block on these.**

If a bucket has more than ~7 items, you've over-stuffed it. Re-sort.

## The first-week slice

From buckets 1 and 2, pick the **shortest path to a demo-ready build**.
Default ordering for a static marketing site:

1. Content correctness (copy, contacts, dates, links)
2. Asset weight (images, fonts) — measure before & after
3. Hero (first impression dominates perceived quality)
4. Above-the-fold animations & interactivity polish
5. Below-the-fold polish
6. Accessibility & SEO sweep
7. Production build verification — `npm run build && npm run preview`

Stop at the first item that takes >½ day; ship what you have.

## Output format

```markdown
# Plan — <project> — <date>

## Now (blockers, ship first)
- [ ] <item> — <why> — <est>
…

## Next (high-leverage polish)
- [ ] …

## Later (parking lot)
- [ ] …

## First-week slice
1. <task>
2. <task>
…
Acceptance: <one sentence — what the demo must show>
```

## Anti-patterns

- **Don't** refactor unrelated code while fixing blockers. Fix the bug,
  open a separate parking-lot ticket.
- **Don't** estimate in hours when you don't know — use S/M/L.
- **Don't** put research items ("investigate why X is slow") in the Now
  bucket. Either you have time to fix, or it's research → Later.
- **Don't** combine "rewrite hero" and "tweak hero copy" into one item.
  Split by reversibility: copy edits are minutes, layout rewrites are days.

## Pair with

- `superpowers:writing-plans` — formal plan doc once buckets are agreed.
- `superpowers:executing-plans` — when ready to actually do the work.
- `frontend-audit` — usually the input that feeds this skill.
