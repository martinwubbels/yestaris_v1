import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteFrame } from "./site-frame-DwfmQCtQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diensten_._slug-BZMKdRws.js
var import_jsx_runtime = require_jsx_runtime();
function Missing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-5xl font-semibold",
			children: "Die dienst staat er niet bij."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/diensten",
			className: "mt-6 inline-flex min-h-11 items-center underline decoration-pink underline-offset-4",
			children: "Alle diensten"
		})]
	}) });
}
//#endregion
export { Missing as notFoundComponent };
