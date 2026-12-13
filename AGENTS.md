<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All visitor-facing copy, branch details and menu items live in `src/lib/site-content.ts` as `{ en, ar }` pairs; components never hard-code text. Why: one place to edit, and both languages stay in step.
- Each page is a shared component in `src/components/site/` taking `lang`; English routes sit at the root and Arabic routes mirror them under `src/routes/ar/`. Add a page to `paths` in `src/lib/i18n.ts` and create both route files. Why: language is in the URL so it server-renders with the right `lang`/`dir` and is crawlable.
- Photos are Lovable CDN pointers in `src/assets/*.asset.json`, imported and read via `.url`. Why: keeps media out of the repo.
- The home page's sections are listed once in `homeSections` in `src/lib/site-content.ts`; the header and footer link to them by `id`, and each section in `HomePage.tsx` carries that `id`. Why: nav and page can't drift apart.
- Menu items render through `MenuItemCard` and prices through `Price` (riyal sign from `CURRENCY_SIGN`, drawn by the "Saudi Riyal" font in `src/styles.css`). Why: one card layout and one currency format everywhere.
- Entrance motion uses `Reveal` (scroll) or the `animate-fade-up` utility (page load); keep it subtle and respect reduced motion. Why: consistent animation across pages.
