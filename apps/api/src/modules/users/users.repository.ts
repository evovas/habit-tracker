import type { User } from './users.types.ts';

export interface UsersRepository {
  create(data: User): Promise<User>;
  delete(id: User['id']): Promise<boolean>;
  getByEmail(email: User['email']): Promise<User | undefined>;
  getById(id: User['id']): Promise<User | undefined>;
}
