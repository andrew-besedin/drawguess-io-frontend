export type ErrorMessages = Record<string, string>;

const COMMON_ERROR_MESSAGES: ErrorMessages = {
	NETWORK_ERROR: 'Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз.',
	INVALID_RESPONSE: 'Сервер вернул неожиданный ответ. Попробуйте позже.',
	INTERNAL_ERROR: 'Ошибка на сервере. Попробуйте позже.',
	TOO_MANY_REQUESTS: 'Слишком много попыток. Подождите немного и попробуйте снова.',
	PAYLOAD_TOO_LARGE: 'Слишком большой запрос.',
	VALIDATION_ERROR: 'Некорректные данные запроса.',
	UNAUTHORIZED: 'Войдите в аккаунт, чтобы продолжить.',
	FORBIDDEN: 'Недостаточно прав для этого действия.',
};

const DEFAULT_ERROR_MESSAGE = 'Что-то пошло не так. Попробуйте ещё раз.';

export const getErrorMessage = (code: string, messages: ErrorMessages = {}) =>
	messages[code] ?? COMMON_ERROR_MESSAGES[code] ?? DEFAULT_ERROR_MESSAGE;
