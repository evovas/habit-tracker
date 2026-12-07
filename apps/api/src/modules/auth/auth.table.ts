import { index, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

import { usersTable } from '../users/users.table.ts';

export const sessionsTable = pgTable('sessions',
  {
    id: text().primaryKey(),
    userId: uuid()
      .notNull()
      .references(() => usersTable.id, { onDelete: 'cascade' }),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull(),
  },
  (table) => [
    index().on(table.userId),
  ],
);
