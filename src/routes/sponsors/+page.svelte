<script lang="ts">
	import SocialLinks from '$lib/components/SocialLinks.svelte';

	const tools = [
		{
			slug: 'java',
			name: 'Java',
			href: 'https://www.java.com/',
			description: 'My primary language for complex logic and systems. Rock solid.',
		},
		{
			slug: 'react',
			name: 'React / Next.js',
			href: 'https://nextjs.org/',
			description: 'How I build modern, scalable web applications with ease.',
		},
		{
			slug: 'svelte',
			name: 'Svelte 5',
			href: 'https://svelte.dev/',
			description: 'The future of UI. Really enjoying the new runes and simplicity.',
		},
		{
			slug: 'postgresql',
			name: 'PostgreSQL',
			href: 'https://www.postgresql.org/',
			description: 'The reliable, relational foundation for all my data needs.',
		},
		{
			slug: 'tailwind',
			name: 'Tailwind CSS',
			href: 'https://tailwindcss.com/',
			description: 'My favorite way to style applications - especially v4.',
		},
		{
			slug: 'springboot',
			name: 'Spring Boot',
			href: 'https://spring.io/projects/spring-boot',
			description: 'Enterprise-grade backend power that I rely on for scale.',
		}
	];
</script>

<svelte:head>
	<title>Tech Stack - Paranjay</title>
	<meta
		name="description"
		content="The technologies and tools I use to build and manage my projects."
	/>
</svelte:head>

<main class="px-3">
	<div class="pb-16">
		<a
			href="/"
			class="mb-6 inline-flex text-sm text-neutral-400 underline decoration-neutral-800 underline-offset-4 transition-colors hover:text-neutral-200 hover:decoration-neutral-500"
		>
			Back home
		</a>

		<h1
			class="text-[clamp(2.25rem,4vw,3.75rem)] leading-none font-bold tracking-tight text-neutral-100"
		>
			Tech Stack
		</h1>
		<p class="mt-3 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
			The essential technologies that power my development workflow.
		</p>

		<div class="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2">
			{#each tools as tool}
				<div class="flex flex-col rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 transition-all hover:border-neutral-700 hover:bg-neutral-800/80">
					<h2 class="text-xl font-semibold text-neutral-100">{tool.name}</h2>
					<p class="mt-2 flex-1 text-sm text-neutral-400">
						{tool.description}
					</p>
					<a href={tool.href} target="_blank" class="mt-4 text-xs font-medium text-emerald-500 hover:underline">Learn more →</a>
				</div>
			{/each}
		</div>
	</div>

	<SocialLinks />
</main>
