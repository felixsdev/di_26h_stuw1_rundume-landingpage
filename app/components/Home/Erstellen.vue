<script setup lang="ts">
// Blob colors: full class names, so Tailwind finds them
const points = [
	{
		text: "Titelbild, Ort und Zeit: in einer Minute ist deine Aktivität online.",
		blob: "dot:vanilla-1",
		color: "text-vanilla",
	},
	{
		text: "Stimmung antippen: gemütlich, aktiv oder Vollgas, damit die Richtigen kommen.",
		blob: "dot:pink-2",
		color: "text-pink",
	},
	{
		text: "Du bestimmst, wer sie sieht: alle, deine Freunde oder ausgewählte Gruppen.",
		blob: "dot:sage",
		color: "text-sage",
	},
	{
		text: "Per Link teilen, auch in deiner Instagram-Story.",
		blob: "dot:lavender",
		color: "text-lavender",
	},
];
</script>

<template>
	<section id="erstellen">
		<div
			class="wrap flex flex-col-reverse items-start gap-14 py-18 md:py-24 xl:flex-row xl:items-center xl:gap-20 xl:py-30"
		>
			<!-- 560 × 640, phone and mood cards placed as in the design, scaled
			     down to the content width on phones -->
			<div
				data-fade
				class="relative h-160 w-140 shrink-0 self-center overflow-hidden rounded-panel bg-peach max-sm:[zoom:0.47] min-[375px]:max-sm:[zoom:0.55] min-[414px]:max-sm:[zoom:0.6]"
				aria-hidden="true"
			>
				<UiPhone
					class="absolute top-15 left-[135px]"
					src="/images/erstellen/screen-erstellen.png"
					alt=""
					:width="310"
					:height="650"
					:radius="48"
					:bezel="10"
				/>
				<HomeMoodCard
					class="absolute top-[110px] left-7"
					label="Vollgas"
					icon="mood:energy-3"
					blob="dot:vanilla-1"
					color="text-vanilla"
					:level="3"
					:icon-width="38"
				/>
				<HomeMoodCard
					class="absolute top-[250px] left-105"
					label="kleine Runde"
					icon="mood:social-2"
					blob="dot:pink-2"
					color="text-pink"
					:level="2"
					:icon-width="32"
				/>
				<HomeMoodCard
					class="absolute top-105 left-10"
					label="vertraut"
					icon="mood:adventure-1"
					blob="dot:sage"
					color="text-sage"
					:level="1"
					:icon-width="28"
				/>
			</div>

			<div data-fade class="flex max-w-140 flex-col items-start gap-7">
				<h2 class="type-headline">
					Du hast nichts Passendes gefunden? Starte es einfach selbst.
				</h2>
				<ul class="space-y-4">
					<li
						v-for="point in points"
						:key="point.text"
						class="flex items-start gap-4 text-lead font-medium"
					>
						<Icon
							:name="point.blob"
							class="mt-0.5 size-6 shrink-0"
							:class="point.color"
							aria-hidden="true"
						/>
						{{ point.text }}
					</li>
				</ul>
				<UiButton :href="appLinks.createActivity" variant="primary"
					>Aktivität erstellen</UiButton
				>
			</div>
		</div>
	</section>
</template>
