
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/karabiner" | "/macos" | "/og" | "/sponsors" | "/sv" | "/sv/rules";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/karabiner": Record<string, never>;
			"/macos": Record<string, never>;
			"/og": Record<string, never>;
			"/sponsors": Record<string, never>;
			"/sv": Record<string, never>;
			"/sv/rules": Record<string, never>
		};
		Pathname(): "/" | "/karabiner" | "/macos" | "/og" | "/sponsors" | "/sv/rules";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}