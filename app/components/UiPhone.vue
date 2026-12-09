<script setup lang="ts">
// Ink phone frame with an app screenshot. Sizes in px as in the design; the
// screen is inset by the bezel and has the inner radius. The device's own
// round corners are the one exception to the hand-drawn radii: it's a
// picture of a real phone
const props = defineProps<{
	src: string;
	alt: string;
	width: number;
	height: number;
	radius: number;
	bezel: number;
}>();

const style = computed(() => ({
	width: `${props.width}px`,
	height: `${props.height}px`,
	padding: `${props.bezel}px`,
	borderRadius: `${props.radius}px`,
}));
</script>

<template>
	<div class="overflow-hidden bg-ink" :style="style">
		<img
			:src="src"
			:alt="alt"
			class="block h-auto w-full"
			:style="{ borderRadius: `${radius - bezel}px` }"
			loading="lazy"
		/>
	</div>
</template>
