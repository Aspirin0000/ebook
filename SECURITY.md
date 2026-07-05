# Security Policy

## Supported Version

The public repository tracks the latest `Front` branch.

## Reporting a Vulnerability

Please report vulnerabilities through GitHub issues only if no sensitive details
are required. For issues that include credentials, exploit details, or private
deployment information, contact the maintainer privately first.

## Security Notes

- The frontend sends API requests with `credentials: "include"`.
- Admin navigation is hidden in the UI based on local role state, but real access
  control must be enforced by the backend.
- Do not commit `.env`, production API URLs, tokens, database exports, or user data.
