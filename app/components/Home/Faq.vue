<script setup lang="ts">
const questions = [
	{
		question: "Ist Rundume nur für Studis?",
		answer:
			"Nein. Rundume ist für alle jungen, aktiven Leute in Luzern, die über gemeinsame Hobbys neue Leute kennenlernen wollen.",
	},
	{
		question: "Muss ich mich verifizieren?",
		answer:
			"Nur deine E-Mail bestätigst du. Die Verifizierung mit Ausweis und Selfie kannst du überspringen und später in den Einstellungen nachholen.",
	},
	{
		question: "Kann ich selbst eine Aktivität erstellen?",
		answer:
			"Ja. Titel, Ort und Zeit eingeben, Stimmung antippen und festlegen, wer sie sieht. Fertig.",
	},
	{
		question: "Wo gibt es Rundume?",
		answer: "Wir starten in Luzern und Umgebung.",
	},
	{
		question: "Wer sieht, wo wir uns treffen?",
		answer:
			"Bei einer Aktivität siehst du vorher den Treffpunkt. Wenn du einen Link teilst, zeigt die Vorschau nur die Stadt, nie die genaue Adresse.",
	},
];
</script>

<template>
	<section id="faq">
		<div
			class="wrap flex flex-wrap items-start gap-x-20 gap-y-12 py-18 md:py-24 xl:py-30"
		>
			<div data-fade class="flex w-95 max-w-full flex-col gap-4">
				<h2 class="type-headline">Gut zu wissen.</h2>
				<p class="max-w-90 text-lead text-muted">
					Noch etwas unklar? Schreib uns, wir antworten persönlich.
				</p>
			</div>

			<!-- Figma component "FAQ-Eintrag" (Zu / Offen): paper cards on the
			     cream section. One open at a time (same name), the first one open;
			     the chevron turns -->
			<div class="flex flex-[1_1_30rem] flex-col gap-3">
				<details
					v-for="(item, index) in questions"
					:key="item.question"
					data-fade
					name="faq"
					class="group rounded-card bg-paper"
					:open="index === 0"
				>
					<summary
						class="flex min-h-11 press-card cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 type-section focus-visible:outline-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden"
					>
						{{ item.question }}
						<Icon
							name="nav:chevron-down"
							class="size-6 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
							aria-hidden="true"
						/>
					</summary>
					<p class="-mt-2 px-6 pb-5 text-base text-muted">{{ item.answer }}</p>
				</details>
			</div>
		</div>
	</section>
</template>
