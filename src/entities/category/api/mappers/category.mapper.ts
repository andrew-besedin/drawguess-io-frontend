import type { Category } from '../../model/types';
import type { GetCategoriesResponseDTO } from '../dto/get-categories.dto';

export const toCategories = (dto: GetCategoriesResponseDTO): Category[] =>
	dto.map((category) => ({ id: category.id, name: category.name }));
