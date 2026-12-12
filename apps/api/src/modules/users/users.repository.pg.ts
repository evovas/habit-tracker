import { USER_ERROR_CODES } from '@habit-tracker/core/error-codes';
import { eq } from 'drizzle-orm';

import type { Db } from '../../db/client.ts';
import { isUniqueViolation } from '../../db/errors.ts';
import { ConflictError } from '../../shared/errors.ts';
import type { UsersRepository } from './users.repository.ts';
import { usersTable } from './users.table.ts';
import type { User } from './users.types.ts';

type UserRow = typeof usersTable.$inferSelect;

const toUser = (row: UserRow): User => ({
  id: row.id,
  email: row.email,
  passwordHash: row.passwordHash,
  createdAt: row.createdAt.toISOString(),
});

const toRow = (user: User): UserRow => ({
  ...user,
  createdAt: new Date(user.createdAt),
});

export class PostgresUsersRepository implements UsersRepository {
  constructor(private readonly db: Db) {}

  async create(data: User) {
    try {
      const [row] = await this.db
        .insert(usersTable)
        .values(toRow(data))
        .returning();
      if (!row) {
        throw new Error('Insert returned no rows');
      }
      return toUser(row);
    } catch (err) {
      if (isUniqueViolation(err)) {
        throw new ConflictError(
          'User with this email already exists',
          USER_ERROR_CODES.EMAIL_TAKEN,
        );
      }
      throw err;
    }
  }

  async delete(id: User['id']) {
    const deleted = await this.db
      .delete(usersTable)
      .where(eq(usersTable.id, id))
      .returning({ id: usersTable.id });

    return deleted.length > 0;
  }

  async getByEmail(email: User['email']) {
    const [row] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return row ? toUser(row) : undefined;
  }

  async getById(id: User['id']) {
    const [row] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    return row ? toUser(row) : undefined;
  }
}
