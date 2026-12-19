import type { User } from '@/entities/session';
import type { LoginResponseDTO } from '../dto/login.dto';

export const toUser = (dto: LoginResponseDTO): User => ({
	kind: 'user',
	id: dto.id,
	email: dto.email,
	displayName: dto.displayName,
});
