# Application import

## Ticker heading models

- [x] Add protected shared selection between the existing red company title and the supplied ACTES logo on white, without changing scrolling copy.
- [x] Verify both models on desktop/phone, synchronization, reload persistence and editing lock; 22 presentation/security tests passed, with the original red title restored.

## Published redirect correction

- [x] Use the published URL for frontend and update defaults; repair saved preview destinations without redirecting preview visits.
- [x] Verify eight redirect/address regression tests and phone home, then request re-publication.
- [x] Confirm the deployed published site opens on a phone-sized browser without redirecting, including a stale saved preview destination.

## Station screen changes

- [x] Restore the fitted horizontal wallboard on Android; verified portrait/landscape phone and desktop horizontal cards and fitted canvas without changing shared appearance settings.

- [x] Add eight map-style flow background presets; verify desktop/phone shared selection, reload persistence, custom colors and original resets, with 22 focused tests passing.

- [x] Improve flow contrast and phone card space; desktop/phone visible paths and expanded flow verified, with 28 flow/editing/presentation tests passing.

- [x] Replace the expanded arrow diagram with the shared station energy flow; 25 focused tests passed and desktop/phone clicks verified (live readings currently stale, so animation remains stopped).
- [x] Add shared flow background color and optional hidden flow frames; 20 focused tests and desktop/phone browser checks passed.

- [x] Match production meters and remove flashing card borders.
- [x] Add synchronized card and independent flow stretching with edge handles.
- [x] Add arbitrary map/city colors and remove the separate rotation-stop button.
- [x] Verify station editing rules, rotation and desktop/phone presentation; 754 tests passed and browser verified edge dragging and city long press.

- [x] Restore source schema in Lovable Cloud.
- [x] Transfer all repository assets and rewrite source media URLs.
- [x] Pass application checks and all 749 tests; check home, administrator entry, imported customer list and station wallboard.
- [x] Restore all 181 bundled product records.
- [x] Merge the uploaded ACTES backup without replacing existing records; verify 6,736 rows across 36 tables and transactional preservation checks.
- [ ] Recover missing source station records only if supplied (nine source readings/totals/alerts already reference absent stations; retained unchanged).
- [ ] Migrate existing users to Cloud accounts and verify access (waiting on user emails, original IDs, and memberships).
- [ ] Restore private storage bytes not bundled in the repository (waiting on file export).
- [ ] Verify retained external services, protected workflows, and schedules (waiting on service credentials and publishing).
- [x] Complete production URL cutover and verify published home without preview redirects.
- [ ] Verify installed/offline copies on the owner's device (not covered by a fresh browser check).

## Shared wallboard presentation

- [x] Persist and synchronize colors, frames, geometry, header elements, map and card count across devices.
- [x] Shared appearance editing now requires the owner-approved settings activation and secret-verified device session.
- [x] Verify live desktop/phone updates, reload persistence and 29 focused tests.
- [ ] Regenerate Cloud types when scheduled maintenance ends (generation currently returns 503).

## Laptop customer station list

- [x] Arrange compact station cards in three/four desktop columns and organize filters, without changing phone layout or monitoring logic.
- [x] Verify 1280px/1920px desktop and 384px phone presentation, station opening, search and brand filters; 12 existing monitoring tests passed.

## Wallboard music

- [x] Replace the synthesized ambient tone with three music presets and settings for selection, playback and volume.
- [x] Verify actual playback of all presets, mute, playback after settings close, desktop/phone controls and cross-device reload persistence; 29 focused tests passed.

## Unified wallboard card borders

- [x] Default all station-flow card frames and glow to blue; provide a shared any-color setting and blue reset.
- [x] Verify blue default, custom color synchronization, phone reload persistence and blue reset on desktop/phone; 27 focused tests passed.

## Compact station controls

- [x] Replace station rename panel with a title-adjacent gear and compact edit dialog; make Huawei check a small toolbar button without changing its operation.
- [x] Verify desktop/phone controls, opening/cancelling the editor in both station screens and existing rename authorization tests.

## Real telemetry polling

- [x] Prevent overlapping polls and repeated Deye requests after rate limiting, while preserving real-only flow; screen refresh interval is eight minutes.
- [x] Verify cooldown, ownership, duplicate-poll and freshness tests (29 passing), running wallboard refresh, unauthenticated callback rejection and non-animated stale cards.
- [ ] After the owner requests publication, create the managed `telemetry-poll` schedule targeting `/api/public/jobs/telemetry-poll` with body `{}` and cron `*/4 * * * *` (360 checks/day; the atomic seven-minute reservation admits roughly 180 actual fleet polls/day), then verify its first run. No schedule was created against the older published handler.

## Wallboard card backgrounds

- [x] Add any-color card background selection and original reset, independent of borders/flow; verified desktop/phone live synchronization, reload persistence and original reset, with six presentation tests passing.

