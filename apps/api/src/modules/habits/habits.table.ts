import { index, pgTable, smallint, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

import { usersTable } from '../users/users.table.ts';

export const habitsTable = pgTable('habits',
  {
    id: uuid().primaryKey(),
    userId: uuid()
      .notNull()
      .references(() => usersTable.id, { onDelete: 'cascade' }),
    name: varchar({ length: 120 }).notNull(),
    activeDays: smallint().array().notNull(),
    weekGoal: smallint().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull(),
  },
  (table) => [
    index().on(table.userId),
  ],
);
