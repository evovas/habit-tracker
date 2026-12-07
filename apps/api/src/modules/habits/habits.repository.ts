import type { User } from '../users/users.types.ts';
import type { Habit } from './habits.types.ts';

export interface HabitsRepository {
  findAll(userId: User['id']): Promise<Habit[]>;
  findById(id: Habit['id'], userId: User['id']): Promise<Habit | undefined>;
  create(data: Habit): Promise<Habit>;
  update(data: Habit, userId: User['id']): Promise<Habit>;
  delete(id: Habit['id'], userId: User['id']): Promise<boolean>;
}
