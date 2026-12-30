# Disposable email providers

[![npm version](https://img.shields.io/npm/v/@emailcheck/disposable-email-providers)](https://www.npmjs.com/package/@emailcheck/disposable-email-providers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE.md)

A list of about 170,000 domains of disposable and temporary email providers, as one JSON array. Use it to spot throwaway addresses at sign-up.

New providers appear all the time, and a list can be wrong about a domain. Prefer a warning or an extra check to a hard block, and keep your own allowlist.

## Use it

```bash
npm install @emailcheck/disposable-email-providers
```

### JavaScript

```javascript
const domains = new Set(require('@emailcheck/disposable-email-providers'));

function isDisposable(email) {
  return domains.has(email.split('@').pop().toLowerCase());
}

isDisposable('user@mailinator.com'); // true
```

In an ES module: `import list from '@emailcheck/disposable-email-providers' with { type: 'json' }`.

### Python

```python
import json

with open('disposable-email-providers.json') as f:
    domains = set(json.load(f))

def is_disposable(email):
    return email.rsplit('@', 1)[-1].lower() in domains
```

### PHP

```php
$domains = array_flip(json_decode(file_get_contents('disposable-email-providers.json'), true));

function isDisposable(string $email, array $domains): bool
{
    return isset($domains[strtolower(substr(strrchr($email, '@'), 1))]);
}
```

## Contribute

Add or remove domains in `disposable-email-providers.json`, keep the list sorted, and run `npm test`: it checks that every entry is one
lowercase domain and appears once. A change that raises the version in `package.json` is published to npm when it reaches
`master`.

## Related

- [email-validator-js](https://github.com/email-check-app/email-validator-js): email validation with both lists built in
- [free-email-providers](https://github.com/email-check-app/free-email-providers)
- [email-check.app](https://email-check.app): email validation as a service
