<script lang="ts">
	let keyTitle = $state('Hover a key');
	let keyDescription = $state('Explore the keyboard shortcuts of my OmniWM setup');
	let hoveredKey = $state.raw<{ label: string } | null>(null);
	let lastTimeout: number | null = null;

	const layout = $state([
		[
			{ label: 'Esc', width: 50 },
			{ label: 'F1', width: 40 },
			{ label: 'F2', width: 40 },
			{ label: 'F3', width: 40 },
			{ label: 'F4', width: 40 },
			{ label: 'F5', width: 40 },
			{ label: 'F6', width: 40 },
			{ label: 'F7', width: 40 },
			{ label: 'F8', width: 40 },
			{ label: 'F9', width: 40 },
			{ label: 'F10', width: 40 },
			{ label: 'F11', width: 40 },
			{ label: 'F12', width: 40 },
			{ label: 'Del', width: 50 }
		],
		[
			{ 
				label: '`', 
				width: 40,
				title: 'Quake Terminal',
				description: 'Option + ` toggles the sliding Ghostty terminal'
			},
			{ label: '1', width: 40, title: 'Workspace 1', description: 'Option + 1 switches to workspace 1' },
			{ label: '2', width: 40, title: 'Workspace 2', description: 'Option + 2 switches to workspace 2' },
			{ label: '3', width: 40, title: 'Workspace 3', description: 'Option + 3 switches to workspace 3' },
			{ label: '4', width: 40, title: 'Workspace 4', description: 'Option + 4 switches to workspace 4' },
			{ label: '5', width: 40, title: 'Workspace 5', description: 'Option + 5 switches to workspace 5' },
			{ label: '6', width: 40 },
			{ label: '7', width: 40 },
			{ label: '8', width: 40 },
			{ label: '9', width: 40 },
			{ label: '0', width: 40 },
			{ label: '-', width: 40 },
			{ label: '=', width: 40 },
			{ label: 'Backspace', width: 80 }
		],
		[
			{ label: 'Tab', width: 60, title: 'Focus Prev', description: 'Option + Tab focus previous window' },
			{ label: 'Q', width: 40 },
			{ label: 'W', width: 40 },
			{ label: 'E', width: 40 },
			{ label: 'R', width: 40 },
			{ label: 'T', width: 40, title: 'Tabbed mode', description: 'Option + T toggles tabbed columns in Niri' },
			{ label: 'Y', width: 40 },
			{ label: 'U', width: 40 },
			{ label: 'I', width: 40 },
			{ label: 'O', width: 40, title: 'Overview', description: 'Option + Shift + O opens OmniWM Overview' },
			{ label: '[', width: 40 },
			{ label: ']', width: 40 },
			{ label: '\\', width: 60 }
		],
		[
			{ label: 'Caps', width: 70, title: 'Hyper Key', description: 'Mapped to mapped to Ctrl+Opt+Shift+Cmd with Karabiner' },
			{ label: 'A', width: 40 },
			{ label: 'S', width: 40 },
			{ label: 'D', width: 40 },
			{ label: 'F', width: 40 },
			{ label: 'G', width: 40 },
			{ label: 'H', width: 40, title: 'Focus Left', description: 'Option + Arrow left (or H in vim mode) focus left window' },
			{ label: 'J', width: 40, title: 'Focus Down', description: 'Option + Arrow down focus window below' },
			{ label: 'K', width: 40, title: 'Focus Up', description: 'Option + Arrow up focus window above' },
			{ label: 'L', width: 40, title: 'Focus Right', description: 'Option + Arrow right focus right window' },
			{ label: ';', width: 40 },
			{ label: "'", width: 40 },
			{ label: 'Enter', width: 90, title: 'Fullscreen', description: 'Option + Return toggles fullscreen' }
		],
		[
			{ label: 'Shift', width: 90 },
			{ label: 'Z', width: 40 },
			{ label: 'X', width: 40 },
			{ label: 'C', width: 40 },
			{ label: 'V', width: 40 },
			{ label: 'B', width: 40, title: 'Balance', description: 'Option + Shift + B balances window sizes' },
			{ label: 'N', width: 40 },
			{ label: 'M', width: 40, title: 'Menu Anywhere', description: 'Ctrl + Option + M shows app menu at cursor' },
			{ label: ',', width: 40 },
			{ label: '.', width: 40 },
			{ label: '/', width: 40 },
			{ label: 'Shift', width: 90 }
		],
		[
			{ label: 'fn', width: 60 },
			{ label: 'ctrl', width: 60 },
			{ label: 'opt', width: 60 },
			{ label: 'cmd', width: 60 },
			{ label: '', width: 260, title: 'Command Palette', description: 'Ctrl + Option + Space opens OmniWM Command Palette' },
			{ label: 'cmd', width: 60 },
			{ label: 'opt', width: 60 }
		]
	]);

	const keyHeight = 40;
	const rowSpacing = 10;
	const keySpacing = 8;
	const svgWidth = 800;
	const svgHeight = layout.length * (keyHeight + rowSpacing) + rowSpacing;
	const rowOffsets = [10, 10, 30, 40, 50, 10];

	const keys = $derived(
		layout.flatMap((row, rowIndex) => {
			let x = rowOffsets[rowIndex];
			const y = rowSpacing + rowIndex * (keyHeight + rowSpacing);
			return row.map((key) => {
				const k = { ...key, x, y };
				x += key.width + keySpacing;
				return k;
			});
		})
	);

	function handleMouseEnter(key: (typeof keys)[0]) {
		hoveredKey = key;
		if (lastTimeout) clearTimeout(lastTimeout);
		keyTitle = key.title || 'Hover a key';
		keyDescription = key.description || 'Hover one of the keys to see the shortcut';
	}

	function handleMouseLeave() {
		hoveredKey = null;
		if (lastTimeout) clearTimeout(lastTimeout);
		lastTimeout = window.setTimeout(() => {
			keyTitle = 'Hover a key';
			keyDescription = 'Explore the keyboard shortcuts of my OmniWM setup';
		}, 150);
	}

	$effect(() => {
		return () => {
			if (lastTimeout) clearTimeout(lastTimeout);
		};
	});
