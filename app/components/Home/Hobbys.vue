<script setup lang="ts">
// Cycles through the cards, so they look hand-placed (as in the app)
const tilts = ["-rotate-1", "rotate-[0.5deg]", "rotate-1", "-rotate-[0.5deg]"];
</script>

<template>
	<!-- The app's ten categories as cards, like its CategoryCard on the
	     categories page (icon on its blob, name below, tilted and staggered).
	     Not links. The band scrolls sideways. Paper section, cream cards -->
	<section id="so-gehts" class="bg-paper py-18 md:py-24 xl:py-30">
		<h2 class="wrap mb-10 type-headline">Was machst du gern?</h2>

		<!-- Starts at the content column, runs to the screen edge -->
		<ul
			class="flex snap-x snap-mandatory scroll-px-(--band-inset) scrollbar-none gap-4 overflow-x-auto px-(--band-inset) pt-2 pb-10 [--band-inset:max(var(--gutter),(100%-75rem)/2)]"
			aria-label="Kategorien"
		>
			<li
				v-for="(category, index) in categories"
				:key="category.slug"
				class="w-44 shrink-0 snap-start even:translate-y-8"
			>
				<div
					class="space-y-2 rounded-card bg-cream p-4"
					:class="tilts[index % tilts.length]"
				>
					<!-- The category drawing is a static file, shown as an ink mask
					     (too big for the icon bundle, nuxt.config) -->
					<span class="relative block aspect-square" aria-hidden="true">
						<Icon
							:name="`dot:${category.shape}`"
							class="absolute inset-0 size-full"
							:class="category.color"
						/>
						<span
							class="absolute inset-[8%] bg-ink mask-contain mask-center mask-no-repeat"
							:style="{
								maskImage: `url(/icons/categories/${category.slug}.svg)`,
							}"
						/>
					</span>
					<h3 class="type-section wrap-break-word">{{ category.name }}</h3>
				</div>
			</li>
		</ul>
	</section>
</template>
