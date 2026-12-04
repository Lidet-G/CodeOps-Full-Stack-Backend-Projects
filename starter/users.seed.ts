// Four development accounts cover customer, courier, restaurant and staff roles.
// Password for all four classroom accounts: StudentPass!62 (Argon2id hash only).
export const USERS_SEED = [
  { email: 'almaz@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXp9ZmWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles: ['customer'] },
  { email: 'dawit@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXp9ZmWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles: ['customer'] },
  { email: 'courier@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXp9ZmWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles: ['courier'] },
  { email: 'staff@example.et', passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXp9ZmWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles: ['staff', 'restaurant'], restaurantId: 1 },
] as const;
