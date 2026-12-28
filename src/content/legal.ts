import type { Loc } from "@/lib/i18n"

// A legal page is a list of sections, each an optional heading plus one or
// more paragraphs. Rendered by src/pages/Legal.tsx.
export type LegalBlock = { heading?: string; body: string[] }

// The privacy policy describes what the site really does. Whoever adds a
// service (accounts, payments, comments, maps, analytics, Doctolib) updates it
// in the same release. Open points for the practice: docs/rechtscheck.md.
export const legal: { impressum: Loc<LegalBlock[]>; datenschutz: Loc<LegalBlock[]> } = {
  impressum: {
    de: [
      {
        heading: "Angaben gemäß § 5 DDG",
        body: [
          "Dr. med. univ. (Wien) Dost Mohammad\nPrivatpraxis, Praktischer Arzt, Naturheilverfahren\nAm Weiher 3\nMagersdorf\n84178 Kröning\nDeutschland",
        ],
      },
      {
        heading: "Kontakt",
        body: ["Telefon: +49 8744 919990\nE-Mail: dost@silvamed.de"],
      },
      {
        heading: "Berufsbezeichnung und berufsrechtliche Regelungen",
        body: [
          "Gesetzliche Berufsbezeichnung: Arzt\nVerliehen in: Deutschland",
          "Zuständige Kammer: Bayerische Landesärztekammer (BLÄK), Mühlbaurstraße 16, 81677 München, https://www.blaek.de",
          "Es gelten insbesondere die Bundesärzteordnung, das bayerische Heilberufe-Kammergesetz, die Berufsordnung für die Ärzte Bayerns und die Gebührenordnung für Ärzte (GOÄ). Die Berufsordnung finden Sie auf der Website der Bayerischen Landesärztekammer, die Gesetze unter https://www.gesetze-im-internet.de und https://www.gesetze-bayern.de.",
        ],
      },
      {
        heading: "Zuständige Aufsichtsbehörde",
        body: [
          "Approbationsbehörde: Regierung von Oberbayern, Maximilianstraße 39, 80538 München, https://www.regierung.oberbayern.bayern.de",
          "Die Berufsaufsicht liegt bei der Bayerischen Landesärztekammer (Anschrift siehe oben).",
        ],
      },
      {
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        body: ["Dr. med. univ. (Wien) Dost Mohammad, Anschrift wie oben."],
      },
      {
        heading: "Medizinischer Hinweis",
        body: [
          "Die Inhalte dieser Website dienen der allgemeinen Information. Sie ersetzen keine persönliche ärztliche Beratung, Untersuchung, Diagnose oder Behandlung. Beginnen, ändern oder beenden Sie eine Behandlung nicht allein aufgrund dieser Inhalte. Wählen Sie im Notfall sofort den Notruf.",
          "Naturheilkunde, Traditionelle Chinesische Medizin, Ayurveda und Homöopathie sind ergänzende Verfahren. Ihre Wirksamkeit ist für viele Anwendungen wissenschaftlich nicht ausreichend belegt. Sie ersetzen keine notwendige schulmedizinische Behandlung.",
        ],
      },
      {
        heading: "Einsatz von künstlicher Intelligenz",
        body: [
          "Ein Teil der Texte, Übersetzungen und Bilder dieser Website wurde mit Unterstützung von KI erstellt. Der Praxis-Assistent im Chat ist ein KI-System und kein Mensch. Seine Antworten können Fehler enthalten.",
        ],
      },
      {
        heading: "Verbraucherstreitbeilegung",
        body: [
          "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        ],
      },
      {
        heading: "Haftung für Inhalte und Links",
        body: [
          "Wir erstellen und pflegen die Inhalte sorgfältig. Trotzdem können wir nicht zusichern, dass sie jederzeit vollständig, richtig und aktuell sind. Für eigene Inhalte sind wir nach den allgemeinen Gesetzen verantwortlich. Unsere gesetzliche Haftung, insbesondere bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit, bleibt unberührt.",
          "Für Inhalte verlinkter fremder Websites ist deren Anbieter verantwortlich. Erfahren wir von einer Rechtsverletzung, entfernen wir den betreffenden Inhalt oder Link umgehend.",
        ],
      },
      {
        heading: "Urheberrecht",
        body: [
          "Die Inhalte dieser Website sind urheberrechtlich geschützt, soweit das Gesetz Schutz gewährt. Jede Verwendung außerhalb der gesetzlichen Grenzen braucht unsere vorherige Zustimmung.",
        ],
      },
    ],
    en: [
      {
        heading: "Information pursuant to § 5 DDG (German Digital Services Act)",
        body: [
          "Dr. med. univ. (Vienna) Dost Mohammad\nPrivate practice, General Practitioner, Naturopathic Procedures\nAm Weiher 3\nMagersdorf\n84178 Kröning\nGermany",
        ],
      },
      {
        heading: "Contact",
        body: ["Phone: +49 8744 919990\nEmail: dost@silvamed.de"],
      },
      {
        heading: "Professional title and regulations",
        body: [
          "Statutory professional title: Physician (Arzt)\nGranted in: Germany",
          "Competent chamber: Bavarian State Chamber of Physicians (Bayerische Landesärztekammer, BLÄK), Mühlbaurstraße 16, 81677 Munich, https://www.blaek.de",
          "The main regulations are the Federal Medical Code (Bundesärzteordnung), the Bavarian Healthcare Professions Chamber Act (Heilberufe-Kammergesetz), the Professional Code for Physicians in Bavaria and the German fee schedule for physicians (GOÄ). The professional code is available on the website of the chamber, the laws at https://www.gesetze-im-internet.de and https://www.gesetze-bayern.de.",
        ],
      },
      {
        heading: "Competent supervisory authority",
        body: [
          "Licensing authority: Government of Upper Bavaria (Regierung von Oberbayern), Maximilianstraße 39, 80538 Munich, https://www.regierung.oberbayern.bayern.de",
          "Professional supervision lies with the Bavarian State Chamber of Physicians (address above).",
        ],
      },
      {
        heading: "Responsible for content pursuant to § 18 (2) MStV",
        body: ["Dr. med. univ. (Vienna) Dost Mohammad, address as above."],
      },
      {
        heading: "Medical notice",
        body: [
          "The content of this website is for general information. It does not replace personal medical advice, examination, diagnosis or treatment. Do not start, change or stop a treatment on the basis of this content alone. In an emergency, call emergency services immediately.",
          "Naturopathy, Traditional Chinese Medicine, Ayurveda and homeopathy are complementary methods. For many uses, their effectiveness is not sufficiently proven scientifically. They do not replace necessary conventional treatment.",
        ],
      },
      {
        heading: "Use of artificial intelligence",
        body: [
          "Some of the texts, translations and images on this website were created with the help of AI. The practice assistant in the chat is an AI system, not a human. Its answers may contain errors.",
        ],
      },
      {
        heading: "Consumer dispute resolution",
        body: [
          "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
        ],
      },
      {
        heading: "Liability for content and links",
        body: [
          "We create and maintain the content with care. Even so, we cannot promise that it is complete, correct and up to date at all times. We are responsible for our own content under the general laws. Our statutory liability remains unaffected, in particular for intent and gross negligence and for injury to life, body or health.",
          "The providers of linked third-party websites are responsible for their content. If we learn of an infringement, we remove the content or link concerned without delay.",
        ],
      },
      {
        heading: "Copyright",
        body: [
          "The content of this website is protected by copyright as far as the law grants protection. Any use beyond the statutory limits requires our prior consent.",
          "The German version of this page is authoritative.",
        ],
      },
    ],
  },
  datenschutz: {
    de: [
      {
        heading: "1. Das Wichtigste in Kürze",
        body: [
          "Sie können diese Website ohne Anmeldung nutzen. Wir setzen keine Werbe-, Analyse- oder Tracking-Dienste ein und verwenden keine Cookies zu solchen Zwecken. Daten werden verarbeitet, wenn Sie die Seiten aufrufen, uns kontaktieren, den KI-Chat starten oder eine automatisch übersetzte Sprache wählen.",
        ],
      },
      {
        heading: "2. Verantwortlicher",
        body: [
          "Dr. med. univ. (Wien) Dost Mohammad\nAm Weiher 3\nMagersdorf\n84178 Kröning\nTelefon: +49 8744 919990\nE-Mail: dost@silvamed.de",
        ],
      },
      {
        heading: "3. Aufruf der Website (Hosting)",
        body: [
          "Diese Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf überträgt Ihr Browser technisch notwendige Daten an GitHub, vor allem IP-Adresse, Zeitpunkt, aufgerufene Adresse sowie Browser- und Geräteangaben. GitHub protokolliert die IP-Adresse aus Sicherheitsgründen. Wir selbst haben keinen Zugriff auf diese Protokolle.",
          "Zweck ist die sichere und zuverlässige Auslieferung der Website. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO). Über die Speicherdauer entscheidet GitHub. Näheres steht in der Datenschutzerklärung von GitHub: https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement",
          "Die Verbindung ist per TLS verschlüsselt. Schriftarten und Bilder werden mit der Website selbst ausgeliefert und nicht von anderen Anbietern geladen.",
        ],
      },
      {
        heading: "4. Kontakt per E-Mail, Formular oder Telefon",
        body: [
          "Das Kontaktformular öffnet Ihr eigenes E-Mail-Programm. Die Website selbst speichert und überträgt Ihre Eingaben nicht. Erst wenn Sie die E-Mail absenden, erhalten wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht.",
          "Wir verwenden diese Angaben, um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Behandlung oder deren Anbahnung geht, sonst unser berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO). Gesundheitsangaben verarbeiten wir für Ihre Versorgung nach Art. 9 Abs. 2 lit. h DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 lit. b BDSG.",
          "E-Mails sind auf dem Transportweg nicht durchgehend geschützt. Schicken Sie uns vertrauliche Gesundheitsdaten deshalb nicht per E-Mail, sondern rufen Sie uns an.",
          "Wir löschen Anfragen, wenn sie erledigt sind und keine Aufbewahrungspflicht besteht. Was zur Behandlung gehört, kommt in die Patientenakte. Diese müssen wir nach § 630f BGB in der Regel 10 Jahre nach Abschluss der Behandlung aufbewahren.",
        ],
      },
      {
        heading: "5. KI-Chat (Praxis-Assistent)",
        body: [
          "Den Chat können Sie freiwillig nutzen. Er startet erst, wenn Sie zugestimmt haben. Vorher werden keine Chat-Daten übertragen. Sie schreiben mit einem KI-System, nicht mit einem Menschen.",
          "Verarbeitet werden Ihre Frage, die letzten Nachrichten des Gesprächs, die gewählte Sprache und passende Textstellen unserer Website. Diese gehen über Cloudflare (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA) an die Gemini-Schnittstelle von Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, und Google LLC, USA), die die Antwort erzeugt. Cloudflare verarbeitet außerdem kurzzeitig Ihre IP-Adresse, um Missbrauch durch zu viele Anfragen zu verhindern.",
          "Wir speichern keine Gesprächsverläufe. In Ihrem Browser bleibt das Gespräch nur, solange das Chatfenster geöffnet ist. Google kann Anfragen und Antworten für begrenzte Zeit speichern, um Missbrauch zu erkennen. Näheres: https://ai.google.dev/gemini-api/terms",
          "Fragen an eine Arztpraxis können etwas über Ihre Gesundheit verraten. Rechtsgrundlage ist deshalb Ihre ausdrückliche Einwilligung (Art. 6 Abs. 1 lit. a und Art. 9 Abs. 2 lit. a DSGVO). Sie umfasst auch die Übermittlung an die genannten Anbieter in den USA. Sie können die Einwilligung jederzeit für die Zukunft widerrufen: Schließen Sie dafür den Chat und starten Sie ihn nicht erneut, oder schreiben Sie uns. Bitte nennen Sie im Chat keine Namen, Kontaktdaten oder Einzelheiten zu Ihrer Krankengeschichte.",
        ],
      },
      {
        heading: "6. Automatische Übersetzung",
        body: [
          "Deutsch und Englisch sind fest hinterlegt. Wählen Sie eine andere Sprache, übersetzt je nach Browser entweder Ihr Gerät selbst oder unser Übersetzungsdienst bei Cloudflare mit der Gemini-Schnittstelle von Google. Übertragen werden dabei nur die Texte unserer Website und die Zielsprache, dazu technisch bedingt Ihre IP-Adresse an Cloudflare. An Google geben wir Ihre IP-Adresse nicht weiter. Die fertigen Übersetzungen speichern wir ohne Bezug zu Ihnen.",
          "Rechtsgrundlage ist unser berechtigtes Interesse, die Website in Ihrer Sprache anzubieten (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
      {
        heading: "7. Speicherung in Ihrem Browser",
        body: [
          "Wir speichern in Ihrem Browser die gewählte Sprache (localStorage, Eintrag „dost-lang“) und bei automatisch übersetzten Sprachen die fertigen Übersetzungen (IndexedDB, „dost-i18n“). Beides ist nötig, um die von Ihnen gewählte Sprache anzuzeigen (§ 25 Abs. 2 Nr. 2 TDDDG). Die Einträge enthalten keine Angaben über Sie. Sie bleiben, bis Sie die Websitedaten in Ihrem Browser löschen.",
        ],
      },
      {
        heading: "8. Bewertungen",
        body: [
          "Wir zeigen Bewertungen, die auf Google und Jameda öffentlich abgegeben wurden. Namen kürzen wir auf den Vornamen und den Anfangsbuchstaben. Rechtsgrundlage ist unser berechtigtes Interesse, unsere Praxis vorzustellen (Art. 6 Abs. 1 lit. f DSGVO). Stammt eine Bewertung von Ihnen und möchten Sie das nicht, genügt eine kurze Nachricht und wir entfernen sie.",
        ],
      },
      {
        heading: "9. Warum Daten in die USA gelangen können",
        body: [
          "Unsere Praxis selbst schickt keine Patientendaten in die USA. Die technischen Anbieter dieser Website (GitHub für das Hosting, Cloudflare und Google für Chat und Übersetzung) sind aber US-Unternehmen oder gehören zu einem. Beim Aufruf der Website und bei der Nutzung dieser Funktionen können deshalb die oben genannten Daten in den USA verarbeitet werden. Ist ein Anbieter nach dem EU-US Data Privacy Framework zertifiziert, stützt sich die Übermittlung auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Sonst gelten die Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO). Die Liste der zertifizierten Unternehmen finden Sie unter https://www.dataprivacyframework.gov. Auf Wunsch nennen wir Ihnen die jeweilige Grundlage.",
        ],
      },
      {
        heading: "10. Ihre Rechte",
        body: [
          "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine Einwilligung können Sie jederzeit widerrufen. Was bis dahin verarbeitet wurde, bleibt rechtmäßig (Art. 7 Abs. 3). Es genügt eine formlose Nachricht an die oben genannte Adresse.",
          "Widerspruchsrecht: Verarbeiten wir Daten auf Grundlage unseres berechtigten Interesses, können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).",
          "Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, https://www.lda.bayern.de",
        ],
      },
      {
        heading: "11. Weitere Hinweise",
        body: [
          "Sie sind nicht verpflichtet, uns über die Website Daten bereitzustellen. Ohne die technischen Zugriffsdaten lässt sich die Seite allerdings nicht aufrufen. Eine automatisierte Entscheidungsfindung einschließlich Profiling nach Art. 22 DSGVO findet nicht statt.",
          "Diese Erklärung gilt für die Website. Über die Datenverarbeitung bei einer Behandlung informieren wir Sie in der Praxis.",
          "Stand: Dezember 2026. Ändert sich die Website, passen wir diese Erklärung an.",
        ],
      },
    ],
    en: [
      {
        heading: "1. The essentials in brief",
        body: [
          "You can use this website without registering. We do not use advertising, analytics or tracking services, nor cookies for such purposes. Data is processed when you open the pages, contact us, start the AI chat or choose an automatically translated language.",
        ],
      },
      {
        heading: "2. Controller",
        body: [
          "Dr. med. univ. (Vienna) Dost Mohammad\nAm Weiher 3\nMagersdorf\n84178 Kröning, Germany\nPhone: +49 8744 919990\nEmail: dost@silvamed.de",
        ],
      },
      {
        heading: "3. Visiting the website (hosting)",
        body: [
          "This website is hosted on GitHub Pages, a service of GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you open it, your browser sends technically necessary data to GitHub, mainly the IP address, time, requested address and browser and device details. GitHub logs the IP address for security purposes. We have no access to these logs ourselves.",
          "The purpose is to deliver the website securely and reliably. The legal basis is our legitimate interest in this (Art. 6(1)(f) GDPR). GitHub determines the storage period. Details are in GitHub's privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
          "The connection is encrypted using TLS. Fonts and images are delivered with the website itself and are not loaded from other providers.",
        ],
      },
      {
        heading: "4. Contact by email, form or phone",
        body: [
          "The contact form opens your own email program. The website itself neither stores nor transmits what you enter. Only when you send the email do we receive your name, email address and message.",
          "We use this information to deal with your enquiry. The legal basis is Art. 6(1)(b) GDPR where treatment or its preparation is concerned, otherwise our legitimate interest in answering you (Art. 6(1)(f) GDPR). We process health information for your care under Art. 9(2)(h) GDPR in conjunction with section 22(1) no. 1(b) of the German Federal Data Protection Act (BDSG).",
          "Emails are not protected end to end on their way. Please do not send us confidential health data by email, call us instead.",
          "We delete enquiries once they are settled and no retention duty applies. Anything that belongs to your treatment goes into the patient file, which we must generally keep for 10 years after the end of treatment (section 630f of the German Civil Code).",
        ],
      },
      {
        heading: "5. AI chat (practice assistant)",
        body: [
          "Using the chat is voluntary. It only starts once you have agreed. No chat data is transmitted before that. You are writing with an AI system, not a human.",
          "We process your question, the most recent messages of the conversation, the selected language and matching passages from our website. These go via Cloudflare (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA) to the Gemini interface of Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland, and Google LLC, USA), which generates the answer. Cloudflare also briefly processes your IP address to prevent abuse through too many requests.",
          "We do not store conversations. In your browser, the conversation remains only while the chat window is open. Google may store requests and answers for a limited time to detect abuse. Details: https://ai.google.dev/gemini-api/terms",
          "Questions to a doctor's practice can reveal something about your health. The legal basis is therefore your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR). It also covers the transfer to the providers named above in the USA. You can withdraw your consent at any time for the future: close the chat and do not start it again, or write to us. Please do not enter names, contact details or details of your medical history in the chat.",
        ],
      },
      {
        heading: "6. Automatic translation",
        body: [
          "German and English are built in. If you choose another language, either your own device or our translation service at Cloudflare, using Google's Gemini interface, translates the pages, depending on your browser. Only the texts of our website and the target language are transmitted, plus, for technical reasons, your IP address to Cloudflare. We do not pass your IP address on to Google. We store the finished translations without any link to you.",
          "The legal basis is our legitimate interest in offering the website in your language (Art. 6(1)(f) GDPR).",
        ],
      },
      {
        heading: "7. Storage in your browser",
        body: [
          "We store the selected language in your browser (localStorage, entry “dost-lang”) and, for automatically translated languages, the finished translations (IndexedDB, “dost-i18n”). Both are necessary to show the language you selected (section 25(2) no. 2 of the German TDDDG). The entries contain no information about you. They remain until you delete the website data in your browser.",
        ],
      },
      {
        heading: "8. Reviews",
        body: [
          "We show reviews that were posted publicly on Google and Jameda. We shorten names to the first name and an initial. The legal basis is our legitimate interest in presenting our practice (Art. 6(1)(f) GDPR). If a review is yours and you do not want this, a short message is enough and we will remove it.",
        ],
      },
      {
        heading: "9. Why data may reach the USA",
        body: [
          "Our practice itself does not send patient data to the USA. However, the technical providers of this website (GitHub for hosting, Cloudflare and Google for chat and translation) are US companies or belong to one. When you open the website or use these features, the data named above may therefore be processed in the USA. If a provider is certified under the EU-US Data Privacy Framework, the transfer is based on the adequacy decision of the European Commission (Art. 45 GDPR). Otherwise the European Commission's standard contractual clauses apply (Art. 46 GDPR). The list of certified companies is available at https://www.dataprivacyframework.gov. On request, we will tell you which basis applies.",
        ],
      },
      {
        heading: "10. Your rights",
        body: [
          "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). You can withdraw consent at any time. Processing carried out until then remains lawful (Art. 7(3)). An informal message to the address above is enough.",
          "Right to object: where we process data on the basis of our legitimate interest, you can object at any time on grounds relating to your particular situation (Art. 21 GDPR).",
          "You can also lodge a complaint with a data protection supervisory authority. The one responsible for us is the Bavarian State Office for Data Protection Supervision (Bayerisches Landesamt für Datenschutzaufsicht, BayLDA), Promenade 18, 91522 Ansbach, Germany, https://www.lda.bayern.de",
        ],
      },
      {
        heading: "11. Further information",
        body: [
          "You are not obliged to provide us with data through the website. Without the technical access data, however, the pages cannot be opened. There is no automated decision-making, including profiling, under Art. 22 GDPR.",
          "This policy applies to the website. We inform you at the practice about data processing during treatment.",
          "As of December 2026. If the website changes, we will update this policy. The German version is authoritative.",
        ],
      },
    ],
  },
}
