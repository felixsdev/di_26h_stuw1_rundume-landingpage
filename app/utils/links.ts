// Where the landing page sends people: the app (separate repo) and the
// sections of this page (ids on the sections in app/components/Home/)
export const APP_URL = "https://app.rundume.ch";

export const appLinks = {
	home: APP_URL,
	register: `${APP_URL}/register`,
	createActivity: `${APP_URL}/activities/new`,
	safety: `${APP_URL}/safety`,
};

export const sectionLinks = [
	{ label: "So geht's", href: "#so-gehts" },
	{ label: "Entdecken", href: "#entdecken" },
	{ label: "Aktivität erstellen", href: "#erstellen" },
	{ label: "Sicherheit", href: "#sicherheit" },
	{ label: "FAQ", href: "#faq" },
];
