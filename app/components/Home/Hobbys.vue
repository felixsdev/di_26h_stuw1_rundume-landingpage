<script setup lang="ts">
// Cycles through the cards, so they look hand-placed (as in the app)
const tilts = ["-rotate-1", "rotate-[0.5deg]", "rotate-1", "-rotate-[0.5deg]"];
</script>

<template>
	<!-- The app's ten categories as cards, like its CategoryCard on the
	     categories page (icon on its blob, name below, tilted and staggered).
	     Not links. Right under the hero, on its cream, paper cards. The
	     band runs sideways on its own (animate-marquee): the list is there
	     twice, the second copy hidden from screen readers. Paused on hover;
	     with reduced motion it stands still and scrolls by hand instead -->
	<section id="so-gehts" class="overflow-hidden bg-cream pb-18 md:pb-24">
		<div
			data-fade
			class="motion-reduce:scrollbar-none motion-reduce:overflow-x-auto"
		>
			<div
				class="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none"
			>
				<ul
					v-for="copy in 2"
					:key="copy"
					class="flex pt-2 pb-8"
					:aria-label="copy === 1 ? 'Kategorien' : undefined"
					:aria-hidden="copy === 2 ? 'true' : undefined"
					:class="copy === 2 && 'motion-reduce:hidden'"
				>
					<!-- Spacing as padding, not gap: every card brings its own, so
					     the two copies line up and the loop has no jump -->
					<li
						v-for="(category, index) in categories"
						:key="category.slug"
						class="w-48 shrink-0 pl-4 even:translate-y-8"
					>
						<div
							class="space-y-2 rounded-card bg-paper p-4"
							:class="tilts[index % tilts.length]"
						>
							<!-- The category drawing is a static file, shown as an ink
							     mask (too big for the icon bundle, nuxt.config) -->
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
							<p class="type-section wrap-break-word">{{ category.name }}</p>
						</div>
					</li>
				</ul>
			</div>
		</div>
	</section>
</template>
