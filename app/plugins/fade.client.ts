// Landing page: everything marked data-fade fades in and rises a little as it
// scrolls into view (GSAP ScrollTrigger). Things entering together come one
// after the other. Hidden before by main.css, only with JS and without
// reduced motion: with reduced motion nothing hides and nothing moves
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default defineNuxtPlugin((nuxtApp) => {
	gsap.registerPlugin(ScrollTrigger);

	nuxtApp.hook("app:mounted", () => {
		gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
			const elements = gsap.utils.toArray<HTMLElement>("[data-fade]");
			// Opened further down (an anchor link, a reload): what is already
			// above the screen just shows
			const passed = elements.filter(
				(element) => element.getBoundingClientRect().bottom < 0,
			);
			gsap.set(passed, { opacity: 1 });

			ScrollTrigger.batch(
				elements.filter((element) => !passed.includes(element)),
				{
					start: "top 90%",
					once: true,
					onEnter: (batch) =>
						gsap.fromTo(
							batch,
							{ opacity: 0, y: 24 },
							{
								opacity: 1,
								y: 0,
								duration: 0.8,
								ease: "power2.out",
								stagger: 0.12,
								clearProps: "transform",
							},
						),
				},
			);
		});
	});
});
