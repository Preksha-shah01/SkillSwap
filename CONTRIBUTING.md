# Contributing to SkillSwap

Thanks for your interest in SkillSwap! This early-stage project welcomes improvements that make peer learning and educational resource sharing easier for university students.

## Getting started

1. Review the [README](README.md) and the current [develop branch](https://github.com/Preksha-shah01/SkillSwap/tree/develop).
2. For substantial changes, open a [GitHub issue](https://github.com/Preksha-shah01/SkillSwap/issues) to discuss the problem and proposed implementation.
3. Fork the repository, clone your fork, and create a focused branch from `develop`.

```bash
git clone --branch develop https://github.com/YOUR_USERNAME/SkillSwap.git
cd SkillSwap
git switch -c feature/short-description
```

Install and configure the client and server according to the README. Use a test database, your own Firebase project, and dummy student data, never another person's credentials or private records.

## Development guidelines

- Keep changes focused. Avoid unrelated refactors in the same pull request.
- Follow the current React/JavaScript and Express code conventions.
- Validate input on the server, check authorization and handle errors explicitly.
- Prefer small components and clear, reusable functions.
- Preserve keyboard navigation, accessible labels, and responsive layouts.
- Keep secrets, student documents, uploaded test files and local build artifacts out of Git.
- For changes to API behavior, update related documentation.

## Testing your changes

From `client/`, run:

```bash
npm run build
npm run lint
```

For backend changes, start the server in a test environment and test the affected routes using your own authorized credentials. Verify both expected success and error paths. For UI changes, include screenshots when useful, without showing real student data.

## Commit and pull request process

Use a descriptive commit message, for example:

```bash
git add README.md
git commit -m "docs: clarify local setup"
git push -u origin feature/short-description
```

Open a pull request against `develop` including:

- The problem being addressed and proposed solution
- A short summary of changes
- Relevant issue link, if one exists
- Testing performed and any known limitations
- Screenshots for UI changes, when applicable

A maintainer should review changes before merging. Do not include sensitive information in a public pull request or issue.

## Reporting bugs and suggesting features

Use GitHub Issues and include reproduction steps, expected and actual behavior, environment details, and relevant sanitized error messages. For vulnerabilities, follow [SECURITY.md](SECURITY.md) rather than disclosing exploitable details publicly.

Please keep communication respectful and constructive, and respect the privacy of students and contributors.
