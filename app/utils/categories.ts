// The app's ten categories (di_26h_stuw1_rundume): slug, German name
// (i18n/locales/de.json "categoryNames") and the blob behind the icon
// (app/utils/categoryBlob.ts). Full class names, so Tailwind finds them.
// Icons in public/icons/categories/<slug>.svg
export const categories = [
	{
		slug: "sports-and-fitness",
		name: "Sport & Fitness",
		shape: "mint",
		color: "text-mint",
	},
	{
		slug: "nightlife-and-parties",
		name: "Nachtleben & Partys",
		shape: "sky-blue",
		color: "text-lavender",
	},
	{ slug: "creative", name: "Kreativ", shape: "pink-1", color: "text-lilac" },
	{
		slug: "food-and-drink",
		name: "Essen & Trinken",
		shape: "coral",
		color: "text-coral",
	},
	{
		slug: "games-and-fun",
		name: "Spiel & Spass",
		shape: "pink-2",
		color: "text-pink",
	},
	{
		slug: "relaxation",
		name: "Entspannung",
		shape: "lavender",
		color: "text-sky-blue",
	},
	{ slug: "outdoor", name: "Draussen", shape: "vanilla-1", color: "text-sage" },
	{
		slug: "live-events",
		name: "Live-Events",
		shape: "peach-2",
		color: "text-vanilla",
	},
	{ slug: "culture", name: "Kultur", shape: "peach-3", color: "text-peach" },
	{
		slug: "classes-and-workshops",
		name: "Kurse & Workshops",
		shape: "vanilla-3",
		color: "text-coral",
	},
];
