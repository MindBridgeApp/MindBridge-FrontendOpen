# MindBridge Open-Source Pre-Commit Checklist

Official site: [themindbridge.app](https://themindbridge.app)

Before committing **any code** to the open-source bundle, confirm every item below.

## Absolute blockers (if YES → do NOT commit)

- [ ] Does this include or reference safety thresholds, risk scores, severity classification, or escalation triggers?
- [ ] Does it encode decision-making logic or orchestration?
- [ ] Does it interpret user input or generate meaning beyond rendering?
- [ ] Does it include prompt templates, classifier prompts, or derived-data logic?
- [ ] Does it reference internal APIs, private endpoints, or proprietary services?
- [ ] Does it include real user data, real identifiers, or any PII/PHI?

If any answer is YES → stop. This code does not belong in the open-source bundle.

## Required conditions (all must be YES)

- [ ] Presentation-only (UI/visualization/layout)
- [ ] Logic is passed via props or local UI state only
- [ ] No API calls (`fetch`, `axios`, etc.)
- [ ] No analytics calls or event tracking
- [ ] No references to `server/**` code
- [ ] No references to prompt kits or model behavior

## Security & privacy

- [ ] No secrets, tokens, API keys, provider credentials
- [ ] No real endpoints or internal hostnames
- [ ] No logging of sensitive data

## Final question

Could a competitor use this to infer how MindBridge thinks, decides, classifies, prioritizes, or escalates?

- [ ] No → commit is allowed
- [ ] Yes → do not commit

