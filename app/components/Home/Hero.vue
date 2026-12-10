<template>
	<section>
		<div
			class="wrap flex flex-col items-center justify-between gap-6 pt-10 pb-12 md:pb-16 xl:flex-row xl:items-start"
		>
			<div
				class="flex max-w-150 flex-col items-start gap-7 self-start xl:self-center"
			>
				<h1 data-fade class="type-hero">Zämme isches<br />schöner.</h1>
				<p data-fade class="max-w-135 text-intro text-muted">
					Neue Leute treffen – beim Machen. Egal ob ruhig, temperamentvoll oder
					herausfordernd: Tritt Aktivitäten bei oder erstelle deine eigenen.
				</p>
				<UiButton data-fade :href="appLinks.register" variant="primary"
					>Jetzt mitmachen</UiButton
				>
			</div>

			<!-- Chummli doing a handstand next to the phone: a 500 × 514 box, the
		     parts placed and turned as in the design, scaled down below xl
		     (to the content width on phones) -->
			<div
				data-fade
				class="relative h-[514px] w-[500px] shrink-0 [zoom:0.52] min-[375px]:[zoom:0.62] sm:[zoom:0.85] xl:mt-8 xl:[zoom:1]"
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
					src="/chummli/koerper.webp"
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
		</div>
	</section>
</template>
