<script lang="ts">
	import { Copy, Check } from 'lucide-svelte';
	import SocialLinks from '$lib/components/SocialLinks.svelte';

	let copiedId = $state<string | null>(null);

	const copyToClipboard = async (content: string, id: string) => {
		try {
			await navigator.clipboard.writeText(content);
			copiedId = id;
			setTimeout(() => {
				copiedId = null;
			}, 2000);
		} catch (err) {
			console.error('Failed to copy text: ', err);
		}
	};

	const omniConfigCmd = `defaults write com.barut.OmniWM settings.hiddenBar.isCollapsed -bool false
defaults delete com.barut.OmniWM "NSStatusItem Preferred Position omniwm_main"
defaults delete com.barut.OmniWM "NSStatusItem Preferred Position omniwm_hiddenbar_separator"
killall OmniWM`;
</script>

<svelte:head>
	<title>Paranjay - MacOS OmniWM Setup</title>
	<meta
		name="description"
		content="My complete MacOS setup for power user productivity with OmniWM Tiling Window Manager"
	/>
</svelte:head>

<main class="z-10 px-3 text-center">
	<article class="prose prose-neutral pb-16 text-left">
		<a
			href="/"
			class="mb-8 inline-block text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-300"
			>← Back to Home</a
		>

		<h1 class="mb-8">MacOS OmniWM Setup</h1>

		<p>
			I've configured my Mac to be as fast as a tiled Linux environment. My primary tool for this is 
			<strong><a href="https://github.com/BarutSRB/OmniWM" target="_blank" class="font-bold underline decoration-blue-500">OmniWM</a></strong>, a tiling window manager that brings Niri-style and Dwindle layouts to macOS.
		</p>

		<h2>Core Workflow</h2>
		
		<p>
			OmniWM makes use of Apple's private APIs for high responsiveness. I use it to automate window tiling and provide a unified command palette for my entire OS. 
		</p>

		<p>
			The key to my speed is avoiding standard macOS desktops. Instead, I manage everything within OmniWM's workspace system and jump between apps using global hotkeys. 
		</p>

		<h2>Key Tools</h2>
		<ul>
			<li><strong>OmniWM</strong>: Tiling management and Command Palette (<code>Ctrl + Opt + Space</code>)</li>
			<li><strong>Ghostty</strong>: Powers my Quake Terminal (<code>Opt + `</code>)</li>
			<li><strong>Karabiner Elements</strong>: Used to create a powerful <strong>Hyper Key</strong> on Caps Lock that maps to <code>Ctrl + Option + Shift + Cmd</code></li>
		</ul>

		<h3>OmniWM Shortcuts</h3>
		<ul>
			<li><strong>Window Focus</strong>: <code>Option + Arrow Keys</code></li>
			<li><strong>Moving Windows</strong>: <code>Option + Shift + Arrow Keys</code></li>
			<li><strong>Switch Workspaces</strong>: <code>Option + 1-9</code></li>
			<li><strong>Toggle Fullscreen</strong>: <code>Option + Return</code></li>
		</ul>

		<h2>Recovery & Config Tips</h2>

		<p>
			If for some reason your menu bar icons get out of order or OmniWM needs a reset:
		</p>

		<div class="relative">
			<button
				class="absolute top-2 right-2 flex items-center gap-1 rounded border border-neutral-600 bg-neutral-800 px-2 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-neutral-500 hover:text-neutral-200"
				onclick={() => copyToClipboard(omniConfigCmd, 'omni-reset')}
			>
				{#if copiedId === 'omni-reset'}
					<Check size={12} class="text-green-400" />
					Copied!
				{:else}
					<Copy size={12} />
					Copy
				{/if}
			</button>
			<pre><code
					>{omniConfigCmd}</code
				></pre>
		</div>

		<p>
			OmniWM's configuration is stored at <code>~/.config/omniwm/settings.json</code>. You can edit this directly for deep customization.
		</p>
	</article>
	<SocialLinks />
</main>
