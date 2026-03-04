<script lang="ts">
	interface Props {
		onSubmit: (url: string) => void;
		loading?: boolean;
		error?: string | null;
	}

	let { onSubmit, loading = false, error = null }: Props = $props();

	let url = $state('');

	function handleSubmit(e: Event) {
		e.preventDefault();
		const trimmed = url.trim();
		if (trimmed && !loading) {
			onSubmit(trimmed);
		}
	}

	function tryDemo() {
		url = 'https://github.com/dexterMichaels/secondOrder';
		onSubmit(url);
	}
</script>

<div class="w-full max-w-2xl mx-auto">
	<form onsubmit={handleSubmit} class="relative">
		<div class="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 p-6">
			<h1 class="text-2xl font-bold text-white mb-1">secondOrder</h1>
			<p class="text-sm text-white/50 mb-4">Paste a public GitHub repo URL to visualize its link graph</p>

			<div class="flex gap-2">
				<input
					type="text"
					bind:value={url}
					placeholder="https://github.com/owner/repo"
					disabled={loading}
					class="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30
						   focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20
						   transition-all duration-200 disabled:opacity-50"
				/>
				<button
					type="submit"
					disabled={loading || !url.trim()}
					class="bg-purple-600 hover:bg-purple-500 disabled:bg-purple-600/30 disabled:cursor-not-allowed
						   text-white font-medium px-6 py-3 rounded-xl transition-all duration-200
						   shadow-lg shadow-purple-600/20 hover:shadow-purple-500/30"
				>
					{#if loading}
						<span class="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
					{:else}
						Visualize
					{/if}
				</button>
			</div>

			{#if error}
				<p class="text-red-400 text-sm mt-3">{error}</p>
			{/if}

			<button
				type="button"
				onclick={tryDemo}
				disabled={loading}
				class="mt-3 text-sm text-purple-400 hover:text-purple-300 transition-colors disabled:opacity-50"
			>
				Try it with this repo &rarr;
			</button>
		</div>
	</form>
</div>
