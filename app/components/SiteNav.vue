<template>
	<!-- Sticky over the full width (the cream hides what scrolls under it),
	     the content in the wrap. z-10: the hero phone and panels are
	     positioned and would paint over it. Its height (~88 px) is in
	     html's scroll-pt (main.css), so anchors land below it -->
	<header class="sticky top-0 z-10 bg-cream">
		<div class="wrap flex items-center justify-between gap-6 py-5">
			<a
				href="/"
				class="font-display text-title font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
				>rundume</a
			>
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
			<UiButton :href="appLinks.home" variant="primary">App laden</UiButton>
		</div>
	</header>
</template>
