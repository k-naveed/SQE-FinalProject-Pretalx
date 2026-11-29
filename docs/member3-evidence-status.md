# Member 3 evidence status

This file distinguishes committed preparation from evidence that still requires project-owner input or a verified CI run.

| Requirement | Current state | Remaining action |
|---|---|---|
| GitHub labels | Setup script committed at `scripts/create_member3_labels.sh` | Run with GitHub CLI on the team repository after label-write access is available |
| API GitHub Issues | Original team repository already contains API Issues #15–#18 and AXE-01 Issue #19 | Preserve links to the original team records; do not create duplicate issues on the personal fork |
| Four API weaknesses | `docs/defect-register.csv` now records WKN-API-01 through WKN-API-04 with the original issue triage states | Keep WKN-API-01 as deferred, WKN-API-02 as by-design, and WKN-API-03/04 as fixed; do not re-label the old null/empty-abstract draft as WKN-API-03 |
| Axe findings | Axe WCAG 2.1 AA Playwright scans are committed; report generation is configured | Axe scan execution is part of the full Playwright workflow; inspect the latest artifact for real violations and classify each before sign-off |
| RCA | RCA-1 (WKN-API-01) and RCA-2 (AXE-01) have been restored with 5 Whys, fishbone diagrams and original team evidence links | Keep the deferred status of WKN-API-01 explicit; RCA-2 records the historical 3-to-1 Axe improvement and one remaining minor speaker finding |
| Pareto | Generator test passed in run 46286578691 against the earlier three-entry register | Re-run on the updated five-entry register (four API findings plus AXE-01) and retain the regenerated CSV/SVG |
| k6 | Four 1-VU/5-VU workloads executed in the earlier run; checks were 100% successful, but Docker could not write summary JSON due to bind-mount permissions | Runner-UID output permissions are now configured in both validation workflows; confirm the rerun uploads all four JSON files |
| Recovery | Server restart/recovery step passed in run 46286578691 | Retain its uploaded recovery log; main branch has not yet received these changes |
| Effort log | `docs/effort-log.csv` template committed | Replace placeholders with actual dates and hours; do not estimate retrospectively |
| Roll number | Not available in repository evidence | Member 3 must provide the correct roll number |

## Evidence integrity

Do not mark an issue fixed, retested, or closed without a corresponding fix commit and passing test evidence. Do not populate missing defect counts, performance results, effort hours, or roll numbers with estimates.


## Latest validation work (29 November 2026)

- The first full Member 3 browser run recorded 13 failures. The strict multi-form assertion on the speaker page and the reviewer form selector were corrected. The latest ZAP Playwright smoke workflow completed successfully.
- The latest ZAP run (46286578693) completed the passive scan, Playwright smoke tests, and report export. See `docs/zap-passive-review.md` and the linked workflow artifact.
- The four k6 workloads each reported 0% failed checks in the earlier run, but summary JSON export failed with a filesystem permission error. Both performance workflow variants now create a writable report directory and run the container as the host runner UID/GID.
- A PostgreSQL test failed because the test supplied an API version string longer than the model field's 12-character limit. The unsupported-version fixture now uses a shorter unknown version.
- Ruff findings in the recovery test were corrected, and the test directory now has an explicit package marker.
- SEC-05 role/API security tests passed in Member 3 verification run 46286578691. The ZAP passive scan and ZAP Playwright smoke tests passed in run 46286578693. Lighthouse audits, server restart recovery, and the Pareto generator also completed successfully in run 46286578691. The full speaker/organiser/usability Playwright suite failed and needs its artifact reviewed; the four-run k6 workflow and full SQLite/PostgreSQL matrix are still running.


- ZAP passive scan evidence has been exported and triaged in `docs/zap-passive-review.md`. Latest passing run 46286578693 produced 218 alert instances (97 Medium, 91 Low, 30 Informational); active scanning was not performed. CSP hardening and production server-header checks remain follow-up actions.

- Playwright failure analysis from artifact 15320406926 found that the profile step requires a biography; the test helper now fills a deterministic biography before submitting. Reviewer-page tests now target the accessible “Review Optional” textbox and no longer click a nonexistent edit control.
- Axe reported one critical `aria-required-children` violation in the single-select Choices.js widget: the selected item was inside a `role=listbox` without `role=option`. The validation branch now adds `role=option` and `aria-selected=true` to selected single-select items. This product fix still needs a fresh passing Axe rerun.


## Original team issue traceability

- [#15 WKN-API-01](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/15): deferred state-transition weakness; not claimed fixed.
- [#16 WKN-API-02](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/16): closed by design (private-resource 404 concealment).
- [#17 WKN-API-03](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/17): fixed title-boundary feedback with N=999/1000/1001 tests.
- [#18 WKN-API-04](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/18): fixed duplicate-review rejection; exactly one record persists.
- [#19 AXE-01](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/19): RCA-2; speaker submission/Markdown accessibility fix in merged PR #12.
