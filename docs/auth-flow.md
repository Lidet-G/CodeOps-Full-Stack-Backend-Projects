# Authentication flow notes

1. Register: validate email/password, check for an existing email, hash the password with Argon2id, store the user and return a safe user DTO.
2. Login: find by email and verify the supplied password against the stored hash. Both failure cases return `401 Invalid credentials`.
3. Access token: HS256, issuer `addis-eats`, 15 minutes, claims `sub`, `email`, `roles`.
4. Refresh token: HS256, separate secret, issuer `addis-eats`, 7 days, only `sub`. The server stores an Argon2 hash.
5. Refresh: verify signature/expiry, compare against stored hash, then issue and store a new pair. The old refresh token no longer matches.
6. Logout: clear the stored refresh hash. An already-issued access token can remain valid for up to 15 minutes; logout is not instant access-token revocation.

This is a classroom in-memory repository. A production system needs persistent storage, rate limiting, HTTPS, secure cookie handling for browser refresh tokens, and operational secret management.
