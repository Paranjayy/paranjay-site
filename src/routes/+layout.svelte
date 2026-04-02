<script>
	import '../app.css';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	injectAnalytics({ mode: dev ? 'development' : 'production' });

	let { children } = $props();
</script>

<svelte:head>
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Paranjay" />
	<meta property="og:title" content="Paranjay" />
	<meta property="og:description" content="Aspiring SDE, Learning full-stack development, and OmniWM enthusiast." />
	<meta property="og:url" content="https://paranjayy.github.io" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Paranjay" />
	<meta name="twitter:description" content="Aspiring SDE, Learning full-stack development, and OmniWM enthusiast." />
	<meta name="color-scheme" content="dark light" />
</svelte:head>

<div class="relative min-h-screen w-full text-neutral-50">
	<div
		class="grid-pattern fixed inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,white_0%,white_75%,transparent_100%)]"
	></div>

	<div class="relative z-10 flex h-full w-full justify-center overflow-auto p-4 sm:p-8">
		<div class="w-full max-w-2xl animate-fade-in-up">
			{@render children()}
		</div>
	</div>
</div>

<ThemeToggle />
