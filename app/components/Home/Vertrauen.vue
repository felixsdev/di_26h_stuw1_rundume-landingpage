<script setup lang="ts">
// Blob shapes and colors: full class names, so Tailwind finds them
const cards = [
	{
		title: "Verifizierte Profile",
		text: "Ausweis und Selfie werden abgeglichen. Danach gibt's das Abzeichen und die Fotos werden gelöscht.",
		icon: "nav:shield",
		blob: "dot:sage",
		color: "text-sage",
	},
	{
		title: "Nur das Nötigste sichtbar",
		text: "Andere sehen deinen Vornamen und dein Alter, nicht dein Geburtsdatum.",
		icon: "nav:lock",
		blob: "dot:vanilla-3",
		color: "text-vanilla",
	},
	{
		title: "Einschränken, blockieren, melden",
		text: "Wenn sich etwas falsch anfühlt, bist du mit zwei Taps auf der sicheren Seite.",
		icon: "nav:user-blocked",
		blob: "dot:pink-1",
		color: "text-pink",
	},
	{
		title: "Tipps für sichere Treffen",
		text: "Kurze Tipps fürs erste Treffen und ein Support, der dir weiterhilft.",
		icon: "nav:lifebuoy",
		blob: "dot:lavender",
		color: "text-lavender",
		href: appLinks.safety,
	},
];
</script>

<template>
	<section id="sicherheit" class="bg-paper">
		<div class="wrap py-18 md:py-24 xl:py-30">
			<div
				data-fade
				class="mx-auto flex max-w-190 flex-col items-center gap-4 text-center"
			>
				<h2 class="type-headline">Damit du dich wohl fühlst.</h2>
				<p class="max-w-160 text-intro text-muted">
					Echte Menschen statt Fake-Profile. Und bewusst ohne Zahlen, Likes und
					Ranglisten.
				</p>
			</div>

			<ul
				class="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-6"
			>
				<li v-for="card in cards" :key="card.title" data-fade>
					<component
						:is="card.href ? 'a' : 'div'"
						:href="card.href"
						class="flex h-full flex-col gap-4 rounded-card bg-cream p-6"
						:class="
							card.href &&
							'hover-grow-card focus-visible:outline-2 focus-visible:outline-ink'
						"
					>
						<BlobIcon
							:icon="card.icon"
							:blob="card.blob"
							:color="card.color"
							class="size-16"
						/>
						<h3 class="type-section">{{ card.title }}</h3>
						<p class="text-base text-muted">{{ card.text }}</p>
					</component>
				</li>
			</ul>

			<p data-fade class="mt-14 text-center">
				<a
					:href="appLinks.safety"
					class="inline-flex min-h-11 items-center gap-2 text-lead font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ink"
					>Mehr Tipps für sichere Treffen
					<Icon name="nav:back" class="size-5 rotate-180" aria-hidden="true"
				/></a>
			</p>
		</div>
	</section>
</template>
