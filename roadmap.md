# Application import

## Published redirect correction

- [x] Use the published URL for frontend and update defaults; repair saved preview destinations without redirecting preview visits.
- [x] Verify eight redirect/address regression tests and phone home, then request re-publication.
- [x] Confirm the deployed published site opens on a phone-sized browser without redirecting, including a stale saved preview destination.

## Station screen changes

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

- [ ] Persist and synchronize all presentation settings across devices.
- [ ] Confirm who may save shared changes (waiting on owner choice; default protected by administrator password).
- [ ] Verify live two-screen updates and persistence after reload.
- [ ] Regenerate Cloud types when scheduled maintenance ends (generation currently returns 503).
