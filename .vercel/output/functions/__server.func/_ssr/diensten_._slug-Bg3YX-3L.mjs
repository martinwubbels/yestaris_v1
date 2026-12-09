import { i as services } from "./services-CrXK2KPV.mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-BhvuEICb.mjs";
import { n as SiteFrame } from "./site-frame-DwfmQCtQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diensten_._slug-Bg3YX-3L.js
var import_jsx_runtime = require_jsx_runtime();
function DienstPage() {
	const { service } = Route.useLoaderData();
	const index = services.findIndex((item) => item.slug === service.slug);
	const next = services[(index + 1) % services.length];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-mark text-ink/50 uppercase",
						children: "Dienst"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-5xl leading-none font-semibold md:text-6xl",
						children: service.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg text-ink/75",
						children: service.line
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-ink/70",
						children: service.forWhom
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/intake",
							search: { dienst: service.slug },
							className: "inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime",
							children: "Start de intake"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/afspraak",
							search: { dienst: service.slug },
							className: "inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm",
							children: "Direct een afspraak"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "md:col-span-5",
				children: service.steps.map((step, stepIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-ink/10 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tracking-mark text-pink",
						children: ["0", stepIndex + 1]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xl font-semibold",
						children: step
					})]
				}, step))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm md:col-span-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/diensten/$slug",
					params: { slug: next.slug },
					className: "underline decoration-cyan underline-offset-4",
					children: ["Volgende: ", next.name]
				})
			})
		]
	}) });
}
//#endregion
export { DienstPage as component };
