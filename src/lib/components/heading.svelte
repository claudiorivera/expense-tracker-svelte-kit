<script lang="ts">
import type { Snippet } from "svelte";

const {
	title = "",
	inlineContent,
}: { title?: string; inlineContent?: Snippet } = $props();
</script>

<h2 class="text-xl font-normal pb-1">
	{title}:
	{@render inlineContent?.()}
</h2>
