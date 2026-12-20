import { z } from 'zod';

export const getCategoriesResponseDTOSchema = z.array(
	z.object({
		id: z.number(),
		name: z.string(),
	}),
);

export type GetCategoriesResponseDTO = z.infer<typeof getCategoriesResponseDTOSchema>;
