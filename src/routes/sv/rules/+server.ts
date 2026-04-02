import { error, text } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
	const rule = url.searchParams.get('rule');
	if (!rule) throw error(400, 'Missing rule name');

	try {
        // Try reading from lib/assets/rules
		const content = await import(`../../lib/assets/rules/${rule}.mdc?raw`);
		return text(content.default);
	} catch (e) {
		throw error(404, `Rule ${rule} not found`);
	}
};
