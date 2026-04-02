<script lang="ts">
	let logo = 'https://github.com/paranjayy.png';
</script>

<svelte:head>
	<title>OG Image - Paranjay</title>
</svelte:head>

<div class="og-card flex items-center justify-center bg-neutral-950 p-24 w-[1200px] h-[630px] font-sans">
	<div class="flex flex-col items-center gap-8">
		<img src={logo} alt="Paranjay avatar" class="h-32 w-32 rounded-full border-4 border-emerald-500 shadow-xl" />
		<h1 class="text-6xl font-bold text-neutral-50">Paranjay</h1>
		<p class="text-2xl text-neutral-400">Aspiring SDE | OmniWM Enthusiast</p>
	</div>
</div>
