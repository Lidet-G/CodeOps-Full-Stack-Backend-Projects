// Three classroom users. Passwords are pre-hashed with Argon2id; plaintext passwords are not committed.
export const USERS_SEED = [
  { email: 'almaz@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$V+o4NBnn0RR8+/HXO0IixQ$sCWHZPRIW8jnAEjWQvK1m8xGjKnJ8oBzzZzzDbM05dQ', roles: ['customer'] },
  { email: 'dawit@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$/L8RKGIeAL3vSds6yZfCig$P/9EYMsZN+V7ZnDNeZZwBUZea/nc3r9uAKt9ZwRHj2M', roles: ['customer'] },
  { email: 'staff@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$nq0vyQK3rYW6MHByGag+0Q$qaMlL+jM+yfeZvesbIVhtpVjH7KDJwc82W2exWYyDGw', roles: ['staff'] },
] as const;