## Compact monitoring filters

- [x] Shrink status buttons into compact inline controls and add four brand-colored filters without changing provider connections.
- [x] Verify laptop/phone presentation, status/brand interactions and real zero counts without overflow; 28 monitoring tests passed.

## Editable wallboard ticker

- [x] Add shared font family, size and bold controls; verified long press, settings, desktop/phone live sync, reload persistence and original reset, with 35 focused tests passing.

- [x] Slow the ticker by default, add shared long-press speed controls and remove the title warning icon; verified desktop/phone speed changes, reload persistence, slow reset and pause, with 34 focused tests passing.

- [x] Replace the ticker title with شركة أكتس and share editable title/text from settings.
- [x] Verify title/text edits on desktop and phone, live synchronization, reload persistence and approved-copy reset; 33 focused tests passed.
- [x] Apply the full owner-supplied company profile and product/benefit text as the default scrolling copy, with length-adjusted readable movement.

## Protected wallboard editing

- [x] Preserve current shared appearance (matching before/after hash) and protect server writes with a secret-verified session.
- [x] Add settings-only مسؤول التعديل activation, lock controls/gestures; desktop/phone wrong/correct password, per-device permission, synchronization, reload and relock verified; 53 focused tests passed. Full-suite background attempt was interrupted by sandbox loss.

## Station transition presets

- [x] Add protected shared transition selection and previews while preserving the ten-second rotation and current appearance.
- [x] Verify six distinct motions, automatic variation and no-motion selection; desktop/phone protected access, saved/reloaded selection, cross-device synchronization, real ten-second animation and restoration verified in the browser, with focused tests passing.

## Map location transitions

- [x] Add five independent protected shared map motion presets, automatic variation, no-motion option and isolated previews, keeping coordinates and map appearance intact.
- [x] Verify real ten-second map transitions, all previews, locked settings, desktop reload persistence and phone synchronization in the browser; focused tests cover reduced motion and coordinate preservation.

## Wallboard clarity

- [x] Move shared-display synchronization status into settings only and remove its long-press copy.
- [x] Give wallboard energy particles a contrasting white fill and dark outline without altering paths or telemetry.
- [x] Verify desktop/Android settings-only status and contrasting fills/outlines for 20 actual particles in the running app; 37 focused tests passed.

## Transition speed controls

- [x] Add independent protected shared speeds for card and map transitions, including previews.
- [x] Verify speed calculations with 42 focused tests; desktop/phone independent previews, live synchronization, reload persistence and real rotation speeds passed, with settings restored and editing locked.

## Flow point colors

- [x] Color wallboard moving points by source (loads red, battery green, panels yellow, grid blue) and make the measured path a very light gray track.
- [x] Verify computed fills and track stroke on desktop and phone in the running app; 44 focused tests passed.

## Ticker points

- [x] Apply the approved fourth inverter point, mentioning Huawei supply/support only; desktop/phone confirmed the copy and agency-only original logos, with 13 presentation tests passing.

- [x] Correct storage to 11,000 cycles and add the authorized-agencies point second with all seven supplied logos; desktop/phone rendering and image loading verified, 45 focused tests passed.

- [x] Summarize the approved ACTES ticker copy into eight short points and render them as separate parts with a wide gap and a quiet marker between them.
- [x] State authorized agencies for the energy storage systems point (Pylontech and HiTHIUM).
- [x] Verify eight points, 80px gaps and the marker on desktop and phone in the running app; focused tests cover the split.

## Digital applications ticker point

- [x] Add the approved point "تمتاز شركة أكتس بتطبيقات وحلول رقمية وهندسية متقدمة..." covering the system suited to the customer's actual need, instant quotes, SLD diagrams, economic feasibility studies and annual performance analysis for residential, commercial, industrial, agricultural and health projects.
- [x] Merge cloud monitoring with root-cause technical support into one point and drop the duplicated quote/support phrases; 14 ticker tests passed and desktop/phone browser checks confirmed 10 points with the agency logos still second.

## Agency ticker presentation

- [x] Show the agency heading directly with original-color transparent logos, without a repeated text list or white backing.
- [x] Verify the agency point and transparent image on desktop and Android; 14 presentation tests passed.

## Monitoring agency logos

- [x] Replace the four existing agency filter names with original-color transparent logos without adding agencies or changing provider filters.
- [x] Verify logo loading, layout and filtering on phone and laptop; all eight filters remain, no horizontal overflow, and 14 monitoring tests pass.

## Ticker ordering and notification channels

- [x] Move digital engineering applications directly before cloud monitoring and name SMS, WhatsApp and company apps in the monitoring copy, preserving all other points and shared appearance.
- [x] Verify saved copy and desktop/phone rendering; the applications point directly precedes monitoring, all three notification channels appear, agency logos remain second, and 14 presentation tests pass.
