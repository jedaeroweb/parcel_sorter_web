import type { PrivacyContent } from "./types";

const de: PrivacyContent = {
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung für die Website und die mobilen Apps von Package Sorting Puzzle.",
  effective: "Gültig ab: 8. Dezember 2026",
  translationNote:
    "Dies ist eine Übersetzung des koreanischen Originals. Bei Abweichungen ist die koreanische Fassung maßgeblich.",
  intro: [
    "Jedaeroweb (nachfolgend „Betreiber“) legt großen Wert auf die personenbezogenen Daten der Nutzer von Package Sorting Puzzle (nachfolgend „Dienst“) und hält die geltenden Gesetze ein, insbesondere das koreanische Gesetz zum Schutz personenbezogener Daten (Personal Information Protection Act).",
    "Diese Datenschutzerklärung gilt für die Website des Dienstes sowie für die mobilen Apps für iOS und Android.",
  ],
  sections: [
    {
      heading: "Artikel 1. Zwecke der Verarbeitung",
      blocks: [
        { type: "p", text: "Der Betreiber verarbeitet personenbezogene Daten zu folgenden Zwecken:" },
        {
          type: "ol",
          items: [
            "Bereitstellung und Betrieb des Spieldienstes",
            "Speicherung von Spielständen und Bereitstellung der Rangliste",
            "Verhinderung manipulierter Punkteeinträge und missbräuchlicher Nutzung",
            "Auswertung von Nutzungsstatistiken und Fehleranalyse",
            "Gewährleistung der Sicherheit des Dienstes und Behebung von Störungen",
            "Ausspielung von Werbung und Betrieb von Werbediensten (bei Einsatz eines Werbe-SDK)",
          ],
        },
        { type: "p", text: "Der Betreiber verwendet personenbezogene Daten nicht für andere als die oben genannten Zwecke." },
      ],
    },
    {
      heading: "Artikel 2. Verarbeitete personenbezogene Daten",
      blocks: [
        { type: "p", text: "Der Dienst kann grundsätzlich ohne Registrierung genutzt werden." },
        { type: "p", text: "Bei der Nutzung des Dienstes können folgende Daten entstehen oder erhoben werden:" },
        {
          type: "table",
          head: ["Kategorie", "Erhobene Daten", "Zweck"],
          rows: [
            ["Spieldaten", "Spielkennung, Punktzahl, Spielverlauf", "Bereitstellung der Rangliste und des Spieldienstes"],
            ["Anonyme Kennung", "Für die Nutzung des Dienstes erzeugte zufällige Kennung", "Unterscheidung der Nutzer und Verwaltung der Punktzahlen"],
            ["Zugriffsdaten", "IP-Adresse, Zugriffszeitpunkt, Anfrageprotokolle", "Sicherheit und Störungsbehebung"],
            ["Geräte- und Umgebungsdaten", "Betriebssystem, Gerätetyp, Browserinformationen", "Optimierung des Dienstes und Fehleranalyse"],
            ["Werbebezogene Daten", "Werbe-ID und Daten zur Interaktion mit Werbung", "Ausspielung von Werbung (bei Einsatz des betreffenden SDK)"],
          ],
        },
        { type: "p", text: "Die bei der Nutzung des Dienstes entstehenden Daten werden zur Bereitstellung des Dienstes und zu Sicherheitszwecken verarbeitet." },
      ],
    },
    {
      heading: "Artikel 3. Speicherdauer",
      blocks: [
        { type: "p", text: "Der Betreiber löscht personenbezogene Daten unverzüglich, sobald der Zweck der Verarbeitung erreicht ist." },
        {
          type: "ol",
          items: [
            "Punktzahlen und Ranglistendaten: so lange, wie für die Bereitstellung der Rangliste erforderlich",
            "Anonyme Kennungen: so lange, wie für die Verwaltung von Spielverlauf und Rangliste erforderlich",
            "Server-Zugriffsprotokolle: so lange, wie für Sicherheit und Störungsbehebung erforderlich",
            "Werbebezogene Daten: für den Zeitraum gemäß der Datenschutzerklärung des jeweiligen Werbeanbieters und den geltenden Gesetzen",
          ],
        },
        { type: "p", text: "Daten, die aufgrund gesetzlicher Vorschriften für einen bestimmten Zeitraum aufbewahrt werden müssen, werden für die dort festgelegte Dauer gespeichert." },
      ],
    },
    {
      heading: "Artikel 4. Weitergabe an Dritte",
      blocks: [
        { type: "p", text: "Der Betreiber gibt personenbezogene Daten der Nutzer grundsätzlich nicht an Dritte weiter." },
        { type: "p", text: "Ausgenommen sind folgende Fälle:" },
        {
          type: "ol",
          items: [
            "Der Nutzer hat vorher eingewilligt",
            "Eine besondere gesetzliche Vorschrift sieht dies vor",
            "Ermittlungsbehörden fordern die Daten nach den gesetzlich vorgeschriebenen Verfahren und Methoden an",
          ],
        },
      ],
    },
    {
      heading: "Artikel 5. Auftragsverarbeitung und Nutzung externer Dienste",
      blocks: [
        { type: "p", text: "Der Betreiber kann für den Betrieb des Dienstes externe Dienste nutzen." },
        {
          type: "table",
          head: ["Anbieter", "Zweck", "Verarbeitete Daten"],
          rows: [
            ["Google LLC (bei Nutzung von AdMob)", "Ausspielung mobiler Werbung und Messung der Werbeleistung", "Werbe-ID, Geräteinformationen, IP-Adresse, Daten zur Interaktion mit Werbung u. a."],
            ["Server- und Hosting-Anbieter", "Speicherung von Spieldaten und Betrieb des API-Dienstes", "Nutzungsdaten, Zugriffsprotokolle u. a."],
          ],
        },
        { type: "p", text: "Die Verarbeitung personenbezogener Daten durch externe Dienste richtet sich nach den Richtlinien des jeweiligen Anbieters und den geltenden Gesetzen." },
      ],
    },
    {
      heading: "Artikel 6. Übermittlung ins Ausland",
      blocks: [
        { type: "p", text: "Bei der Nutzung von Diensten ausländischer Anbieter wie Google AdMob können personenbezogene Daten außerhalb der Republik Korea verarbeitet oder dorthin übermittelt werden." },
        { type: "p", text: "Werden solche Dienste tatsächlich genutzt, informiert der Betreiber gesondert über die gesetzlich vorgeschriebenen Angaben, etwa Empfänger, Zielland, übermittelte Daten, Zweck, Zeitpunkt und Art der Übermittlung sowie Speicherdauer." },
      ],
    },
    {
      heading: "Artikel 7. Verfahren und Methoden der Löschung",
      blocks: [
        { type: "p", text: "Der Betreiber löscht personenbezogene Daten, wenn die Speicherdauer abgelaufen oder der Zweck der Verarbeitung erreicht ist." },
        {
          type: "ol",
          items: [
            "Elektronische Dateien: Löschung auf eine Weise, die keine Wiederherstellung zulässt",
            "Datenbankeinträge: Entfernung der betreffenden Daten aus der Datenbank",
            "Protokolle und sonstige Aufzeichnungen: Löschung nach Ablauf der festgelegten Speicherdauer",
          ],
        },
      ],
    },
    {
      heading: "Artikel 8. Rechte der Nutzer und deren Ausübung",
      blocks: [
        { type: "p", text: "Sie können jederzeit folgende Rechte in Bezug auf Ihre personenbezogenen Daten ausüben:" },
        {
          type: "ol",
          items: [
            "Auskunft über Ihre personenbezogenen Daten",
            "Berichtigung Ihrer personenbezogenen Daten",
            "Löschung Ihrer personenbezogenen Daten",
            "Einschränkung der Verarbeitung Ihrer personenbezogenen Daten",
          ],
        },
        { type: "p", text: "Anfragen können über die unten genannte Datenschutz-Kontaktstelle gestellt werden; der Betreiber bearbeitet sie gemäß den geltenden Gesetzen." },
      ],
    },
    {
      heading: "Artikel 9. Sicherheitsmaßnahmen",
      blocks: [
        { type: "p", text: "Der Betreiber trifft folgende Maßnahmen, um personenbezogene Daten sicher zu verwalten:" },
        {
          type: "ol",
          items: [
            "Verwaltung der Zugriffsrechte auf personenbezogene Daten",
            "Zugriffskontrolle für Server und Datenbanken",
            "Verschlüsselung der Netzwerkkommunikation (HTTPS)",
            "Sicherheitsmanagement gegen unbefugte Zugriffe und missbräuchliche Nutzung",
            "Sicherheitsupdates und Wartung der Systeme, die personenbezogene Daten verarbeiten",
          ],
        },
      ],
    },
    {
      heading: "Artikel 10. Cookies und automatische Datenerfassung",
      blocks: [
        { type: "p", text: "Die Website kann Cookies oder den lokalen Speicher des Browsers verwenden, um den Dienst bereitzustellen und Ihre Nutzungsumgebung zu erhalten." },
        { type: "p", text: "Cookies und lokaler Speicher können etwa zum Speichern von Spieleinstellungen und zum Erhalt der Nutzungsumgebung verwendet werden." },
        { type: "p", text: "Sie können Cookies über die Einstellungen Ihres Browsers ablehnen oder löschen. Dadurch können jedoch einige Funktionen des Dienstes eingeschränkt sein." },
      ],
    },
    {
      heading: "Artikel 11. Schutz der Daten von Kindern",
      blocks: [
        { type: "p", text: "Der Betreiber legt großen Wert auf den Schutz personenbezogener Daten von Kindern." },
        { type: "p", text: "Ist nach dem Gesetz die Einwilligung eines Erziehungsberechtigten erforderlich, verfährt der Betreiber nach den gesetzlich vorgeschriebenen Verfahren." },
      ],
    },
    {
      heading: "Artikel 12. Datenschutzverantwortlicher und Kontakt",
      blocks: [
        { type: "p", text: "Anfragen, Beschwerden und Anträge auf Abhilfe im Zusammenhang mit personenbezogenen Daten können an die folgende Kontaktstelle gerichtet werden." },
        {
          type: "contact",
          items: [
            { label: "Betreiber", value: "Jedaeroweb" },
            { label: "Dienst", value: "Package Sorting Puzzle" },
            { label: "Website", value: "https://sorter.jedaeroweb.co.kr/", kind: "url" },
            { label: "Datenschutz-Kontakt (E-Mail)", kind: "email" },
          ],
        },
      ],
    },
    {
      heading: "Artikel 13. Änderungen dieser Datenschutzerklärung",
      blocks: [
        { type: "p", text: "Diese Datenschutzerklärung kann aufgrund von Änderungen der Gesetze, des Dienstes oder der Betriebsrichtlinien angepasst werden." },
        { type: "p", text: "Änderungen werden auf der Website bekannt gegeben." },
      ],
    },
  ],
};

export default de;
