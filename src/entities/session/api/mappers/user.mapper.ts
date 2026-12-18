import type { User } from '../../model/types';
import type { GetMeResponseDTO } from '../dto/get-me.dto';

export const toUser = (dto: GetMeResponseDTO): User => ({
	id: dto.id,
	email: dto.email,
	displayName: dto.displayName,
});
