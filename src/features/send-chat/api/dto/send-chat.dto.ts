import { z } from 'zod';

export type SendChatRequestDTO = {
	text: string;
};

export const sendChatResponseDTOSchema = z.object({
	verdict: z.enum(['CORRECT', 'CLOSE', 'WRONG']).nullable(),
});

export type SendChatResponseDTO = z.infer<typeof sendChatResponseDTOSchema>;
