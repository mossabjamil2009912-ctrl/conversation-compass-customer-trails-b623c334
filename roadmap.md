# Application import

## Station screen changes

- [ ] Match production meters and remove flashing card borders.
- [ ] Add synchronized card and independent flow stretching with edge handles.
- [ ] Add arbitrary map/city colors and remove the separate rotation-stop button.
- [ ] Verify station editing rules, rotation and desktop/phone presentation.

- [x] Restore source schema in Lovable Cloud.
- [x] Transfer all repository assets and rewrite source media URLs.
- [x] Pass application checks and all 749 tests; check home, administrator entry, imported customer list and station wallboard.
- [x] Restore all 181 bundled product records.
- [x] Merge the uploaded ACTES backup without replacing existing records; verify 6,736 rows across 36 tables and transactional preservation checks.
- [ ] Recover missing source station records only if supplied (nine source readings/totals/alerts already reference absent stations; retained unchanged).
- [ ] Migrate existing users to Cloud accounts and verify access (waiting on user emails, original IDs, and memberships).
- [ ] Restore private storage bytes not bundled in the repository (waiting on file export).
- [ ] Verify retained external services, protected workflows, and schedules (waiting on service credentials and publishing).
- [ ] Complete production URL cutover and published offline verification (waiting on publishing).
