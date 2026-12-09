<script setup lang="ts">
// Button-styled link, the app's UiButton (di_26h_stuw1_rundume): a pill, at
// least 48 px high. primary (ink): the main action of a section. secondary
// (paper): everything else. Always a link here (the app or a section of this
// page)
withDefaults(
	defineProps<{ href: string; variant?: "primary" | "secondary" }>(),
	{ variant: "secondary" },
);
</script>

<template>
	<a
		:href="href"
		class="inline-flex min-h-12 hover-grow items-center justify-center gap-2 rounded-pill px-6 text-center text-base leading-tight font-bold text-balance focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
		:class="variant === 'primary' ? 'bg-ink text-cream' : 'bg-paper text-ink'"
	>
		<slot />
	</a>
</template>
