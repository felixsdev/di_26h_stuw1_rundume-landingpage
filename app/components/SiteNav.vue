<script setup lang="ts">
// Shadow under the header only once the page is scrolled, like the app's
// (NavHeader). false while prerendering, so the first paint has none
const scrolled = ref(false);
const onScroll = () => {
	scrolled.value = window.scrollY > 0;
};
onMounted(() => {
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
	<!-- Sticky over the full width (the cream hides what scrolls under it),
	     the content in the wrap. z-10: the hero phone and panels are
	     positioned and would paint over it. Its height (~88 px) is in
	     html's scroll-pt (main.css), so anchors land below it. The small
	     shadow (shadow-header) fades in on scroll -->
	<header
		class="sticky top-0 z-10 bg-cream transition-shadow duration-300 ease-out motion-reduce:transition-none"
		:class="scrolled && 'shadow-header'"
	>
		<div class="wrap flex items-center justify-between gap-6 py-5">
			<!-- The app's logo (its AppLogo): Chummli as he is, the app's
			     public/chummli/koerper.webp recoloured to the pink of the dots
			     (--color-pink, also in the hero), and the name, sized in em by the type -->
			<a
				href="/"
				class="inline-flex items-center gap-[0.3em] font-display text-title font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
			>
				<img
					src="/chummli/koerper.webp"
					alt=""
					width="452"
					height="410"
					class="h-[1.15em] w-auto shrink-0"
				/>
				rundume
			</a>
			<!-- No room for the links below lg: wordmark and button only -->
			<nav aria-label="Seite" class="hidden lg:block">
				<ul class="flex gap-8 text-base font-medium text-muted">
					<li v-for="link in sectionLinks" :key="link.href">
						<a
							:href="link.href"
							class="flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-ink"
							>{{ link.label }}</a
						>
					</li>
				</ul>
			</nav>
			<UiButton :href="appLinks.home" variant="primary">Webapp öffnen</UiButton>
		</div>
	</header>
</template>
