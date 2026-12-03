# Day 61 — Authentication with JWT

##  acceptance checklist

- [ ] `auth-flow.sh` completes end to end.
- [ ] No response or log line contains a password hash.
- [ ] A tampered access-token payload returns 401.
- [ ] `/restaurants` works without a token; `/orders` does not.
- [ ] No secret appears in Git history.
- [ ] The previous API-key guard and its configuration have been deleted.
