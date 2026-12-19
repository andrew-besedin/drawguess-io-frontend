import type { User } from '@/entities/session';
import type { RegisterResponseDTO } from '../dto/register.dto';

export const toUser = (dto: RegisterResponseDTO): User => ({
	kind: 'user',
	id: dto.id,
	email: dto.email,
	displayName: dto.displayName,
});
