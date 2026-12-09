<script setup lang="ts">
// Items without href have no page yet (Kontakt, Instagram, Impressum,
// Datenschutz are plain text in the design too)
const columns: { title: string; items: { label: string; href?: string }[] }[] =
	[
		{
			title: "App",
			items: [
				{ label: "So geht's", href: "#so-gehts" },
				{ label: "Entdecken", href: "#entdecken" },
				{ label: "Aktivität erstellen", href: "#erstellen" },
			],
		},
		{
			title: "Sicherheit",
			items: [
				{ label: "Verifizierung", href: "#sicherheit" },
				{ label: "Tipps für sichere Treffen", href: appLinks.safety },
				{ label: "Melden", href: "#sicherheit" },
			],
		},
		{
			title: "Rundume",
			items: [
				{ label: "Kontakt" },
				{ label: "Instagram" },
				{ label: "Impressum" },
				{ label: "Datenschutz" },
			],
		},
	];
</script>

<template>
	<!-- Ink, right after the cream FAQ, text in cream and sand. No divider
	     line -->
	<footer class="bg-ink">
		<div class="wrap space-y-12 pt-14 pb-12">
			<div class="flex flex-wrap justify-between gap-12">
				<div class="space-y-3">
					<!-- type-title's sizes, in cream (type-title itself is ink) -->
					<p class="font-display text-title font-bold text-cream">Rundume</p>
					<p class="text-lead text-sand">Neue Leute treffen, beim Machen.</p>
				</div>
				<div class="flex flex-wrap gap-x-18 gap-y-10">
					<div v-for="column in columns" :key="column.title" class="space-y-1">
						<h2 class="font-display text-section font-bold text-cream">
							{{ column.title }}
						</h2>
						<ul class="text-base text-sand">
							<li
								v-for="item in column.items"
								:key="item.label"
								class="flex min-h-11 items-center"
							>
								<a
									v-if="item.href"
									:href="item.href"
									class="flex min-h-11 items-center underline-offset-4 hover:text-cream hover:underline focus-visible:outline-2 focus-visible:outline-cream"
									>{{ item.label }}</a
								>
								<template v-else>{{ item.label }}</template>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div class="flex flex-wrap justify-between gap-3 text-sm text-sand">
				<p>© 2026 Rundume · Luzern</p>
				<p class="font-medium">Gemacht in Luzern</p>
			</div>
		</div>
	</footer>
</template>
