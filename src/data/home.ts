export interface HomeTile {
  num: string;
  title: string;
  body: string;
  tags: string[];
  href: string;
  hrefLabel: string;
}

export interface HomeContent {
  titleLead: string;
  titleAccent: string;
  standfirst: string;
  tiles: HomeTile[];
}

export const home: Record<"en" | "de", HomeContent> = {
  "en": {
    "titleLead": "Who decides",
    "titleAccent": "when AI acts?",
    "standfirst": "I lead organisational AI transformation at Haufe Akademie. An agent can propose a better plan. I won’t let it decide for itself what ‘better’ means.",
    "tiles": [
      {
        "num": "01",
        "title": "AI transformation",
        "body": "I lead organisational AI transformation at Haufe Akademie. Working closely with the CTO, I support strategic initiatives and the technical and organisational decisions they involve.",
        "tags": [
          "AI Leadership",
          "Strategy",
          "Organisation"
        ],
        "href": "/about/",
        "hrefLabel": "Role and responsibility"
      },
      {
        "num": "02",
        "title": "GenAI & Agentic Engineering",
        "body": "Agents need suitable context, bounded tools and results that can be checked. I focus on agent architectures, API semantics and deciding where a deterministic workflow already solves the task.",
        "tags": [
          "Evals",
          "APIs",
          "Workflows"
        ],
        "href": "/posts/",
        "hrefLabel": "Technical writing"
      },
      {
        "num": "03",
        "title": "Mentoring & strategic advisory",
        "body": "As a mentor and strategic advisor, I help people work through technical and organisational decisions: what to pursue, which approach fits and how a team can assess the result.",
        "tags": [
          "Mentoring",
          "Strategic Advisory"
        ],
        "href": "/about/#mentoring",
        "hrefLabel": "Working together"
      }
    ]
  },
  "de": {
    "titleLead": "Wer entscheidet,",
    "titleAccent": "wenn KI arbeitet?",
    "standfirst": "Ich verantworte die organisatorische AI-Transformation bei der Haufe Akademie. Ein Agent darf mir einen besseren Plan vorschlagen. Was „besser“ heißt, darf er nicht selbst festlegen.",
    "tiles": [
      {
        "num": "01",
        "title": "AI-Transformation",
        "body": "Ich verantworte die organisatorische AI-Transformation bei der Haufe Akademie. In enger Zusammenarbeit mit dem CTO betreue ich strategische Initiativen und die damit verbundenen technischen und organisatorischen Fragen.",
        "tags": [
          "AI Leadership",
          "Strategie",
          "Organisation"
        ],
        "href": "/de/about/",
        "hrefLabel": "Rolle und Verantwortung"
      },
      {
        "num": "02",
        "title": "GenAI & Agentic Engineering",
        "body": "Agenten brauchen geeigneten Kontext, begrenzte Werkzeuge und überprüfbare Ergebnisse. Ich beschäftige mich mit Agent-Architekturen, semantisch beschriebenen APIs und der Frage, wo deterministische Abläufe die Aufgabe bereits lösen.",
        "tags": [
          "Evals",
          "APIs",
          "Workflows"
        ],
        "href": "/de/posts/",
        "hrefLabel": "Technische Beiträge"
      },
      {
        "num": "03",
        "title": "Mentoring & strategische Beratung",
        "body": "Als Mentor und strategischer Berater begleite ich technische und organisatorische Entscheidungen. Dabei geht es um Ziele, die Auswahl geeigneter Ansätze und die Kriterien, an denen ein Team das Ergebnis beurteilen kann.",
        "tags": [
          "Mentoring",
          "Strategic Advisory"
        ],
        "href": "/de/about/#mentoring",
        "hrefLabel": "Zusammenarbeit"
      }
    ]
  }
};
