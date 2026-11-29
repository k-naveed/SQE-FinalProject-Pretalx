# RCA-2: Submission API text-field validation weakness

## Incident and impact
The defect register lists WKN-API-03: submission API accepts null or empty abstracts and unbounded text fields. If confirmed, malformed or excessively large submissions may bypass form-level constraints, create inconsistent records, and increase storage or processing load.

## Evidence and confidence
- Source record: `docs/defect-register.csv`, WKN-API-03.
- The current defect register points to `docs/api-weaknesses.md`, but that supporting file is not present on the current main branch.
- **Evidence limitation:** no raw request/response or boundary-test output is currently available in this branch. This RCA is provisional and must not be treated as a verified reproduction.

## Five Whys
1. **Why might invalid text values be stored?** The defect register reports null/empty abstracts and unbounded text being accepted by the API.
2. **Why might API requests bypass the expected constraints?** Validation may be applied in the presentation/form layer without equivalent serializer or domain validation.
3. **Why would that permit inconsistent data?** Direct API callers do not necessarily pass through browser form validation.
4. **Why was it not detected?** The evidence available here does not demonstrate a complete null/empty/length-boundary test matrix.
5. **Why is the root cause not yet conclusive?** The referenced reproduction artifact is absent from the current branch, so code-path and response evidence must be restored or recreated.

## Fishbone (Ishikawa)
```mermaid
flowchart LR
  E[Invalid text payload accepted]
  E --> C[Code: API validation may be incomplete]
  E --> T[Tests: null/empty/length boundaries unverified]
  E --> P[Process: UI validation may be relied upon]
  E --> D[Design: constraints may not be centralized]
  E --> R[Review: API contract coverage gap]
  E --> O[Evidence: referenced reproduction file missing]
```

## Required corrective actions
1. Define requiredness and maximum lengths in the API serializer/domain contract.
2. Test null, missing, empty, whitespace-only, maximum-valid, and one-character-over-limit values.
3. Ensure invalid payloads return documented 4xx responses and do not persist partial records.
4. Reuse the same constraints across UI and API validation where practical.
5. Restore the original evidence or attach new raw request/response results.

## Verification status
**Provisional; not verified fixed.** Do not close WKN-API-03 until boundary tests pass on the current commit and evidence is attached.
