<script lang="ts">
	import { codeToHtml } from 'shiki';
	import { Copy, Check, CheckCircle } from 'lucide-svelte';
	import Keyboard from '$lib/components/Keyboard.svelte';
	import myConfig from './karabiner.json';
	import { onMount } from 'svelte';

	let html = $state('');
	let showModal = $state(false);
	let copied = $state(false);
	let currentTheme = $state<'dark' | 'light'>('dark');

	onMount(() => {
		currentTheme = (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark';

		const observer = new MutationObserver(() => {
			currentTheme = (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark';
		});
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		});

		return () => observer.disconnect();
	});

	$effect(() => {
		const shikiTheme = currentTheme === 'light' ? 'github-light' : 'github-dark';
		const run = async () => {
			const innerHtml = await codeToHtml(JSON.stringify(myConfig, null, 2), {
				lang: 'json',
				theme: shikiTheme
			});
			html = innerHtml;
		};

		run();
	});

	const copy = () => {
		navigator.clipboard.writeText(JSON.stringify(myConfig));
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	};
</script>

<svelte:head>
	<title>Paranjay - Keyboard Config</title>
</svelte:head>

<div class="flex flex-col items-start gap-8">
	<a
		href="/"
		class="mb-2 text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-300"
		>← Back to Home</a
	>
	<h2 class="text-2xl font-semibold text-neutral-100">My Keyboard Configuration</h2>

	<p class="leading-relaxed text-neutral-300">
		I use <strong>Karabiner-Elements</strong> to create a system-wide "Hyper Key" on my Caps Lock. This allows me to use 
		complex global shortcuts without interfering with standard app keybindings. It's the perfect companion for 
		<strong>OmniWM</strong>.
	</p>

	<button
		class="rounded-lg border-2 border-emerald-500 bg-transparent px-4 py-2 font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:text-emerald-200"
		onclick={() => (showModal = true)}
	>
		View JSON Config
	</button>

	<Keyboard />

	<div>
		<h3 class="mb-4 text-xl font-medium text-neutral-100">Global OmniWM Hotkeys:</h3>
		<ul class="w-full space-y-2 font-medium">
			<li class="flex items-center gap-2 border-b border-neutral-800 py-2 text-neutral-300 last:border-b-0">
				<CheckCircle size={16} class="text-emerald-500" />
				<span><strong>Option + Arrows</strong>: Navigate windows</span>
			</li>
			<li class="flex items-center gap-2 border-b border-neutral-800 py-2 text-neutral-300 last:border-b-0">
				<CheckCircle size={16} class="text-emerald-500" />
				<span><strong>Option + Shift + Arrows</strong>: Move focused window</span>
			</li>
			<li class="flex items-center gap-2 border-b border-neutral-800 py-2 text-neutral-300 last:border-b-0">
				<CheckCircle size={16} class="text-emerald-500" />
				<span><strong>Option + Return</strong>: Toggle Fullscreen</span>
			</li>
			<li class="flex items-center gap-2 border-b border-neutral-800 py-2 text-neutral-300 last:border-b-0">
				<CheckCircle size={16} class="text-emerald-500" />
				<span><strong>Ctrl + Option + Space</strong>: Command Palette</span>
			</li>
			<li class="flex items-center gap-2 border-b border-neutral-800 py-2 text-neutral-300 last:border-b-0">
				<CheckCircle size={16} class="text-emerald-500" />
				<span><strong>Option + `</strong>: Quake Terminal</span>
			</li>
		</ul>
	</div>
</div>

{#if showModal}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
		onclick={() => (showModal = false)}
		onkeydown={(e) => e.key === 'Escape' && (showModal = false)}
		role="button"
		tabindex="0"
	>
		<div
			class="z-50 max-h-[90vh] w-full max-w-4xl overflow-auto rounded-lg border border-neutral-800 bg-neutral-900 p-6"
			onclick={(e) => e.stopPropagation()}
			role="none"
		>
			<div class="mb-4 flex items-center justify-between">
				<h3 class="text-xl font-semibold text-neutral-100">Karabiner JSON Configuration</h3>
				<button
					class="text-neutral-400 transition-colors hover:text-neutral-100"
					onclick={() => (showModal = false)}
				>
					✕
				</button>
			</div>
			<div class="mb-4">
				<button
					class="flex items-center gap-2 rounded-lg border-2 border-emerald-500 bg-transparent px-3 py-2 font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:text-emerald-200"
					onclick={copy}
				>
					{#if copied}
						<Check size={16} class="text-emerald-400" />
						Copied!
					{:else}
						<Copy size={16} />
						Copy Config
					{/if}
				</button>
			</div>
			<div class="rounded-lg bg-neutral-800 p-4 text-sm font-mono leading-relaxed">
				{@html html}
			</div>
		</div>
	</div>
{/if}
