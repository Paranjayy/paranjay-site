<script lang="ts">
	import SocialLinks from '$lib/components/SocialLinks.svelte';
</script>

<svelte:head>
	<title>Paranjay</title>
	<meta name="description" content="Aspiring SDE, Learning full-stack development, and OmniWM enthusiast." />
</svelte:head>

<main class="z-10 px-3 text-center">
	<div class="pb-16 text-left">
		<div class="mb-8 flex justify-center">
			<!-- Paranjay Logo or Avatar -->
			<div class="flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-emerald-500 shadow-lg">
				<span class="text-4xl font-bold text-white">P</span>
			</div>
		</div>
		<h1 class="mb-0 pb-0 text-4xl font-bold tracking-tight text-neutral-100">Paranjay</h1>
		<p class="mx-0 mt-2 mb-8 text-neutral-300">
			<a
				href="https://github.com/paranjayy"
				target="_blank"
				class="text-neutral-100 underline decoration-neutral-700 underline-offset-2 transition-colors hover:decoration-neutral-400"
				>developer</a
			>,
			<a
				href="https://leetcode.com/u/Paranjayy/"
				target="_blank"
				class="text-neutral-100 underline decoration-neutral-700 underline-offset-2 transition-colors hover:decoration-neutral-400"
				>DSA enthusiast</a
			>, and
			<a
				href="/macos"
				class="text-neutral-100 underline decoration-neutral-700 underline-offset-2 transition-colors hover:decoration-neutral-400"
				>OmniWM user</a
			>. Based in India.
		</p>

		<h3 class="mb-4 text-lg font-medium text-neutral-200">Featured Projects & Resources:</h3>

		<div class="space-y-3">
			<a
				href="https://github.com/BarutSRB/OmniWM"
				target="_blank"
				class="block rounded-lg border border-neutral-800 bg-neutral-900 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-800/80"
			>
				<span class="font-medium text-neutral-100">OmniWM</span>
				<span class="mt-1 block text-sm text-neutral-400"
					>The tiling window manager for macOS I'm currently using and contributing to.</span
				>
			</a>

			<a
				href="/macos"
				class="block rounded-lg border border-neutral-800 bg-neutral-900 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-800/80"
			>
				<span class="font-medium text-neutral-100">My MacOS Setup</span>
				<span class="mt-1 block text-sm text-neutral-400"
					>A guide on how I've configured my Mac for maximum productivity with OmniWM and Karabiner.</span
				>
			</a>

			<a
				href="/karabiner"
				class="block rounded-lg border border-neutral-800 bg-neutral-900 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-800/80"
			>
				<span class="font-medium text-neutral-100">Keyboard Config</span>
				<span class="mt-1 block text-sm text-neutral-400"
					>My Karabiner-Elements layers and visualizer for the OmniWM workflow.</span
				>
			</a>

			<a
				href="https://github.com/paranjayy/paranjayy"
				target="_blank"
				class="block rounded-lg border border-neutral-800 bg-neutral-900 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-800/80"
			>
				<span class="font-medium text-neutral-100">GitHub Profile</span>
				<span class="mt-1 block text-sm text-neutral-400"
					>Check out my latest activity, stats, and projects on GitHub.</span
				>
			</a>
		</div>
	</div>
	<SocialLinks />
</main>
