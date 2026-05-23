# .claude/ — Keithston Bakery project skills

This folder configures Claude Code for this repo. It does **not** install
"superpowers" — those skills are global to the user's Claude install
(`superpowers:brainstorming`, `superpowers:writing-plans`,
`superpowers:executing-plans`, `superpowers:test-driven-development`,
`superpowers:systematic-debugging`, `superpowers:requesting-code-review`,
`superpowers:verification-before-completion`, …) and are already invokable
via the `Skill` tool from any session.

What lives here is bakery-specific:

| Skill | Use when |
|---|---|
| `get-shit-done-planner` | Turning audit findings into a sequenced, shippable plan. |
| `frontend-audit` | Auditing a marketing site before client handoff. |
| `bakery-animations` | Adding food-appropriate motion (steam, dough, ingredient drift, stagger reveals). |
| `bakery-ui-ux` | Layout/colour/typography/copy patterns for bakery & café sites. |
| `scroll-and-video-backgrounds` | Hero video bg, parallax, sticky scroll storytelling, ken-burns. |

Pair them with the global ones:
- Plan a feature → `superpowers:brainstorming` → `get-shit-done-planner` → `superpowers:writing-plans`
- Build it → `bakery-animations` / `bakery-ui-ux` / `scroll-and-video-backgrounds` (+ `frontend-design:frontend-design`)
- Ship it → `frontend-audit` → `superpowers:requesting-code-review` → `superpowers:verification-before-completion`

The audit findings produced for this repo live in `AUDIT.md` at the
project root.
