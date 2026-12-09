//#region node_modules/.nitro/vite/services/ssr/assets/services-CrXK2KPV.js
var modes = [
	{
		id: "kantoor",
		title: "Op kantoor",
		text: "Een tafel, de stukken, en tijd om ze in gewone taal door te nemen."
	},
	{
		id: "online",
		title: "Online",
		text: "Intake, vragen en dossier zonder dat je er een middag voor vrijneemt."
	},
	{
		id: "locatie",
		title: "Op locatie",
		text: "Bespreken of passeren bij jou, op het werk, of bij de sleuteloverdracht."
	}
];
var services = [
	{
		slug: "huis",
		name: "Huis kopen of verkopen",
		line: "Van koopcontract tot levering, zonder dat de akte een verrassing is.",
		forWhom: "Voor een eerste huis, een volgende stap, of een verkoop die gewoon rond moet.",
		steps: [
			"Koopcontract lezen",
			"Hypotheek en ontbindende voorwaarden",
			"Conceptakte",
			"Passeren"
		],
		questions: [
			{
				id: "rol",
				label: "Koop of verkoop je?",
				options: [
					"Ik koop",
					"Ik verkoop",
					"Allebei"
				]
			},
			{
				id: "bouw",
				label: "Wat voor huis?",
				options: [
					"Bestaande bouw",
					"Nieuwbouw",
					"Appartement"
				]
			},
			{
				id: "geld",
				label: "Hoe wordt het betaald?",
				options: [
					"Hypotheek",
					"Eigen geld",
					"Deels allebei",
					"Nog niet rond"
				]
			},
			{
				id: "wanneer",
				label: "Is er al een datum?",
				options: [
					"Ja, binnen een maand",
					"Ja, later",
					"Nog niet"
				]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs",
			pattern: "paspoort|identit|id-kaart|rijbewijs"
		}, {
			id: "koop",
			label: "Getekend koopcontract",
			pattern: "koop|contract"
		}]
	},
	{
		slug: "samenwonen",
		name: "Samenwonen",
		line: "Afspraken over geld, spullen en het huis, voordat het vanzelfsprekend voelt.",
		forWhom: "Voor stellen die gaan huren, kopen of gewoon iets willen vastleggen.",
		steps: [
			"Wat jullie willen",
			"Concept samenlevingsovereenkomst",
			"Bespreken",
			"Tekenen"
		],
		questions: [
			{
				id: "wonen",
				label: "Hoe wonen jullie?",
				options: [
					"Huren",
					"Kopen",
					"Nog zoekend"
				]
			},
			{
				id: "kinderen",
				label: "Zijn er kinderen?",
				options: [
					"Nee",
					"Ja, van ons samen",
					"Ja, uit een eerdere relatie"
				]
			},
			{
				id: "geld",
				label: "Wat moet erin?",
				options: [
					"Alleen het huis",
					"Ook spaargeld en spullen",
					"We weten het nog niet"
				]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs van beiden",
			pattern: "paspoort|identit|id"
		}]
	},
	{
		slug: "bv",
		name: "BV starten",
		line: "Oprichten zonder een map vol jargon. Holding of niet, dat bespreken we eerst.",
		forWhom: "Voor wie een eenmanszaak omzet of meteen als BV begint.",
		steps: [
			"Structuur kiezen",
			"Conceptakte",
			"Oprichting",
			"Inschrijving KvK"
		],
		questions: [
			{
				id: "start",
				label: "Wat start je?",
				options: [
					"Nieuwe BV",
					"Eenmanszaak omzetten",
					"Holding én werk-BV"
				]
			},
			{
				id: "mensen",
				label: "Hoeveel oprichters?",
				options: [
					"Alleen ik",
					"Met een compagnon",
					"Meer dan twee"
				]
			},
			{
				id: "wanneer",
				label: "Wanneer moet het staan?",
				options: [
					"Deze maand",
					"Dit kwartaal",
					"Geen haast"
				]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs oprichter(s)",
			pattern: "paspoort|identit|id"
		}, {
			id: "plan",
			label: "Korte omschrijving van de activiteiten",
			pattern: "plan|omschrijving|activit"
		}]
	},
	{
		slug: "testament",
		name: "Testament",
		line: "Regelen wie wat krijgt, in taal die je familie later ook begrijpt.",
		forWhom: "Alleen of samen. Ook als je nog jong bent en gewoon iets wilt vastleggen.",
		steps: [
			"Wensen",
			"Concept",
			"Bespreken",
			"Passeren"
		],
		questions: [
			{
				id: "wie",
				label: "Voor wie is het testament?",
				options: ["Alleen ik", "Samen met mijn partner"]
			},
			{
				id: "kinderen",
				label: "Zijn er kinderen?",
				options: ["Nee", "Ja"]
			},
			{
				id: "leven",
				label: "Ook een levenstestament?",
				options: [
					"Ja",
					"Nee",
					"Leg uit wat dat is"
				]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs",
			pattern: "paspoort|identit|id"
		}]
	},
	{
		slug: "hypotheek",
		name: "Hypotheekakte",
		line: "De akte die bij de lening hoort, afgestemd op de levering van het huis.",
		forWhom: "Bij een aankoop of als je oversluit en de akte opnieuw moet.",
		steps: [
			"Offerte en stukken",
			"Concept hypotheekakte",
			"Afstemmen met de bank",
			"Passeren"
		],
		questions: [
			{
				id: "soort",
				label: "Wat speelt er?",
				options: [
					"Aankoop",
					"Oversluiten",
					"Verhoging"
				]
			},
			{
				id: "eerste",
				label: "Eerste hypotheek?",
				options: ["Ja", "Nee"]
			},
			{
				id: "bank",
				label: "Is de geldverstrekker bekend?",
				options: ["Ja", "Nog niet"]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs",
			pattern: "paspoort|identit|id"
		}, {
			id: "offerte",
			label: "Hypotheekofferte",
			pattern: "hypotheek|offerte|bank"
		}]
	},
	{
		slug: "schenken",
		name: "Schenken",
		line: "Geld of een huis doorgeven, met de vrijstelling scherp en de akte kort.",
		forWhom: "Ouders, grootouders, of iemand die eenmalig iets wil vastleggen.",
		steps: [
			"Bedrag en ontvanger",
			"Vrijstelling",
			"Conceptakte",
			"Tekenen"
		],
		questions: [
			{
				id: "wat",
				label: "Wat schenk je?",
				options: [
					"Geld",
					"Een huis",
					"Iets anders"
				]
			},
			{
				id: "aan",
				label: "Aan wie?",
				options: [
					"Een kind",
					"Een kleinkind",
					"Iemand anders"
				]
			},
			{
				id: "ritme",
				label: "Eenmalig of vaker?",
				options: ["Eenmalig", "Jaarlijks"]
			}
		],
		docs: [{
			id: "id",
			label: "Identiteitsbewijs schenker en ontvanger",
			pattern: "paspoort|identit|id"
		}]
	}
];
function getService(slug) {
	if (!slug) return void 0;
	return services.find((service) => service.slug === slug);
}
var serviceSlugs = services.map((service) => service.slug);
//#endregion
export { services as i, modes as n, serviceSlugs as r, getService as t };
