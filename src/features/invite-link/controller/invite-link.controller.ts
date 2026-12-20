export const getInviteLink = (code: string) => `${window.location.origin}/room/${code}`;

export async function copyInviteLink(code: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(getInviteLink(code));
		return true;
	} catch {
		return false;
	}
}
