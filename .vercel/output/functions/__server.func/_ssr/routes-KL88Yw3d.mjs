import { i as services, n as modes } from "./services-CrXK2KPV.mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteFrame, t as Mark } from "./site-frame-DwfmQCtQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-KL88Yw3d.js
var import_jsx_runtime = require_jsx_runtime();
var modeTone = {
	kantoor: "bg-pink",
	online: "bg-cyan",
	locatie: "bg-lime"
};
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-mark text-ink/50 uppercase",
						children: "Notariskantoor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-5xl leading-none font-semibold md:text-7xl",
						children: "Op kantoor. Online. Bij jou."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xl text-lg text-ink/75",
						children: "Yestaris is de notaris voor een jongere generatie. Eerste huis, samenwonen, een BV, een testament. Heldere taal, en de afspraak waar het jou uitkomt."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/afspraak",
							className: "inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime",
							children: "Maak een afspraak"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/intake",
							className: "inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm",
							children: "Start de intake"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:col-span-5 md:justify-self-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-44 w-auto md:h-64" })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-3 md:px-8",
			children: modes.map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/afspraak",
				search: { modus: mode.id },
				className: `flex min-h-44 flex-col justify-between p-6 text-ink ${modeTone[mode.id]}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-semibold",
					children: mode.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-sm",
					children: mode.text
				})]
			}, mode.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-mark text-ink/50 uppercase",
					children: "Diensten"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 text-4xl font-semibold md:text-5xl",
					children: "Wat we voor je vastleggen."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/diensten",
					className: "hidden min-h-11 items-center text-sm underline decoration-pink underline-offset-4 md:inline-flex",
					children: "Alle diensten"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3",
				children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/diensten/$slug",
					params: { slug: service.slug },
					className: "bg-paper p-6 hover:bg-lime/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-2xl font-semibold",
						children: service.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-ink/70",
						children: service.line
					})]
				}, service.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-ink text-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4 md:px-8 md:py-20",
				children: [
					[
						"01",
						"Beschrijf",
						"Een paar zinnen over wat je wilt regelen."
					],
					[
						"02",
						"Vragen",
						"Alleen de vragen die bij die dienst horen."
					],
					[
						"03",
						"Afspraak",
						"Op kantoor, online, of waar jij bent."
					],
					[
						"04",
						"Passeren",
						"De akte, in taal die je herkent."
					]
				].map(([index, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-mark text-lime",
						children: index
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-2xl font-semibold text-paper",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-paper/70",
						children: text
					})
				] }, index))
			})
		})
	] });
}
//#endregion
export { Home as component };
