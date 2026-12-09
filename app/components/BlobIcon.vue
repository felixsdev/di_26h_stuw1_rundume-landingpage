<script setup lang="ts">
// An ink icon on a pastel blob, like the app's settings rows. blob: a "dot:"
// shape, color: its text-* class (full name, so Tailwind finds it). Square;
// the size comes from the parent (class on the component)
defineProps<{ icon: string; blob: string; color: string }>();
</script>

<template>
	<span class="relative block aspect-square text-ink" aria-hidden="true">
		<Icon :name="blob" class="absolute inset-0 size-full" :class="color" />
		<Icon :name="icon" class="relative size-full p-[22%]" />
	</span>
</template>
