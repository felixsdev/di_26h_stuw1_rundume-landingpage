<script setup lang="ts">
const hints = [
	{ label: "Verifizierte Profile", blob: "dot:sage", color: "text-sage" },
	{ label: "unkompliziert", blob: "dot:vanilla-1", color: "text-vanilla" },
	{
		label: "Aktivitäten in deiner Nähe",
		blob: "dot:pink-2",
		color: "text-pink",
	},
];
</script>

<template>
	<section
		class="wrap flex flex-col items-center justify-between gap-6 pt-10 pb-24 xl:flex-row xl:items-start"
	>
		<div class="flex max-w-150 flex-col items-start gap-7 self-start">
			<h1 class="type-hero">Neue Leute<br />treffen –<br />beim Machen.</h1>
			<p class="max-w-135 text-intro text-muted">
				Egal ob ruhig, temperamentvoll oder herausfordernd. Tritt Aktivitäten
				bei oder erstelle deine eigenen.
			</p>
			<div class="flex flex-wrap gap-3">
				<UiButton :href="appLinks.register" variant="primary"
					>Jetzt mitmachen</UiButton
				>
				<UiButton href="#so-gehts">So geht's</UiButton>
			</div>
			<ul
				class="flex flex-wrap gap-x-6 gap-y-3 text-base font-medium text-muted"
			>
				<li
					v-for="hint in hints"
					:key="hint.label"
					class="flex items-center gap-2"
				>
					<Icon
						:name="hint.blob"
						class="size-4"
						:class="hint.color"
						aria-hidden="true"
					/>
					{{ hint.label }}
				</li>
			</ul>
		</div>

		<!-- Chummli doing a handstand next to the phone: a 500 × 514 box, the
		     parts placed and turned as in the design, scaled down below xl -->
		<div
			class="relative h-[514px] w-[500px] shrink-0 [zoom:0.62] sm:[zoom:0.85] xl:mt-8 xl:[zoom:1]"
		>
			<!-- The drawing is stored upside down -->
			<img
				src="/chummli/handstand.webp"
				alt=""
				class="absolute top-[7px] left-0 h-[423px] w-[227px] max-w-none -rotate-[179.84deg]"
				width="227"
				height="423"
			/>
			<img
				src="/chummli/koerper.png"
				alt=""
				class="absolute top-[154px] left-[13px] h-[172px] w-[190px] max-w-none rotate-[176.94deg]"
				width="190"
				height="172"
			/>
			<UiPhone
				class="absolute top-4 left-[230px] rotate-[9.79deg]"
				src="/images/hero/screen-event.png"
				alt="Rundume-App: Aktivität «Wanderung zum Bergsee» mit Ort, Zeit und «Ich bin dabei»"
				:width="229.5"
				:height="482"
				:radius="35"
				:bezel="7"
			/>
		</div>
	</section>
</template>
