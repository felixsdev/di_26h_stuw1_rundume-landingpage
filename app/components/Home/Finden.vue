<script setup lang="ts">
// Panel colors and chip blobs: full class names, so Tailwind finds them
const panels = [
	{
		title: "Worauf hast du Lust?",
		text: "Schieb die Regler für Energie, Sozial und Abenteuer. Die Karte zeigt dir, was dazu passt.",
		background: "bg-peach",
		chips: [
			{ label: "Energie", blob: "dot:vanilla-1", color: "text-vanilla" },
			{ label: "Sozial", blob: "dot:pink-2", color: "text-pink" },
			{ label: "Abenteuer", blob: "dot:sage", color: "text-sage" },
		],
		screen: "/images/finden/screen-stimmung.png",
		alt: "Rundume-App: Karte von Luzern mit Aktivitäten in der Nähe",
	},
	{
		title: "Stöbern nach Thema.",
		text: "Zehn Kategorien von Sport & Fitness bis Kultur, mit allen Aktivitäten, die gerade anstehen.",
		background: "bg-lavender",
		chips: [
			{ label: "Sport", blob: "dot:mint", color: "text-mint" },
			{ label: "Kreativ", blob: "dot:pink-1", color: "text-lilac" },
			{ label: "Nachtleben", blob: "dot:sky-blue", color: "text-lavender" },
		],
		screen: "/images/finden/screen-kategorie.png",
		alt: "Rundume-App: Kategorie Sport & Fitness mit den Aktivitäten von heute",
	},
];
</script>

<template>
	<section id="entdecken" class="bg-paper">
		<div class="wrap py-18 md:py-24 xl:py-30">
			<div
				data-fade
				class="mx-auto flex max-w-190 flex-col items-center gap-4 text-center"
			>
				<h2 class="type-headline">Zwei Wege zum Finden.</h2>
				<p class="max-w-160 text-intro text-muted">
					Such nach dem, worauf du gerade Lust hast oder nach dem, was du schon
					liebst.
				</p>
			</div>

			<div
				class="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(100%,26rem),1fr))] gap-6"
			>
				<!-- The phone sticks out at the bottom and is cut off. Smaller on
				     phones, so its sides fit in the panel -->
				<article
					v-for="panel in panels"
					:key="panel.title"
					data-fade
					class="flex h-180 flex-col overflow-hidden rounded-panel"
					:class="panel.background"
				>
					<div
						class="flex flex-col items-start gap-3 px-6 pt-12 *:max-w-118 sm:px-12"
					>
						<h3 class="type-title">{{ panel.title }}</h3>
						<p class="text-lead text-muted">{{ panel.text }}</p>
						<ul class="flex flex-wrap gap-2">
							<li v-for="chip in panel.chips" :key="chip.label" class="chip">
								<Icon
									:name="chip.blob"
									class="size-4"
									:class="chip.color"
									aria-hidden="true"
								/>
								{{ chip.label }}
							</li>
						</ul>
					</div>
					<UiPhone
						class="mx-auto mt-10 shrink-0 max-sm:[zoom:0.8]"
						:src="panel.screen"
						:alt="panel.alt"
						:width="320"
						:height="672"
						:radius="49"
						:bezel="10"
					/>
				</article>
			</div>
		</div>
	</section>
</template>
