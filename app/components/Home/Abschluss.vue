<template>
	<!-- Cream section between the paper FAQ and footer -->
	<section>
		<div class="wrap py-16">
			<div
				class="flex min-h-120 flex-col items-start gap-6 rounded-panel bg-ink px-7 py-20 sm:px-18"
			>
				<!-- type-hero's sizes, in cream (type-hero itself is ink) -->
				<h2
					class="font-display text-title font-bold tracking-tight text-cream sm:text-headline lg:text-hero"
				>
					Bock auf was?<br />Komm mit.
				</h2>
				<p class="max-w-130 text-intro text-sand">
					Lade Rundume und finde deine nächste Aktivität in Luzern oder starte
					deine eigene.
				</p>
				<UiButton :href="appLinks.register">Jetzt mitmachen</UiButton>
			</div>
		</div>
	</section>
</template>
