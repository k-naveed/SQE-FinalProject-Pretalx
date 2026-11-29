# RCA-1: Invalid submission state transition accepted by API

## Incident and impact
The recorded API gate check reports that an organiser could confirm a submission while its current state was `rejected`. If reproducible on the submitted build, this allows an invalid workflow transition and can corrupt review/acceptance state, downstream notifications, and reporting.

## Evidence and confidence
- Source record: `docs/api-gate-check.md`, request 7.
- Recorded result: POST `confirm` with organiser credentials returned HTTP 200 for a rejected submission.
- The same note states that `set_submission_state` has no allowed-transition table, while the UI predicate `can_be_confirmed` requires `accepted`.
- **Evidence limitation:** the document explicitly asks for reproduction with raw output. Treat this as a reported finding pending repeat on the current commit.

## Five Whys
1. **Why could a rejected submission become confirmed?** The API action reportedly applied the requested target state without rejecting the source state.
2. **Why was the source state not rejected?** The recorded code inspection found no central allowed-transition table in `set_submission_state`.
3. **Why did the UI not prevent it?** The UI-side predicate is not a security boundary for direct API requests.
4. **Why was this not caught earlier?** The recorded API gate exercised role permissions and happy-path transitions, but did not comprehensively assert every invalid source/target pair.
5. **Why was coverage incomplete?** State-transition policy was not verified as a shared domain invariant across UI and API entry points.

## Fishbone (Ishikawa)
```mermaid
flowchart LR
  E[Invalid state transition]
  E --> C[Code: no central transition table]
  E --> T[Tests: invalid transition matrix incomplete]
  E --> P[Process: UI predicates treated as sufficient]
  E --> D[Design: API action may set state directly]
  E --> R[Review: domain invariant not checked]
  E --> O[Operations: missing current-build reproduction]
```

## Corrective actions
1. Define allowed transitions in the domain layer and enforce them for every API action.
2. Return a documented client error for disallowed transitions without mutating the submission.
3. Add parameterized API tests for all allowed and disallowed source/target state pairs.
4. Verify repeated valid transitions remain idempotent.
5. Capture raw request, response, and persisted state in CI evidence.

## Verification status
**Not yet verified fixed.** Reproduce on the current main commit, implement the domain-level guard, run the transition matrix, and attach passing test output before closing the issue.
