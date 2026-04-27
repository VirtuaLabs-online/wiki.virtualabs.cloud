# Contributing to the VirtuaLabs Knowledgebase

Thanks for helping with the wiki.

We want this repo to be easy to contribute to, whether you are fixing a typo, improving a technical explanation, adding screenshots, or translating an entire section.

## What We Welcome

You are welcome to contribute:

- corrections and clarifications
- new guides
- updated screenshots
- translation work
- structural improvements to navigation and discoverability

## Before You Open a PR

Please try to:

1. keep changes focused
2. match the tone and structure of nearby docs
3. verify links and screenshots
4. run a local build if your change is more than trivial

Build command:

```bash
npm run build
```

## Writing Guidelines

When editing docs in this repo:

- prefer practical guidance over marketing language
- write for real users trying to solve a real problem
- avoid unnecessary beginner explanations if the page is aimed at experienced creators
- keep pages skimmable with short sections, tables, and callouts where useful
- avoid em dashes and en dashes
- do not invent technical behavior when the source is uncertain

For technical pages:

- be explicit about tradeoffs
- note when behavior depends on shader support, platform, or project setup
- avoid promising exact performance outcomes unless they are actually measured and documented

## Screenshots and Images

If you add screenshots:

- prefer `.webp`
- crop tightly enough that the important UI is obvious
- avoid leaking personal or sensitive project information
- use captions when the figure needs context

Keep screenshots in the relevant subfolder under `static/img/`.

## Translations

Translation contributions are welcome.

When multi-language support is enabled for a locale, translated docs should live under:

```text
i18n/<locale>/docusaurus-plugin-content-docs/current/
```

Please keep translated docs structurally aligned with the English source unless there is a strong reason not to.

For translated pages:

- preserve valid MDX syntax
- do not casually change import lines or JSX blocks
- be careful with relative links
- prefer explicit heading IDs when anchor stability matters

## Pull Request Tips

Good PRs usually:

- explain what changed
- explain why it changed
- stay scoped to one topic
- include screenshots if the UI or page layout changed

If your PR adds a new guide or a new language, say that clearly in the PR description.

## Recognition

We want contributors to be acknowledged.

If you make a meaningful contribution, please add yourself to [CREDITS.md](./CREDITS.md) in the appropriate section, or mention it in your PR and we can do it during review.

## Need Help?

If you are unsure where something belongs, open an issue first.

If the docs are incomplete and you need clarification while contributing, that is useful feedback too.
