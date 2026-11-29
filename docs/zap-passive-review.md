# OWASP ZAP passive scan review

## Execution

- Repository: `k-naveed/SQE-FinalProject-Pretalx`
- Workflow run: [46286271353](https://github.com/k-naveed/SQE-FinalProject-Pretalx/actions/runs/46286163140)
- Evidence artifact: [zap-passive-security-evidence.zip](https://github.com/k-naveed/SQE-FinalProject-Pretalx/actions/runs/46286271353/artifacts/15320356647)
- Target: `http://localhost:8000` (isolated synthetic CI environment)
- ZAP version: 2.17.1
- Scan mode: passive only; active scan was not executed
- Passive records remaining at export: 0

## Result summary

| ZAP risk | Alert instances |
|---|---:|
| Medium | 99 |
| Low | 93 |
| Informational | 29 |
| **Total** | **221** |

These are alert instances, not 217 unique vulnerabilities. ZAP reports repeated observations across multiple pages and static assets.

## Triage and classification

| Alert | Count | Initial classification | Rationale / next action |
|---|---:|---|---|
| Cross-Domain Misconfiguration | 71 | Likely accepted configuration / false positive for these resources; verify policy | Evidence is `Access-Control-Allow-Origin: *` on public static CSS, JS and font assets. Confirm no authenticated or sensitive response is exposed with wildcard CORS. |
| CSP: Failure to Define Directive with No Fallback | 11 | Genuine security-hardening finding | Observed CSP lacks directives with no fallback. Review and add explicit restrictive directives such as `object-src 'none'` and `frame-ancestors` where compatible. |
| CSP: style-src unsafe-inline | 11 | Genuine security-hardening finding | Observed policy includes `style-src 'self' 'unsafe-inline'`. Remove inline styles or use nonces/hashes where feasible; document any required exception. |
| Server Leaks Version Information via Server header | 82 | Environment-specific low-risk disclosure | Evidence is `WSGIServer/0.2 CPython/3.13.18` from the local CI development server. Verify the production reverse proxy/server suppresses detailed version headers. |
| Cookie No HttpOnly Flag | 9 | Needs configuration review; not confirmed session-cookie exposure | The identified cookie is `pretalx_csrftoken`, not the authenticated session cookie. Check whether JavaScript must read the CSRF cookie and confirm session cookies remain HttpOnly. |
| Absence of Anti-CSRF Tokens | 6 | Likely false positive | Captured evidence is a native `<form method=dialog>` confirmation/dialog form, not a server-submitting state-changing form. Verify real POST forms retain Django CSRF tokens. |
| Information Disclosure - Suspicious Comments | 12 | Informational; review source comments | Review exposed comments for secrets, internal paths, or sensitive implementation details; none is established by the alert title alone. |
| Session Management Response Identified | 10 | Informational | ZAP identified session-management responses; not itself proof of a session vulnerability. |
| Modern Web Application | 4 | Informational | Technology fingerprinting only. |
| Authentication Request Identified | 3 | Informational | Login/authentication request identification only. |
| Timestamp Disclosure - Unix | 2 | Low; verify values are non-sensitive | Evidence contains a Unix timestamp in a static resource. Confirm it does not reveal sensitive operational data. |

## Important limitations

1. This was a passive scan of an isolated local CI deployment, not the production HTTPS deployment.
2. The ZAP browser smoke test initially failed because the test expected a nonexistent edit button on a reviewer page where the form was already displayed; the test is corrected in the next validation commit. The scan itself reached zero passive records remaining and exported reports.
4. A passive scan does not prove the absence of exploitable vulnerabilities and does not replace authenticated manual testing or an authorised active scan.
3. The CSP and server-header findings need review against production configuration before assigning production severity.
4. Do not close or mark alerts as fixed without a code/configuration change and a confirming retest.

## Evidence files

The workflow artifact contains:
- `reports/zap/alerts.json`
- `reports/zap/report.html`
- `reports/zap/summary.json`
- Playwright ZAP HTML report and server log
