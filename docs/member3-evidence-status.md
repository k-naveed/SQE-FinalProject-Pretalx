# Member 3 evidence status

This file distinguishes committed preparation from evidence that still requires project-owner input or a verified CI run.

| Requirement | Current state | Remaining action |
|---|---|---|
| GitHub labels | Setup script committed at `scripts/create_member3_labels.sh` | Run with GitHub CLI on the team repository after label-write access is available |
| API GitHub Issues | Issue creation attempted on personal fork; GitHub reports Issues are disabled there | Enable Issues on the target repository or provide an issue-enabled project repository; create issues for confirmed findings |
| Four API weaknesses | Current `docs/defect-register.csv` contains only WKN-API-01 through WKN-API-03 | Supply/recover the fourth finding and its evidence |
| Axe findings | No Axe report or violation list exists in the inspected branch | Run Axe/Lighthouse and attach actual findings |
| RCA | `docs/rca-1.md` and `docs/rca-2.md` committed | RCA-2 remains provisional until WKN-API-03 reproduction evidence is restored |
| Pareto | `reports/pareto-data.csv` records counts for the three current register entries | Generate final `reports/pareto.png` after all API and accessibility findings are logged |
| k6 | Existing `tests/team/perf/submissions-list.js` and performance workflow are present on main | Obtain a successful four-run workflow artifact with raw JSON output |
| Recovery | `tests/team/perf/test_recovery.py` is not present on the inspected main branch | Implement and run recovery test against the CI server lifecycle |
| Effort log | `docs/effort-log.csv` template committed | Replace placeholders with actual dates and hours; do not estimate retrospectively |
| Roll number | Not available in repository evidence | Member 3 must provide the correct roll number |

## Evidence integrity

Do not mark an issue fixed, retested, or closed without a corresponding fix commit and passing test evidence. Do not populate missing defect counts, performance results, effort hours, or roll numbers with estimates.
