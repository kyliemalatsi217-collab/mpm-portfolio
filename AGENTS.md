# Project rules

- All site copy (profile, services, experience, credentials, menu links) lives in `src/data/content.ts`; pages only render it. Why: one place to update the owner's details.
- The contact email is read from `profile.email` everywhere, never typed into a component. Why: it appears in the header, menu and every page footer.
- Inner pages use `PageShell` for the heading block and end with `ContactCta`. Why: keeps the pages consistent.
- Keep the template's visual system (tokens in `src/index.css`, fonts, header pills) unchanged when editing content. Why: the owner wants the original look.
