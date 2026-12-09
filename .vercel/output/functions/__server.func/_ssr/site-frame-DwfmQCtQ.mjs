import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, X as require_react, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-frame-DwfmQCtQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Mark({ className = "size-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 56",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "1,1 13,1 27,30 15,30",
				fill: "#3ee0ff"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "47,1 35,1 21,30 33,30",
				fill: "#ff4d8d"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "18,27 30,27 30,40 36,40 24,55 12,40 18,40",
				fill: "#d6ff4a"
			})
		]
	});
}
var links = [
	{
		href: "/diensten",
		label: "Diensten"
	},
	{
		href: "/intake",
		label: "Intake"
	},
	{
		href: "/huisstijl",
		label: "Huisstijl"
	}
];
function SiteFrame({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-svh bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid h-1.5 grid-cols-3",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-pink" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-lime" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-cyan" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#inhoud",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-lime",
				children: "Naar inhoud"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "inline-flex min-h-11 items-center gap-2",
							onClick: () => setOpen(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg font-semibold tracking-wide",
								children: "YESTARIS"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-1 md:flex",
							children: [links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: link.href,
								className: `inline-flex min-h-11 items-center px-3 text-sm ${pathname.startsWith(link.href) ? "text-pink" : "text-ink/80"}`,
								children: link.label
							}, link.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/afspraak",
								className: "ml-2 inline-flex min-h-11 items-center bg-ink px-4 text-sm text-lime",
								children: "Afspraak"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center md:hidden",
							"aria-expanded": open,
							"aria-label": open ? "Menu sluiten" : "Menu openen",
							onClick: () => setOpen((value) => !value),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 22 })
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col border-t border-ink/10 px-5 py-3 md:hidden",
					children: [links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: link.href,
						onClick: () => setOpen(false),
						className: "inline-flex min-h-11 items-center text-base",
						children: link.label
					}, link.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/afspraak",
						onClick: () => setOpen(false),
						className: "mt-2 inline-flex min-h-11 items-center bg-ink px-4 text-lime",
						children: "Afspraak maken"
					})]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "inhoud",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mt-8 border-t border-ink/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3 md:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-semibold",
									children: "YESTARIS"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xs text-sm text-ink/70",
								children: "Notariskantoor voor een jongere generatie. Op kantoor, online, of bij jou."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-mark text-ink/50 uppercase",
										children: "Werken"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3",
										children: "Op kantoor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Online intake" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Passeren en bespreken op locatie" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-mark text-ink/50 uppercase",
										children: "Contact"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "mt-3 inline-flex min-h-11 items-center",
										href: "mailto:hallo@yestaris.nl",
										children: "hallo@yestaris.nl"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/afspraak",
										className: "inline-flex min-h-11 items-center",
										children: "Maak een afspraak"
									}) })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-6xl px-5 pb-8 text-xs text-ink/50 md:px-8",
						children: "Conceptkantoor · propositie oktober 2026 · geen juridisch advies via deze site"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid h-1.5 grid-cols-3",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-pink" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-lime" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-cyan" })
						]
					})
				]
			})
		]
	});
}
var fieldClass = "w-full min-h-11 border border-ink/15 bg-paper px-3 py-3 text-ink outline-none";
//#endregion
export { SiteFrame as n, fieldClass as r, Mark as t };
