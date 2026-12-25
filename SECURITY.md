# Security Policy

SkillSwap is an early-stage project. It has not undergone a production security audit. Please use test accounts and synthetic academic resources when working on the project.

## Reporting a vulnerability

Do not post sensitive vulnerability details, access tokens, service-account keys, or student information in a public issue.

Contact the repository owner, [Preksha Shah](https://github.com/Preksha-shah01), privately through an existing trusted channel. If a secure reporting channel is not available, open a public issue requesting a private way to communicate without including exploit details.

Include the affected component, reproduction steps using authorized test data, the expected and actual behavior, and a description of potential impact. Do not access, alter, or disclose data belonging to other people while investigating.

## Development and deployment practices

- Never commit `.env` files, MongoDB credentials, JWT signing secrets, or Firebase Admin service-account files.
- Store secrets outside the repository and restrict access to them.
- Use separate development, testing, and production Firebase and MongoDB environments.
- Review authorization on protected routes and resource edits/deletions.
- Restrict CORS to approved origins and enforce HTTPS before production use.
- Validate uploaded file type and size; do not share actual student documents publicly.
- Review dependency updates and run appropriate automated security checks before release.

No vulnerability response or fix timeframe is guaranteed. Report issues responsibly so the project team can assess them before public disclosure.
