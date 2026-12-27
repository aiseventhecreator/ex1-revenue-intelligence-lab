# EX1 Revenue Intelligence Lab

**Ryan Alexander Cole · Applied sales technology** | [Portfolio](https://aiseventhecreator.github.io/showcase.html)

An original portfolio demonstration of evidence-led B2B account research, prioritization and discovery planning. This is an independent EX1 project, not an affiliated company's product, data, implementation or endorsement.

## Problem

A long prospect list is not a qualified pipeline. Sales teams need to distinguish observable research from hypotheses, identify what is still missing, and avoid rushing into outreach just because a company has a high score.

## Try it locally

**[Launch the live lab](https://aiseventhecreator.github.io/ex1-revenue-intelligence-lab/)** or download or clone this repository and open `index.html` in a modern browser. Nothing to install and no API key required. All 12 sample accounts, notes, scores and role references are fictional.

- Filter the queue by sector, status or search. Select an account to inspect four separate evidence components, potential versus supported score, blocking findings and discovery questions.
- Notice A07: it scores 100 but has a simulated restriction. It stays on Hold. A06 scores 70 but core fit is merely a hypothesis, so it remains Research first.
- Review a Priority review account, check the explicit review box and add it to the discovery shortlist. Remove an account to revoke that selection. Export only the reviewed fictional accounts as a local JSON file.
- The initial distribution is 4 priority-review, 5 research-first and 3 held accounts. No status authorizes live outreach.

## Scoring methodology

| Criterion | Weight |
| --- | ---: |
| Solution fit | 30 |
| Operational need | 30 |
| Timing signal | 20 |
| Buyer-role visibility | 20 |

Each factor has a level from 0 to 3. Supported score = sum of weighted level/3 for supported facts only, rounded once. Potential score additionally includes hypotheses. Unknown and contradicted findings earn zero. Priority review requires at least 70 supported points, supported fit and need at level 2 or higher, no core contradiction and no restriction. Restrictions and contradicted core evidence always override numeric score. Ranking is deterministic: status, supported score, potential score, ID. These are heuristic demonstration scores, **not calibrated probabilities of close, real account ratings or revenue forecasts**.

## Architecture

```mermaid
flowchart LR
  A[Fictional account evidence] --> B[Validate and score]
  B --> C[Rank with hard gates]
  C --> D[Inspect evidence and gaps]
  D --> E[Explicit human review]
  E --> F[Local fictional shortlist export]
```

| File | Responsibility |
| --- | --- |
| data.js | 12 invented B2B account scenarios |
| engine.js | Validation, deterministic scoring, ranking and shortlist gate |
| app.js | Search, inspection, discovery questions, review and local export |
| index.html / style.css | Responsive browser workspace |
| tests/engine.test.cjs | Repeatable automated tests without dependencies |

## Verification

Run `node --test tests/engine.test.cjs` with a current Node.js installation. All 14 tests passed in the development workspace. One test covers all 256 combinations of four evidence states across the four criteria at bounded example levels. Other tests cover exact arithmetic, invalid evidence, duplicate IDs, priority constraints, restrictions, review gating, removal and export isolation. Live Chrome functional checks confirmed the 12/4/5/3 counts, status and combined segment filters, empty search, hard hold and unconfirmed fit, explicit review of two accounts, download event and removal disabling export. The export file contents were not independently inspected. This is not independent or complete mobile or cross-browser certification.

## Scope and limitations

- No actual clients, partners, contact lists, emails, credentials, private source, customer data, or real company claims.
- Deterministic heuristics and template-based discovery questions, not live AI inference, CRM integration, automatic research, lead generation or sending.
- Session-only state; export is for planning and has no authority to contact anyone.
- Original AI-assisted implementation in collaboration with Ryan; the score weights are illustrative assumptions rather than validated commercial performance.
- Future work: provenance and freshness checks on authorized real sources, configurable scoring, CRM integration with permissions, accessibility and cross-browser testing, and outcome-based validation with consenting sales teams.

[GitHub profile](https://github.com/aiseventhecreator) · [Project HERO learning lab](https://aiseventhecreator.github.io/lab.html) · [Concierge One demo](https://aiseventhecreator.github.io/concierge-one-demo/)
