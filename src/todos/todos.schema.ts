import { z } from 'zod';

export const createTodoSchema = z.object({
    todo: z.string().min(1).max(30),
    description: z.string().max(50),
    isFinished: z.boolean().default(false)
});

export type CreateTodoDto = z.infer<typeof createTodoSchema>;

export const updateTodoSchema = createTodoSchema.partial();
export type UpdateTodoDto = z.infer<typeof updateTodoSchema>;