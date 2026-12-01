<script lang="ts">
import "../app.css";

const { children } = $props();
</script>

<main class="cursor-default antialiased container py-10 px-4 mx-auto max-w-lg">
	{@render children()}
</main>
