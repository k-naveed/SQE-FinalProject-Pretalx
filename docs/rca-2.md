# Root Cause Analysis 2: Markdown Editor & Speaker Form Accessibility Defect (T3.6)

**Defect ID:** `AXE-01` / Issue #19  
**Severity:** Medium | **Priority:** P2  
**Linked Risk:** `PR-08` (High, Score: 9) | **Requirement:** `REQ-01`  
**Owner:** Khurram Naveed (Member 3)

---

## 1. Problem Statement

Automated accessibility evaluation via `@axe-core/playwright` and Google Lighthouse on the speaker talk proposal submission screen (`/sqe-conf/submit/`) revealed 3 accessibility violations:
1. Low color contrast on helper pills (`.event-pill-meta`, `.event-pill-hint`) failing WCAG 2.1 AA (contrast ratio $< 4.5:1$).
2. Semantics mismatch on Markdown toolbar radio controls where button labels did not match ARIA accessible names.
3. Tab navigation sequence trap inside the Markdown preview switcher.

---

## 2. 5 Whys Analysis

1. **Why did the speaker submission form fail automated accessibility scans?**  
   *Because custom styles and third-party Markdown toolbar markup violated WCAG 2.1 AA contrast and role standards.*
2. **Why was the color contrast below the 4.5:1 ratio?**  
   *Because the CSS stylesheet used light gray text (`#888888`) over a light off-white background (`#f8f9fa`) to visually de-emphasize helper text.*
3. **Why did the Markdown editor toolbar controls have ARIA naming mismatches?**  
   *Because the toolbar was built using radio-input elements styled as buttons without providing explicit `aria-label` or `aria-labelledby` bindings.*
4. **Why weren't accessible UI libraries or WCAG tokens used originally?**  
   *Because upstream UI styling focused primarily on visual aesthetics and browser cross-compatibility without integrating automated accessibility checks in development.*
5. **Why wasn't this caught prior to deployment?**  
   *Because manual visual testing was performed without assistive technology (screen readers) or automated accessibility scanners like Axe-core in the upstream build pipeline.*

---

## 3. Fishbone (Ishikawa) Diagram

```mermaid
flowchart LR
    subgraph Design
        D1[Low contrast text colors chosen for visual hierarchy]
        D2[Focus styling suppressed on active inputs]
    end
    subgraph FrontendCode
        F1[Custom Markdown toolbar using unlabelled radios]
        F2[Missing aria-label attributes on icon buttons]
    end
    subgraph Tooling
        T1[Axe-core scanner missing in legacy pipeline]
        T2[Lighthouse audits not gated in CI]
    end
    subgraph Process
        P1[WCAG 2.1 AA not enforced in PR review]
        P2[No keyboard-only navigation testing]
    end

    D1 --> Problem([Defect: WCAG & ARIA Accessibility Failure])
    D2 --> Problem
    F1 --> Problem
    F2 --> Problem
    T1 --> Problem
    T2 --> Problem
    P1 --> Problem
    P2 --> Problem
```

---

## 4. Corrective and Preventive Actions

### Corrective Action (Implemented)
- Added dedicated accessible stylesheet `src/pretalx/static/cfp/css/submission-accessibility.css`:
  - Adjusted text contrast to high-contrast `#2c3e50` (contrast ratio $> 7.1:1$, exceeding AAA).
  - Added visible outline focus rings on keyboard tab navigation.
- Fixed template markup in `src/pretalx/common/templates/common/widgets/markdown.html` providing explicit accessible names.
- Reran Axe-core: violations dropped from 3 to 1 (minor library limitation).

### Preventive Action (Long-Term)
- Integrate `@axe-core/playwright` automated scans into the pull-request CI pipeline (`tests/team/e2e/usability/accessibility.spec.ts`).
- Establish a design system palette with pre-validated WCAG 2.1 AA color pairings.
- Mandate keyboard-only navigation verification as part of Definition of Done for all UI screens.


## 5. Evidence and verification record

- Team issue: [AW2522/SQE-FinalProject-Pretalx#19 — AXE-01](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/19), closed.
- Resolution comment: [Issue #19 resolution](https://github.com/AW2522/SQE-FinalProject-Pretalx/issues/19#issuecomment-7259087362).
- Implementing pull request: [PR #12 — Member 3 testing](https://github.com/AW2522/SQE-FinalProject-Pretalx/pull/12), merged as `08011e72c4c0cb2cddb7582dee950dd618a7c4e1`.
- Axe after report: `reports/axe/after/speaker-form.json` — generated 2026-11-29; 1 remaining minor `aria-allowed-role` finding on Choices.js `.choices__input--cloned`, with 40 passes.
- Lighthouse after report: `reports/lighthouse/after/speaker-after.html` — historical speaker-form audit (Performance 98, Accessibility 100, Best Practices 100, SEO 100).

The recorded improvement is **3 Axe violations before to 1 minor violation after**. Do not describe the speaker scan as zero violations. The remaining minor Choices.js finding is separate from the three original AXE-01 findings. Organiser review accessibility findings are tracked separately in `docs/accessibility-findings.md`.

## 6. Current-branch retest distinction

The current Member 3 CI work also found an organiser-page Choices.js listbox child-role issue. A targeted fix was added to `src/pretalx/static/common/js/forms/select.js` in the validation branch; its fresh Axe result is pending. This later finding must not be retroactively substituted for the historical AXE-01 speaker-form evidence above.
