import type { Session } from './auth.types.ts';

export interface SessionsRepository {
  create(data: Session): Promise<Session>;
  getById(id: Session['id']): Promise<Session | undefined>;
  deleteById(id: Session['id']): Promise<boolean>;
  deleteAllByUserId(userId: Session['userId']): Promise<boolean>;
}
