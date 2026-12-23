export const langs = ["de", "en"] as const;
export type Lang = (typeof langs)[number];

export const legalPages = ["impressum", "datenschutz"] as const;
export type LegalPage = (typeof legalPages)[number];

export const company = {
  name: "BP LaserTech",
  owner: "Bessy Papagiannopoulou",
  street: "Brunhamstraße 21",
  city: "81249 München",
  phone: "+49 179 8290076",
  phoneHref: "tel:+491798290076",
  email: "info@bplasertech.com",
  vatId: "DE330208796",
};

type Section = { heading: string; lines: string[] };
type Legal = { title: string; sections: Section[] };
type Content = {
  description: string;
  skip: string;
  nav: { label: string; services: string; about: string; contact: string; language: string };
  hero: { lines: [string, string, string]; text: string; cta: string };
  services: { title: string; items: { title: string; text: string }[] };
  about: { title: string; text: string };
  contact: { title: string; text: string; phone: string; email: string; address: string };
  legal: Record<LegalPage, Legal>;
};

export const content: Record<Lang, Content> = {
  de: {
    description: "BP LaserTech aus München: Lasertechnik und Automation für die Industrie, Systementwicklung und technischer Service.",
    skip: "Zum Inhalt springen",
    nav: { label: "Hauptnavigation", services: "Leistungen", about: "Über uns", contact: "Kontakt", language: "English" },
    hero: {
      lines: ["Industrie", "Lasertechnik", "Automation"],
      text: "Systementwicklung und technischer Service aus München.",
      cta: "Kontakt aufnehmen",
    },
    services: {
      title: "Leistungen",
      items: [
        { title: "Industrie", text: "Technische Lösungen für Fertigung und Produktion, abgestimmt auf Ihre Anlagen und Abläufe." },
        { title: "Lasertechnik", text: "Unterstützung rund um Lasersysteme, von der ersten Idee bis zum technischen Service." },
        { title: "Automation", text: "Entwicklung von Systemen, die wiederkehrende Arbeitsschritte in der Fertigung automatisieren." },
      ],
    },
    about: {
      title: "Entwicklung und Service aus einer Hand",
      text: "BP LaserTech verbindet Systementwicklung mit technischem Service. Beschreiben Sie uns Ihre Aufgabe, und wir besprechen gemeinsam, welche Lösung dazu passt.",
    },
    contact: {
      title: "Sprechen wir über Ihr Projekt",
      text: "Rufen Sie an oder schreiben Sie uns eine E-Mail.",
      phone: "Telefon",
      email: "E-Mail",
      address: "Adresse",
    },
    legal: {
      impressum: {
        title: "Impressum",
        sections: [
          { heading: "Angaben gemäß § 5 DDG", lines: [company.name, company.owner, company.street, company.city, "Deutschland"] },
          { heading: "Kontakt", lines: [`Telefon: ${company.phone}`, `E-Mail: ${company.email}`] },
          { heading: "Umsatzsteuer-ID", lines: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${company.vatId}`] },
        ],
      },
      datenschutz: {
        title: "Datenschutzerklärung",
        sections: [
          { heading: "Verantwortlich", lines: [company.name, company.owner, `${company.street}, ${company.city}`, `Telefon: ${company.phone}`, `E-Mail: ${company.email}`] },
          {
            heading: "Aufruf der Website",
            lines: [
              "Beim Aufruf dieser Website verarbeitet der Webserver technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge sowie Angaben zu Browser und Betriebssystem.",
              "Das ist erforderlich, um die Website auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden gelöscht, sobald sie für diese Zwecke nicht mehr benötigt werden.",
              "Die Website wird auf einem Server eines Hosting-Dienstleisters betrieben, der dabei Zugriff auf diese Daten erhalten kann.",
            ],
          },
          {
            heading: "Spracheinstellung",
            lines: ["Auf der Startseite liest ein Skript in Ihrem Browser Ihre bevorzugten Sprachen aus, um Sie zur deutschen oder englischen Fassung zu leiten. Der Server wertet diese Angabe nicht aus, und es wird nichts gespeichert."],
          },
          {
            heading: "Kontakt per E-Mail oder Telefon",
            lines: [
              "Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bei Anfragen zu einem Vertrag, sonst Art. 6 Abs. 1 lit. f DSGVO.",
              "Wir löschen die Daten, wenn die Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten bestehen.",
            ],
          },
          { heading: "Cookies und Analyse", lines: ["Diese Website setzt keine Cookies, verwendet keine Analysedienste und lädt keine Inhalte von Drittanbietern. Auch die Schriftart wird von unserem eigenen Server geladen."] },
          {
            heading: "Ihre Rechte",
            lines: [
              "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit.",
              "Sie können einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.",
              "Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.",
            ],
          },
        ],
      },
    },
  },
  en: {
    description: "BP LaserTech, Munich: laser technology and automation for industry, system development and technical service.",
    skip: "Skip to content",
    nav: { label: "Main navigation", services: "Services", about: "About", contact: "Contact", language: "Deutsch" },
    hero: {
      lines: ["Industry", "Laser technology", "Automation"],
      text: "System development and technical service from Munich.",
      cta: "Get in touch",
    },
    services: {
      title: "Services",
      items: [
        { title: "Industry", text: "Technical solutions for manufacturing and production, matched to your equipment and processes." },
        { title: "Laser technology", text: "Support for laser systems, from the first idea through to technical service." },
        { title: "Automation", text: "Development of systems that automate recurring steps in manufacturing." },
      ],
    },
    about: {
      title: "Development and service from one source",
      text: "BP LaserTech combines system development with technical service. Tell us what you need to solve, and we will work out together which solution fits.",
    },
    contact: {
      title: "Let’s talk about your project",
      text: "Give us a call or send us an email.",
      phone: "Phone",
      email: "Email",
      address: "Address",
    },
    legal: {
      impressum: {
        title: "Imprint",
        sections: [
          { heading: "Information according to § 5 DDG", lines: [company.name, company.owner, company.street, company.city, "Germany"] },
          { heading: "Contact", lines: [`Phone: ${company.phone}`, `Email: ${company.email}`] },
          { heading: "VAT ID", lines: [`VAT identification number according to § 27a of the German VAT Act: ${company.vatId}`] },
        ],
      },
      datenschutz: {
        title: "Privacy policy",
        sections: [
          { heading: "Controller", lines: [company.name, company.owner, `${company.street}, ${company.city}, Germany`, `Phone: ${company.phone}`, `Email: ${company.email}`] },
          {
            heading: "Visiting this website",
            lines: [
              "When you visit this website, the web server processes technically necessary data: IP address, date and time, page requested, amount of data transferred, and browser and operating system details.",
              "This is needed to deliver the website and keep it secure. The legal basis is Art. 6(1)(f) GDPR. The data is deleted once it is no longer needed for these purposes.",
              "The website runs on a server operated by a hosting provider, which may have access to this data in the process.",
            ],
          },
          {
            heading: "Language setting",
            lines: ["On the start page, a script in your browser reads your preferred languages to take you to the German or English version. The server does not evaluate them, and nothing is stored."],
          },
          {
            heading: "Contact by email or phone",
            lines: [
              "If you contact us, we process the details you provide to answer your enquiry. The legal basis is Art. 6(1)(b) GDPR for enquiries about a contract, and otherwise Art. 6(1)(f) GDPR.",
              "We delete the data once the enquiry is settled, unless statutory retention periods apply.",
            ],
          },
          { heading: "Cookies and analytics", lines: ["This website sets no cookies, uses no analytics services and loads no third-party content. The font is also served from our own server."] },
          {
            heading: "Your rights",
            lines: [
              "You have the right to access, rectification, erasure, restriction of processing and data portability.",
              "You may object at any time, on grounds relating to your particular situation, to processing based on Art. 6(1)(f) GDPR.",
              "You may also lodge a complaint with a data protection supervisory authority. The authority responsible for us is the Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach, Germany.",
            ],
          },
        ],
      },
    },
  },
};
