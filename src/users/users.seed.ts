export const USERS_SEED = [
 { email:'almaz@example.et', passwordHash:'$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXpZ9mWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles:['customer'] as const },
 { email:'dawit@example.et', passwordHash:'$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXpZ9mWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles:['customer'] as const },
 { email:'courier@example.et', passwordHash:'$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXpZ9mWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles:['courier'] as const },
 { email:'staff@example.et', passwordHash:'$argon2id$v=19$m=65536,t=3,p=4$fB9oDHYSusY1Ert5i8y46Q$6dlAQXpZ9mWrL96Wtwlb0irt1rQ+GE6E9PHEE3nMgWo', roles:['staff','restaurant'] as const, restaurantId:1 },
] as const;
