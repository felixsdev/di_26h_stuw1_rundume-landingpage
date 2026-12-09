<script setup lang="ts">
// A mood as set when creating an activity: icon on a pastel blob, the level
// as three dots (filled up to level), the label. Icons and blobs are the
// app's. Floats over the phone, so it has the float shadow.
// color: the blob's text-* class (full name, so Tailwind finds it)
defineProps<{
	label: string;
	icon: string;
	blob: string;
	color: string;
	level: 1 | 2 | 3;
	iconWidth: number;
}>();
</script>

<template>
	<figure
		class="m-0 flex w-31 flex-col items-center gap-2 rounded-card bg-paper px-2 py-3 shadow-float"
	>
		<span class="relative grid size-19 place-items-center" aria-hidden="true">
			<Icon :name="blob" class="absolute inset-0 size-full" :class="color" />
			<Icon
				:name="icon"
				class="relative text-ink"
				:style="{ width: `${iconWidth}px`, height: `${iconWidth}px` }"
			/>
		</span>
		<span class="flex gap-1" role="img" :aria-label="`Stufe ${level} von 3`">
			<span
				v-for="step in 3"
				:key="step"
				class="size-2 rounded-pill"
				:class="step <= level ? 'bg-ink' : 'bg-line'"
			/>
		</span>
		<figcaption class="text-sm text-muted">{{ label }}</figcaption>
	</figure>
</template>
