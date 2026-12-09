import { i as __toESM } from "../_runtime.mjs";
import { i as services, n as modes, t as getService } from "./services-CrXK2KPV.mjs";
import { S as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$4 } from "./router-BhvuEICb.mjs";
import { n as SiteFrame, r as fieldClass } from "./site-frame-DwfmQCtQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/afspraak-CsoSW14o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEY = "yestaris.afspraken";
function loadBookings() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveBooking(input) {
	const next = {
		...input,
		id: crypto.randomUUID(),
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const all = [next, ...loadBookings()].slice(0, 8);
	localStorage.setItem(KEY, JSON.stringify(all));
	return next;
}
function removeBooking(id) {
	const all = loadBookings().filter((item) => item.id !== id);
	localStorage.setItem(KEY, JSON.stringify(all));
	return all;
}
var slots = [
	"Doordeweeks ochtend",
	"Doordeweeks middag",
	"Na 17 uur",
	"Zaterdag"
];
function Afspraak() {
	const search = Route$4.useSearch();
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [modus, setModus] = (0, import_react.useState)(search.modus ?? "online");
	const [dienst, setDienst] = (0, import_react.useState)(search.dienst ?? services[0].slug);
	const [when, setWhen] = (0, import_react.useState)(slots[0]);
	const [note, setNote] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)(false);
	const [bookings, setBookings] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setBookings(loadBookings());
	}, []);
	function submit(event) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const nextName = String(data.get("naam") ?? "").trim();
		const nextEmail = String(data.get("email") ?? "").trim();
		const nextNote = String(data.get("toelichting") ?? "").trim();
		const nextDienst = String(data.get("dienst") ?? dienst);
		const nextWhen = String(data.get("wanneer") ?? when);
		if (nextName.length < 2) {
			setError("Zet je naam erbij.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
			setError("Dat e-mailadres lijkt niet compleet.");
			return;
		}
		const saved = saveBooking({
			name: nextName,
			email: nextEmail,
			modus,
			dienst: nextDienst,
			when: nextWhen,
			note: nextNote
		});
		setBookings((current) => [saved, ...current].slice(0, 8));
		setName(nextName);
		setEmail(nextEmail);
		setNote("");
		setError("");
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "md:col-span-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-mark text-ink/50 uppercase",
					children: "Afspraak"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-5xl leading-none font-semibold",
					children: "Waar spreken we af?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-ink/75",
					children: "Kies kantoor, een videogesprek, of een plek bij jou. We bevestigen per mail. Dit concept bewaart de aanvraag op dit apparaat."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 space-y-4",
					children: modes.map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-ink/10 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl font-semibold",
							children: mode.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-ink/70",
							children: mode.text
						})]
					}, mode.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			noValidate: true,
			className: "border border-ink/10 p-5 md:col-span-7 md:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-ink/60",
								children: "Naam"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "naam",
								name: "naam",
								value: name,
								onChange: (event) => setName(event.target.value),
								autoComplete: "name",
								className: fieldClass
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-ink/60",
								children: "E-mail"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "email",
								name: "email",
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								autoComplete: "email",
								className: fieldClass
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-2 text-sm text-ink/60",
							children: "Waar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2 sm:grid-cols-3",
							children: modes.map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setModus(mode.id),
								className: `min-h-11 border px-3 text-sm ${modus === mode.id ? "border-ink bg-lime" : "border-ink/15"}`,
								children: mode.title
							}, mode.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-ink/60",
								children: "Dienst"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "dienst",
								value: dienst,
								onChange: (event) => setDienst(event.target.value),
								className: fieldClass,
								children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: service.slug,
									children: service.name
								}, service.slug))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-ink/60",
								children: "Wanneer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "wanneer",
								value: when,
								onChange: (event) => setWhen(event.target.value),
								className: fieldClass,
								children: slots.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: slot }, slot))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-ink/60",
								children: "Korte toelichting"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "toelichting",
								value: note,
								onChange: (event) => setNote(event.target.value),
								rows: 4,
								className: fieldClass
							})]
						})
					]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm",
					children: error
				}) : null,
				sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm",
					children: [
						"Genoteerd. We mailen ",
						email || "je",
						" om het vast te zetten."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "mt-6 inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime",
					children: "Verstuur"
				}),
				bookings.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 divide-y divide-ink/10 border-y border-ink/10",
					children: bookings.map((booking) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-4 py-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: booking.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-ink/60",
							children: [
								modes.find((mode) => mode.id === booking.modus)?.title,
								" · ",
								getService(booking.dienst)?.name,
								" · ",
								booking.when
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 text-ink/60 underline decoration-pink underline-offset-4",
							onClick: () => setBookings(removeBooking(booking.id)),
							children: "Wis"
						})]
					}, booking.id))
				}) : null
			]
		})]
	}) });
}
//#endregion
export { Afspraak as component };
