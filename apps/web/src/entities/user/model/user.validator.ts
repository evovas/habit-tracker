import { z } from 'zod';

export const zUser = z.object({
  id: z.uuid(),
  email: z.email(),
});
