/** Published posts only. Verify dates and URLs against the original LinkedIn posts. */
export const linkedinPosts = [
  {
    published: "2026-12-24",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7541737144185335808/",
    language: "de",
    de: {
      title: "Warum die Annahmequote beim Code-Review täuschen kann",
      summary: "Nehmen wir an, ein Team ändert Variablennamen sofort und verschiebt fehlende Berechtigungsprüfungen ins Backlog. Lässt der KI-Reviewer die Warnungen weg, kann seine Annahmequote steigen. Vor einem Update würde ich beide Versionen dieselben Pull Requests prüfen lassen. Übersieht die neue Version einen kritischen Fehler, den die alte erkannt hat, bleibe ich bei der alten.",
    },
    en: {
      title: "Why acceptance rates can mislead in code review",
      summary: "Suppose a team renames variables right away but adds warnings about missing permission checks to its backlog. An AI reviewer could raise its acceptance rate by dropping those warnings. Before upgrading, I’d run both versions on the same pull requests. If the new one misses a critical bug the old one caught, I’d keep the old one.",
    },
  },
  {
    published: "2026-12-22",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7541012349617627136/",
    language: "de",
    de: {
      title: "Wer entscheidet über die Form der Fahrzeugfront?",
      summary: "Mazda nutzt KI, um den Luftwiderstand verschiedener Entwürfe zu untersuchen. Ich würde Design, Aerodynamik und Fertigung gemeinsam über die Form der Fahrzeugfront entscheiden lassen. Die Produktleitung legt fest, welche Zielkonflikte das Team selbst lösen darf.",
    },
    en: {
      title: "Who decides on the shape of a car’s front end?",
      summary: "Mazda uses AI to explore how different designs affect drag. I’d put designers, aerodynamicists and manufacturing engineers on one team to choose the shape of the front end. Product leadership would decide which trade-offs the team can make on its own.",
    },
  },
  {
    published: "2026-12-21",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7540649891371589632/",
    language: "de",
    de: {
      title: "Wie KI eine fehlende Schnittstelle zementieren kann",
      summary: "Überträgt ein KI-Agent Daten zwischen zwei Anwendungen, spart eine spätere Schnittstelle auf dem Papier kaum noch Zeit. Vor der Automatisierung würde ich den Fachbereich fragen, wer die Daten im zweiten System überhaupt noch nutzt.",
    },
    en: {
      title: "How AI can make a missing integration harder to justify",
      summary: "Once an AI agent copies data between two applications, building an integration appears to save little additional time. Before automating the handoff, I’d ask who still uses the data in the second system.",
    },
  },
  {
    published: "2026-12-19",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7540091235907080192/",
    language: "de",
    de: {
      title: "Rattle und der Wert der Spezifikation",
      summary: "Mit Rattle hat Anthropic für drei zlib-Implementierungen nachgewiesen, dass sie dieselbe Spezifikation erfüllen. Bevor ich einen Coding-Agenten eine Komponente neu schreiben lasse, möchte ich wissen, welche Zusagen an Kunden nur im Code stehen. Der Agent darf diese Zusagen nicht ändern.",
    },
    en: {
      title: "Rattle and the value of a specification",
      summary: "Anthropic used Rattle to prove that three zlib implementations meet the same specification. Before I let a coding agent rewrite a component, I want to know which promises to customers exist only in the code. The agent has no authority to change those promises.",
    },
  },
  {
    published: "2026-12-17",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7539200401204506625/",
    language: "de",
    de: {
      title: "Wo hilft ein Sprachmodell bei einer Erstattung?",
      summary: "Ein Sprachmodell kann im Antrag fehlende Angaben erkennen. Der Code prüft Betragsgrenzen und Berechtigungen. Nach einem Abbruch muss der Workflow klären, ob das System die Zahlung bereits ausgelöst hat.",
    },
    en: {
      title: "Where can a language model help with a refund?",
      summary: "A language model can flag missing information in a refund request. Code checks payment limits and permissions. If the workflow stops unexpectedly, it must check whether the system has already initiated the payment before it resumes.",
    },
  },
  {
    published: "2026-12-15",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7538475641336270848/",
    language: "de",
    de: {
      title: "Wie viel später darf die Lieferung kommen?",
      summary: "Ein Team will die Kosten der Kapazitätsplanung senken. Der Fachbereich muss entscheiden, wie weit sich Liefertermine dafür verschieben dürfen. Ändert sich das Ziel, muss das Team auch die Referenzfälle für die Evaluation überarbeiten.",
    },
    en: {
      title: "How late can a delivery be?",
      summary: "A team wants to cut costs in capacity planning. The people responsible for delivery commitments have to decide how much delay they can accept. If the goal changes, the team needs to revise its evaluation cases too.",
    },
  },
  {
    published: "2026-12-10",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7536663751765217280/",
    language: "de",
    de: {
      title: "Der 31. Februar als Testfall",
      summary: "Ein regulärer Ausdruck kann die Schreibweise von „31.02.2026“ akzeptieren. Auch ein Sprachmodell kann das unmögliche Datum plausibel erklären. Vor der Weiterverarbeitung muss eine Kalenderprüfung den Wert zurückweisen.",
    },
    en: {
      title: "February 31 as a test case",
      summary: "A regular expression can accept the format of “31.02.2026”. A language model can even give a plausible explanation for the impossible date. A calendar check should reject it before the system uses it.",
    },
  },
  {
    published: "2026-12-03",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7534127004347039744/",
    language: "de",
    de: {
      title: "Was gehört in die Übergabe zwischen Coding-Agenten?",
      summary: "Bevor Backend und Frontend parallel entstehen, legt das Team fest, was am neuen Endpunkt geprüft und übergeben wird. Dazu gehören das Antwortformat und ein Beispiel für eine leere Antwort. Eine zuständige Person prüft anschließend, ob der gemeinsame Ablauf funktioniert.",
    },
    en: {
      title: "What should one coding agent hand over to the next?",
      summary: "Before backend and frontend work starts in parallel, the team agrees what to check and hand over for a new endpoint. That includes the response format and an example of an empty response. One person is responsible for testing the two parts together.",
    },
  },
  {
    published: "2026-12-01",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7533402175201529856/",
    language: "de",
    de: {
      title: "Was löst eine Stornierung aus?",
      summary: "Am Beispiel einer Stornierung zeigt der Beitrag, welche fachlichen Folgen eine API für Agenten beschreiben sollte. Das Zielsystem muss auch bei wiederholten oder vertauschten Aufrufen verhindern, dass insgesamt zu viel erstattet wird.",
    },
    en: {
      title: "What happens when an agent cancels an order?",
      summary: "An order cancellation illustrates why an API should describe the business effects of each call. The system handling refunds must enforce the total amount allowed, even if calls are repeated or arrive in a different order.",
    },
  },
  {
    published: "2026-11-27",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7532036494111232000/",
    language: "de",
    de: {
      title: "Ist die Spezifikation ohne Planungschat verständlich?",
      summary: "Zwei gleichnamige Uploads machen eine offene Anforderung sichtbar. Ein neuer Agent liest die Spezifikation und die darin genannten Codestellen. Daraus soll er ableiten, welche Datei der alte Link nach dem zweiten Upload öffnen soll.",
    },
    en: {
      title: "Does the specification stand on its own?",
      summary: "Two uploads with the same filename expose a missing requirement. A fresh agent reads the specification and the code it references. From those alone, it should be able to tell which file the original link is meant to open after the second upload.",
    },
  },
  {
    published: "2026-11-26",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7531590224070766592/",
    language: "de",
    de: {
      title: "Wann ist ein Kapazitätsplan gut genug?",
      summary: "Bei einer Kapazitätsplanung war die agentische Lösung schneller umgesetzt. Die Evals zeigten für die geprüften Fälle eine akzeptable Lösungsgüte. Der Beitrag erklärt, warum die Einhaltung der Kapazitätsgrenzen und die Güte des Plans getrennt bewertet werden müssen.",
    },
    en: {
      title: "When is a capacity plan good enough?",
      summary: "In a capacity planning project, an agent-based approach took less time to implement. Evaluations showed acceptable plan quality on the cases tested. The post explains why meeting capacity limits and judging the quality of a plan are separate checks.",
    },
  },
  {
    published: "2026-11-23",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7530569693137399808/",
    language: "de",
    de: {
      title: "Vom Wartungshinweis zum Werkstatttermin",
      summary: "Aus einem Bericht über BMWs frühzeitige Wartungserkennung leitet der Beitrag einen möglichen Serviceablauf ab. App und Kundenservice würden dieselbe Terminsuche nutzen. Das Werkstattsystem würde die Buchung bestätigen.",
    },
    en: {
      title: "From a maintenance alert to a service booking",
      summary: "A report on how BMW detects maintenance needs early is the starting point for a proposed service workflow. The app and customer support would use the same appointment search. The workshop scheduling system would confirm the booking.",
    },
  },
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
