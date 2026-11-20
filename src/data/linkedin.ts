/** Published posts only. Dates and URLs checked against Buffer and LinkedIn. */
export const linkedinPosts = [
  {
    published: "2026-11-17",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7528328732428685312/",
    language: "de",
    de: {
      title: "Welche Preisänderung war freigegeben?",
      summary: "Ein Agent ergänzt nach der Freigabe ein weiteres Produkt. Vor der Ausführung muss das System prüfen, ob der Änderungssatz dem freigegebenen Stand entspricht und die erwarteten Ausgangspreise noch gelten.",
    },
    en: {
      title: "Which price change was approved?",
      summary: "An agent adds a product after approval. Before applying the changes, the system must check that they match the approved version and that the expected starting prices still apply.",
    },
  },
  {
    published: "2026-11-16",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7528153022535954432/",
    language: "de",
    de: {
      title: "Was kostet ein akzeptierter Patch?",
      summary: "Für den Vergleich zweier Copilot-Fusion-Konfigurationen setzt der Beitrag dieselben Tickets an. In die Kosten pro akzeptiertem Patch fließen auch gescheiterte Modellläufe, Review und Nacharbeit ein.",
    },
    en: {
      title: "What does an accepted patch cost?",
      summary: "The post proposes comparing two Copilot Fusion configurations on the same tickets. The cost per accepted patch includes failed model runs, review and rework.",
    },
  },
  {
    published: "2026-11-12",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7526516817847033856/",
    language: "de",
    de: {
      title: "Was sich beim Modellwechsel im Agenten ändert",
      summary: "Ein neues Modell löst eine Aufgabe besser und ruft dabei ein unnötiges Werkzeug auf. Der Beitrag zeigt, wie Teams beide Modellversionen anhand derselben Aufgaben vergleichen und vorab festlegen, welche Abweichungen einen Rollout verhindern.",
    },
    en: {
      title: "What changes when an agent switches models",
      summary: "A new model solves a task better while calling a tool it does not need. The post explains how teams can compare both versions on the same tasks and decide in advance which regressions should block a rollout.",
    },
  },
  {
    published: "2026-11-09",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7525664101520306176/",
    language: "de",
    de: {
      title: "Was Teams aus einem Kundenhinweis machen können",
      summary: "Im Beispiel verbinden Vertrieb, Service und Produktentwicklung ihr Wissen, um gemeinsam über eine Produktverbesserung zu entscheiden. KI kann helfen, die Informationen dafür zusammenzutragen.",
    },
    en: {
      title: "How teams can act on customer feedback together",
      summary: "In this example, sales, support and product development pool what they know to decide on a product improvement. AI can help them gather the information they need.",
    },
  },
  {
    "published": "2026-11-03",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7523255264016269313/",
    "language": "de",
    "de": {
      "title": "Technisches Urteilsvermögen im Review üben",
      "summary": "Im Mentoring-Review erklärt der Junior eine Zugriffsgrenze und ergänzt einen Test, der einen Berechtigungsfehler im generierten Code vor der Korrektur nachweist."
    },
    "en": {
      "title": "Practising engineering judgement in a review",
      "summary": "In a mentoring review, a junior engineer explains an access boundary and writes a test that exposes an access-control bug in generated code before the fix."
    }
  },
  {
    "published": "2026-11-02",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7523075850695708672/",
    "language": "de",
    "de": {
      "title": "Fachlogik für mehrere Agenten wiederverwenden",
      "summary": "Vertrieb und Support können dieselbe Nutzungsberechtigung über einen gemeinsamen Dienst prüfen. Das Fachteam pflegt die Regel; das Plattformteam betreibt den Dienst."
    },
    "en": {
      "title": "Reusing business rules across agents",
      "summary": "Sales and support can check the same entitlement through a shared service. The domain team owns the rule; the platform team operates the service."
    }
  },
  {
    published: "2026-10-27",
    url: "https://www.linkedin.com/posts/pgiessler_agentengineering-softwarearchitektur-share-7520718550966145024-MbYn/",
    language: "de",
    de: {
      title: "Die Integration mehrerer Coding-Agenten prüfen",
      summary: "Filter und Navigation bestehen ihre Einzeltests, zusammen verliert die Suche ihren Zustand. Eine Prüfung nach dem Merge muss den gemeinsamen Ablauf abdecken.",
    },
    en: {
      title: "Testing changes from multiple coding agents",
      summary: "Filter and navigation changes pass their separate tests, but together they break the search state. The merged version needs a test of the complete user flow.",
    },
  },
  {
    published: "2026-10-22",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7518891546155393024",
    language: "de",
    de: {
      title: "Wann muss der Agent nachfragen?",
      summary: "Die Breite eines Filters lässt sich aus vorhandenen Komponenten ableiten. Ob er archivierte Kundendaten einschließen darf, braucht eine fachliche Entscheidung.",
    },
    en: {
      title: "When should an agent ask for clarification?",
      summary: "An agent can infer a filter’s width from nearby components. Including archived customer data requires a decision about scope and access.",
    },
  },
  {
    published: "2026-10-15",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7516354803489374208",
    language: "de",
    de: {
      title: "Was liefert das Tool zurück?",
      summary: "Ein Import kann erfolgreich enden und trotzdem Datensätze zurückweisen. Der Agent muss diesen Teilerfolg erkennen und die nächste Aktion danach wählen können.",
    },
    en: {
      title: "What does the tool return?",
      summary: "An import can finish successfully while rejecting records. The agent needs to recognise partial success before choosing its next action.",
    },
  },
  {
    published: "2026-10-13",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7515630090127339520",
    language: "de",
    de: {
      title: "Was passiert beim zweiten Versuch?",
      summary: "Die Bestellung wurde angenommen, die Antwort ging verloren. Wie der Agent den Status ermittelt und eine doppelte Bestellung verhindert, gehört in den Test.",
    },
    en: {
      title: "What happens on the second attempt?",
      summary: "The order was accepted, but its response was lost. Test how the agent checks its status and avoids placing the order twice.",
    },
  },
] as const;
