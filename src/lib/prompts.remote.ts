import { command } from '$app/server';
import { z } from 'zod';

const ASYNC_SVELTE_PROMPT = `Update the svelte.config.js file to support async svelte...`;
// ... skipping others for simplicity unless they're needed.
// This is more for an AI agent to use to set up the site.
// For now, I'll provide a simplified version.

const getPromptsSchema = z.object({
	cursorRules: z.boolean(),
	usefulPackages: z.boolean(),
	helloWorld: z.boolean(),
});

export const remoteGetPrompts = command(getPromptsSchema, (opts) => {
	const prompts = [];
	if (opts.cursorRules) prompts.push("Setup the cursor rules for this project...");
	if (opts.usefulPackages) prompts.push("Run 'bun add zod neverthrow runed'");
	return prompts.join('\n');
});
