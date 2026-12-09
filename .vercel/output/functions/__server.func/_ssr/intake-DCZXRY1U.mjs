import { i as __toESM } from "../_runtime.mjs";
import { i as services, t as getService } from "./services-CrXK2KPV.mjs";
import { S as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-BhvuEICb.mjs";
import { n as SiteFrame, r as fieldClass } from "./site-frame-DwfmQCtQ.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intake-DCZXRY1U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var draftIntake = createServerFn({ method: "POST" }).validator((input) => {
	const text = (input && typeof input === "object" && "description" in input ? String(input.description ?? "") : "").trim();
	if (text.length < 12) throw new Error("Schrijf een korte beschrijving, een zin of drie.");
	return { description: text.slice(0, 800) };
}).handler(createSsrRpc("4bb9bb503435355ea2e6a73e2f83dfbde0ebc29b822db7b3bf068bd547f942c5"));
function Intake() {
	const preset = Route$1.useSearch().dienst;
	const [description, setDescription] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [summary, setSummary] = (0, import_react.useState)("");
	const [slug, setSlug] = (0, import_react.useState)(preset ?? "");
	const [questions, setQuestions] = (0, import_react.useState)(preset ? getService(preset)?.questions ?? [] : []);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [files, setFiles] = (0, import_react.useState)([]);
	const [checked, setChecked] = (0, import_react.useState)({});
	const service = getService(slug);
	const docs = service?.docs ?? [];
	const feedback = (0, import_react.useMemo)(() => {
		return docs.map((doc) => {
			const pattern = new RegExp(doc.pattern, "i");
			const found = files.some((file) => pattern.test(file.name)) || checked[doc.id];
			return {
				...doc,
				found
			};
		});
	}, [
		docs,
		files,
		checked
	]);
	async function analyse(event) {
		event.preventDefault();
		const text = String(new FormData(event.currentTarget).get("situatie") ?? "").trim();
		setDescription(text);
		setBusy(true);
		setError("");
		try {
			const result = await draftIntake({ data: { description: text } });
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setSlug(result.draft.serviceSlug);
			setSummary(result.draft.summary);
			setQuestions(result.draft.questions);
			setAnswers({});
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "De intake lukte niet.");
		} finally {
			setBusy(false);
		}
	}
	function chooseService(next) {
		const picked = getService(next);
		setSlug(next);
		setSummary("");
		setQuestions(picked?.questions ?? []);
		setAnswers({});
		setChecked({});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-mark text-ink/50 uppercase",
				children: "Digitale intake · prototype"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 max-w-3xl text-5xl leading-none font-semibold md:text-6xl",
				children: "Vertel het in een paar zinnen."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-xl text-ink/75",
				children: "Beschrijf wat je wilt regelen. We zetten er de juiste vragen onder, of je kiest zelf een dienst. Dit is geen advies en geen dossier bij de notaris."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: analyse,
				className: "mt-10 max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm",
						htmlFor: "situatie",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-2 block text-ink/60",
							children: "Jouw situatie"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "situatie",
							name: "situatie",
							value: description,
							onChange: (event) => setDescription(event.target.value),
							rows: 5,
							maxLength: 800,
							placeholder: "We kopen ons eerste huis in Utrecht, de hypotheek is bijna rond.",
							className: fieldClass
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "mt-4 inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime disabled:opacity-50",
						children: busy ? "Bezig…" : "Maak de vragen"
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm",
						children: error
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				children: services.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => chooseService(item.slug),
					className: `min-h-11 border px-3 text-sm ${slug === item.slug ? "border-ink bg-cyan" : "border-ink/15"}`,
					children: item.name
				}, item.slug))
			}),
			summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 max-w-2xl border-l-4 border-lime pl-4 text-lg",
				children: summary
			}) : null,
			questions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "font-display text-2xl font-semibold",
						children: "Vragen"
					}), questions.map((question) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: question.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid gap-2",
						children: question.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAnswers((current) => ({
								...current,
								[question.id]: option
							})),
							className: `min-h-11 border px-3 text-left text-sm ${answers[question.id] === option ? "border-ink bg-lime" : "border-ink/15"}`,
							children: option
						}, option))
					})] }, question.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "Stukken"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-ink/70",
						children: "Sleep nog niets naar een kluis. We kijken alleen naar de bestandsnaam en wat je zelf aanvinkt."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						multiple: true,
						accept: ".pdf,.jpg,.jpeg,.png,.webp",
						className: "mt-4 block w-full text-sm",
						onChange: (event) => {
							const list = [...event.target.files ?? []].map((file) => ({
								name: file.name,
								size: file.size
							}));
							setFiles(list);
						}
					}),
					files.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 text-sm text-ink/70",
						children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: file.name }, file.name))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 divide-y divide-ink/10 border-y border-ink/10",
						children: feedback.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 py-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex min-h-11 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: checked[doc.id] ?? false,
									onChange: (event) => setChecked((current) => ({
										...current,
										[doc.id]: event.target.checked
									}))
								}), doc.label]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: doc.found ? "bg-lime px-2 py-1 text-ink" : "text-ink/50",
								children: doc.found ? "binnen" : "nog nodig"
							})]
						}, doc.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm",
						children: feedback.every((doc) => doc.found) ? "Dit is genoeg om een afspraak te maken." : "Wat nog ontbreekt, neem je mee of stuur je voor de afspraak."
					}),
					service ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/afspraak",
						search: {
							dienst: service.slug,
							modus: "online"
						},
						className: "mt-6 inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime",
						children: "Plan de afspraak"
					}) : null
				] })]
			}) : null
		]
	}) });
}
//#endregion
export { Intake as component };
