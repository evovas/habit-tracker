import { eq } from 'drizzle-orm';

import type { Db } from '../../db/client.ts';
import type { SessionsRepository } from './auth.repository.ts';
import { sessionsTable } from './auth.table.ts';
import type { Session } from './auth.types.ts';

type SessionRow = typeof sessionsTable.$inferSelect;

const toSession = (row: SessionRow): Session => ({
  id: row.id,
  userId: row.userId,
  createdAt: row.createdAt.toISOString(),
  expiresAt: row.expiresAt.toISOString(),
});

const toRow = (session: Session): SessionRow => ({
  ...session,
  createdAt: new Date(session.createdAt),
  expiresAt: new Date(session.expiresAt),
});

export class PostgresSessionsRepository implements SessionsRepository {
  constructor(private readonly db: Db) {}

  async create(session: Session) {
    const [row] = await this.db
      .insert(sessionsTable)
      .values(toRow(session))
      .returning();

    if (!row) {
      throw new Error('Insert returned no rows');
    }

    return toSession(row);
  }

  async getById(id: Session['id']) {
    const [row] = await this.db
      .select()
      .from(sessionsTable)
      .where(eq(sessionsTable.id, id))
      .limit(1);

    return row ? toSession(row) : undefined;
  }

  async deleteById(id: Session['id']) {
    const deleted = await this.db
      .delete(sessionsTable)
      .where(eq(sessionsTable.id, id))
      .returning({ id: sessionsTable.id });

    return deleted.length > 0;
  }

  async deleteAllByUserId(userId: Session['userId']) {
    const deleted = await this.db
      .delete(sessionsTable)
      .where(eq(sessionsTable.userId, userId))
      .returning({ id: sessionsTable.id });

    return deleted.length > 0;
  }
}
