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

## Import architecture

- Keep the imported ACTES screens and shared UI in their source structure so future changes preserve the complete experience.
- Use this project’s generated Lovable Cloud clients; never copy another project’s Cloud integration or asset pointers.
- Preserve external endpoint paths and verify callers in handlers so integrations can be cut over safely.
- Keep imported secrets out of source; unavailable credentials and record exports remain tracked in the migration ledger.
- Prepare approved backup data migrations offline in scripts/actes-backup.ts with insert-only conflicts and transactional preservation checks, so source dump commands cannot alter the live schema or existing records.
- Use the published project URL as the frontend/update default; resolve saved source and exact project-preview destinations to it, but never classify the published host or preview hosts as legacy origins, preventing production-to-preview redirects while leaving previews local.
- Keep wallboard card and flow geometry in separate shared presentation fields in NocShowcase; nested edit targets own their gestures so changes propagate without resizing the wrong group.
- Use NocCityLabel for shared city-name color selection and isolate its long press from map/card gestures; presentation changes persist through NocPresentationSync.
- Place the Hodeidah map label left of its fixed city dot so it cannot cover Sanaa's point.
- Keep flow appearance in shared NocShowcase presentation state and expose map-style background presets through NocEditable tools using the existing flowBackground field, avoiding redundant saved state; scope frame hiding to decorative borders so energy paths and station cards stay intact.
- Use the shared PowerFlow in expanded wallboard station flows without report mode, so clicking preserves the station view's animated energy particles rather than simplified arrows.

- Persist NOC appearance through bounded editor-session-protected server-function patches to the singleton noc_presentations row; serialize/debounce writes and subscribe to filtered UPDATE events with reconnection refetch, so all devices agree without overwriting unrelated fields.
- Keep owner-approved ticker copy in noc-ticker.ts and editable bounded title/text in shared presentation settings; render as plain text and retain station alerts in cards independently.
- Keep the ticker heading model in protected shared presentation settings, defaulting to the existing red title; render the supplied logo on white independently of scrolling copy so switching preserves text and geometry.
- Render the supplied transparent agency-logo asset directly after the second ticker point's heading, omitting its duplicate agency-name list and white backing while retaining reserved dimensions and editable stored plain text.
- Keep bounded tickerSpeed in shared presentation settings and expose it through the ticker's NocEditable long-press tools; apply length-adjusted duration to the scrolling text itself so longer copy stays readable.
- Keep bounded ticker typography in shared presentation settings with reusable NocTickerTypography controls in settings and long-press tools; style only scrolling copy to preserve title and unrelated screen geometry.
- Reserve a separate left-hand column for map controls and bound the palette to the remaining width, so color tools never cover zoom, reset or close controls.
- Scope high-contrast source fills and stronger energy paths to wallboard flows; keep shared background/frame overrides intact and retain the fitted landscape canvas and horizontal cards on phones, including portrait orientation.
- Scope customer monitoring desktop grid and toolbar styles to MonitoringAdmin's list classes, preserving phone cards and station detail views while avoiding full-width stretched desktop rows.
- Keep monitoring display-brand filters separate from supported telemetry providers, so adding a filter never implies or changes a live integration; scope compact status controls to the monitoring list.
- Use transparent original agency logos only for existing authorized-agency monitoring filters, with list-scoped color accents; preserve provider labels, counts and filtering so branding never changes telemetry or ACTES identity.
- Keep wallboard music in NocMusicSettings with bundled asset pointers; persist preset and volume through presentation patches, but start/cancel playback per device to respect browser consent and keep alarm audio independent.
- Keep cardBackground as a separate nullable shared appearance field, applied only to wallboard card fills; null restores the transparent original without changing border or flow appearance.
- Use shared cardBorderColor for wallboard card borders and their static glow, independent of station brand; expose selection in wallboard settings without recoloring energy paths or station detail pages.
- Keep StationNameEditor as a title-adjacent gear opening a compact dialog with existing authorization; do not expose a Huawei manual-sync button in MonitoringAdmin, while preserving stored stations and server integration helpers.
- Gate all fleet polls with the service-only atomic telemetry reservation and persist per-account Deye rate-limit cooldowns; retain valid tokens on throttling and never rediscover unknown station owners for each reading, preventing retry storms without animating stale data.

- Keep NOC edit permission device-local in an expiring encrypted server session verified against server-only secrets; gate every wallboard write and gesture while preserving public viewing and existing shared appearance.
- Keep station transitions in shared presentation settings with protected selection and isolated previews; animate only the inner cards on page changes, leaving editable geometry and real telemetry untouched, and honor reduced motion.
- Keep map-transition presets independent in shared presentation settings and protected previews; animate fixed-location elements with individual transform properties and bounded halos, preserving map pan/zoom, labels and colors while honoring reduced motion.

- Render NOC synchronization status only through NocPresentationStatus in wallboard settings; scope contrasting particle fills to the wallboard so station details and real telemetry stay unchanged.
- Keep card and map transition speeds independently bounded in shared presentation patches; reuse NocTransitionSpeed in protected settings and scale durations, stagger and halos in both previews and live animations without changing rotation timing.
