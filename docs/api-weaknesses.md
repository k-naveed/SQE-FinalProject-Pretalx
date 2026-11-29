# API Endpoint Weaknesses Report (T2.4)

**System under test:** Pretalx, baseline API assessment and subsequent team issue triage  
**Evidence sources:** Original team issues #15–#18, their resolution comments, `docs/api-gate-check.md`, and referenced API tests.

## Findings and final triage

| Finding | Observed behavior | Severity / priority | Risk | Triage | Traceability |
|---|---|---|---|---|---|
| WKN-API-01 | An organiser POST to `confirm` reportedly changes a `rejected` submission to `confirmed` (HTTP 200), although the UI rule requires `accepted`. | Medium / P2 | PR-02, Critical, score 20 | DEFER — documented weakness; no fix is claimed here | [Issue #15](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/15), REQ-06 / BR-03 |
| WKN-API-02 | An unauthenticated GET to a private/draft submission returns 404 rather than 401. | Low / P3 | PR-07, High, score 9 | WONTFIX — intentional concealment of private resource existence | [Issue #16](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/16), REQ-07 / BR-04 |
| WKN-API-03 | A title over the 1000-character boundary receives a generic length error without a useful remaining-character hint. | Low / P3 | PR-03, High, score 12 | FIXED — client-side character counter plus server-side 1000-character bound; BVA at 999, 1000 and 1001 | [Issue #17](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/17), REQ-02 / BR-01 |
| WKN-API-04 | A duplicate review for the same proposal is rejected with HTTP 400 instead of the more specific HTTP 409 Conflict. | Low / P3 | PR-04, High, score 12 | FIXED — duplicate review is rejected by serializer validation; database review count remains exactly one | [Issue #18](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/18), REQ-05 / BR-02 |

## Evidence and resolution details

### WKN-API-01 — state-transition boundary

The API gate note records a `POST confirm` request against a rejected proposal returning HTTP 200. The corresponding issue is closed with a DEFER decision, not a claim that the weakness was removed. The team resolution comment points to `tests/team/api/test_state_transitions_and_roles.py:116` as the negative test documenting the behavior. Treat this as a known residual risk unless a separate fix and retest are supplied.

### WKN-API-02 — private-resource response behavior

The 404 response is intentional: it prevents unauthenticated callers from distinguishing an existing private submission from a nonexistent identifier. The team closed the issue as WONTFIX / by design. Do not classify this as a confirmed authentication bypass.

### WKN-API-03 — title-length feedback

The team resolution records a real-time remaining-character counter and a strict server-side limit of 1000 characters. Boundary Value Analysis covers N=999, N=1000 and N=1001 in `tests/team/api/test_submissions_generated.py`. The finding concerns user-facing validation feedback, not acceptance of null/empty abstracts.

### WKN-API-04 — duplicate-review rejection

The team resolution records that repeated review submission is rejected by DRF serializer validation and that the database count remains exactly one. The referenced test is `tests/team/api/test_reviews_and_cross_workflow.py` (team issue comment cites line 127).

## Important reconciliation note

An older draft of this report described WKN-API-03 as acceptance of null/empty abstracts and unbounded text fields, and WKN-API-04 as an OpenAPI response-code mismatch. Those descriptions do not match the final team issue records #17 and #18. They are not included as confirmed defects here. If the abstract/length-boundary behavior is to be assessed separately, it needs its own reproduction, request/response evidence, and distinct finding ID.

## Scope and limitations

- Issue states and triage decisions are taken from the original team repository.
- WKN-API-01 remains deferred; WKN-API-02 is closed by design; WKN-API-03 and WKN-API-04 are recorded as fixed.
- This report does not claim that every API endpoint or permission combination has been tested.