</script>

<section
	class="flex w-full items-center gap-6 rounded-lg border border-neutral-800/70 bg-neutral-900/55 p-6 backdrop-blur-sm"
>
	<div class="shrink-0">
		<div
			class="flex h-16 w-16 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-emerald-600 shadow-md"
		>
			<svg class="h-8 w-8 text-neutral-50" fill="currentColor" viewBox="0 0 24 24">
				<path
					d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9 17H7v-2h2v2zm0-4H7v-2h2v2zm0-4H7V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"
				/>
			</svg>
		</div>
	</div>
	<div class="flex-1">
		<h2 class="mb-2 text-2xl font-bold text-neutral-50">{keyTitle}</h2>
		<p class="text-neutral-200/75">{keyDescription}</p>
	</div>
</section>

<div class="w-full overflow-x-auto rounded-lg p-4">
	<svg viewBox="0 0 {svgWidth} {svgHeight}" class="h-auto w-full">
		{#each keys as key}
			{@const isCapsLock = key.label === 'Caps'}
			{@const hasKeybinding = key.title && key.description}
			{@const isHovered = hoveredKey === key}

			<g
				style:cursor={isCapsLock ? 'default' : 'pointer'}
				onmouseenter={() => handleMouseEnter(key)}
				onmouseleave={handleMouseLeave}
			>
				<rect
					x={key.x}
					y={key.y}
					width={key.width}
					height={keyHeight}
					rx={6}
					class={isCapsLock
						? 'fill-emerald-500/80 stroke-emerald-400 stroke-2 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)] filter'
						: isHovered
							? 'fill-blue-600/80 stroke-blue-400 stroke-2 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] filter'
							: hasKeybinding
								? 'fill-blue-400/40 stroke-blue-300/50 stroke-1 drop-shadow-sm backdrop-blur-sm'
								: 'fill-neutral-50/20 stroke-neutral-50/30 stroke-1 drop-shadow-sm backdrop-blur-sm'}
				/>
				<text
					x={key.x + key.width / 2}
					y={key.y + keyHeight / 2}
					text-anchor="middle"
					dominant-baseline="central"
					class={isCapsLock
						? 'fill-neutral-50 text-sm font-medium drop-shadow-sm select-none'
						: 'fill-neutral-50 text-sm font-medium select-none'}
				>
					{key.label}
				</text>
			</g>
		{/each}
	</svg>
</div>
