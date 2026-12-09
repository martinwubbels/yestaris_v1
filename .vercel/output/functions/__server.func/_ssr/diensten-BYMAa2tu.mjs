import { i as services } from "./services-CrXK2KPV.mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteFrame } from "./site-frame-DwfmQCtQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diensten-BYMAa2tu.js
var import_jsx_runtime = require_jsx_runtime();
function Diensten() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-mark text-ink/50 uppercase",
				children: "Diensten"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 max-w-3xl text-5xl leading-none font-semibold md:text-7xl",
				children: "Zes dingen. Helder uitgelegd."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-xl text-lg text-ink/75",
				children: "Geen menukaart van veertig aktes. Dit is waar jonge klanten ons voor bellen. Iedere dienst begint met een intake en eindigt met een afspraak."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 md:grid-cols-2",
				children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/diensten/$slug",
					params: { slug: service.slug },
					className: "border border-ink/10 p-6 hover:border-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl font-semibold",
							children: service.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-ink/75",
							children: service.line
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-pink",
							children: "Bekijk de stappen"
						})
					]
				}, service.slug))
			})
		]
	}) });
}
//#endregion
export { Diensten as component };
