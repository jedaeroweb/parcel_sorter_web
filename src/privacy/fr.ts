import type { PrivacyContent } from "./types";

const fr: PrivacyContent = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité du site web et des applications mobiles Package Sorting Puzzle.",
  effective: "Date d'entrée en vigueur : 8 décembre 2026",
  translationNote:
    "Ceci est une traduction de l'original coréen. En cas de divergence, la version coréenne prévaut.",
  intro: [
    "Jedaeroweb (ci-après « l'Exploitant ») accorde une grande importance aux données personnelles des utilisateurs de Package Sorting Puzzle (ci-après « le Service ») et respecte la législation applicable, notamment la loi coréenne sur la protection des informations personnelles.",
    "La présente politique de confidentialité s'applique au site web du Service ainsi qu'à ses applications mobiles iOS et Android.",
  ],
  sections: [
    {
      heading: "Article 1. Finalités du traitement",
      blocks: [
        { type: "p", text: "L'Exploitant traite les données personnelles aux fins suivantes :" },
        {
          type: "ol",
          items: [
            "Fournir et exploiter le service de jeu",
            "Enregistrer les scores et fournir le service de classement",
            "Prévenir les enregistrements de scores anormaux et les utilisations frauduleuses",
            "Analyser les statistiques d'utilisation et identifier les erreurs",
            "Assurer la sécurité du Service et réagir aux pannes",
            "Diffuser des publicités et exploiter les services publicitaires (en cas d'utilisation d'un SDK publicitaire)",
          ],
        },
        { type: "p", text: "L'Exploitant n'utilise pas les données personnelles à d'autres fins que celles énumérées ci-dessus." },
      ],
    },
    {
      heading: "Article 2. Données personnelles traitées",
      blocks: [
        { type: "p", text: "Le Service peut en principe être utilisé sans création de compte." },
        { type: "p", text: "Les informations suivantes peuvent être générées ou collectées lors de l'utilisation du Service :" },
        {
          type: "table",
          head: ["Catégorie", "Données collectées", "Finalité"],
          rows: [
            ["Données de jeu", "Identifiant de partie, score, historique de jeu", "Fourniture du classement et du service de jeu"],
            ["Identifiant anonyme", "Identifiant aléatoire généré pour l'utilisation du Service", "Distinction des utilisateurs et gestion des scores"],
            ["Données de connexion", "Adresse IP, date et heure d'accès, journaux de requêtes", "Sécurité et gestion des pannes"],
            ["Données de l'appareil et de l'environnement", "Système d'exploitation, type d'appareil, informations sur le navigateur", "Optimisation du Service et analyse des erreurs"],
            ["Données publicitaires", "Identifiant publicitaire et données d'interaction avec les publicités", "Diffusion de publicités (si le SDK concerné est utilisé)"],
          ],
        },
        { type: "p", text: "Les informations générées lors de l'utilisation du Service sont traitées pour la fourniture du Service et à des fins de sécurité." },
      ],
    },
    {
      heading: "Article 3. Durée de conservation",
      blocks: [
        { type: "p", text: "L'Exploitant détruit sans délai les données personnelles une fois la finalité du traitement atteinte." },
        {
          type: "ol",
          items: [
            "Scores et données de classement : pendant la durée nécessaire à la fourniture du service de classement",
            "Identifiants anonymes : pendant la durée nécessaire à la gestion des historiques de jeu et du classement",
            "Journaux d'accès au serveur : pendant la durée nécessaire à la sécurité et à la gestion des pannes",
            "Données publicitaires : pendant la durée prévue par la politique de confidentialité du fournisseur publicitaire concerné et la législation applicable",
          ],
        },
        { type: "p", text: "Toutefois, les informations dont la conservation est imposée par la loi sont conservées pendant la durée fixée par celle-ci." },
      ],
    },
    {
      heading: "Article 4. Communication à des tiers",
      blocks: [
        { type: "p", text: "En principe, l'Exploitant ne communique pas les données personnelles des utilisateurs à des tiers." },
        { type: "p", text: "Font exception les cas suivants :" },
        {
          type: "ol",
          items: [
            "Lorsque l'utilisateur y a préalablement consenti",
            "Lorsque la loi le prévoit expressément",
            "Lorsque les autorités d'enquête en font la demande conformément aux procédures et modalités prévues par la loi",
          ],
        },
      ],
    },
    {
      heading: "Article 5. Sous-traitance et services externes",
      blocks: [
        { type: "p", text: "L'Exploitant peut recourir à des services externes pour exploiter le Service." },
        {
          type: "table",
          head: ["Prestataire", "Finalité", "Données traitées"],
          rows: [
            ["Google LLC (en cas d'utilisation d'AdMob)", "Diffusion de publicités mobiles et mesure de leurs performances", "Identifiant publicitaire, informations sur l'appareil, adresse IP, données d'interaction publicitaire, etc."],
            ["Fournisseurs de serveurs et d'hébergement", "Stockage des données de jeu et exploitation du service API", "Données d'utilisation du Service, journaux d'accès, etc."],
          ],
        },
        { type: "p", text: "Le traitement des données personnelles par les services externes est soumis aux politiques de chaque prestataire et à la législation applicable." },
      ],
    },
    {
      heading: "Article 6. Transferts internationaux",
      blocks: [
        { type: "p", text: "Lorsque des services de prestataires étrangers tels que Google AdMob sont utilisés, les données personnelles peuvent être traitées ou transférées hors de la République de Corée." },
        { type: "p", text: "Si ces services sont effectivement utilisés, l'Exploitant fournira séparément les informations exigées par la loi, notamment le destinataire, le pays de destination, les données transférées, la finalité, le moment et les modalités du transfert ainsi que la durée de conservation." },
      ],
    },
    {
      heading: "Article 7. Procédures et méthodes de destruction",
      blocks: [
        { type: "p", text: "L'Exploitant détruit les données personnelles lorsque leur durée de conservation a expiré ou que la finalité du traitement a été atteinte." },
        {
          type: "ol",
          items: [
            "Fichiers électroniques : suppression par une méthode rendant toute récupération impossible",
            "Données en base : suppression des données concernées de la base de données",
            "Journaux et autres enregistrements : suppression à l'expiration de la durée de conservation prévue",
          ],
        },
      ],
    },
    {
      heading: "Article 8. Droits des utilisateurs et modalités d'exercice",
      blocks: [
        { type: "p", text: "Vous pouvez à tout moment exercer les droits suivants sur vos données personnelles :" },
        {
          type: "ol",
          items: [
            "Demande d'accès à vos données personnelles",
            "Demande de rectification de vos données personnelles",
            "Demande d'effacement de vos données personnelles",
            "Demande de suspension du traitement de vos données personnelles",
          ],
        },
        { type: "p", text: "Les demandes peuvent être adressées au contact indiqué ci-dessous ; l'Exploitant les traitera conformément à la législation applicable." },
      ],
    },
    {
      heading: "Article 9. Mesures de sécurité",
      blocks: [
        { type: "p", text: "L'Exploitant prend les mesures suivantes pour assurer la sécurité des données personnelles :" },
        {
          type: "ol",
          items: [
            "Gestion des droits d'accès aux données personnelles",
            "Contrôle des accès aux serveurs et aux bases de données",
            "Chiffrement des communications réseau (HTTPS)",
            "Gestion de la sécurité face aux accès et utilisations anormaux du Service",
            "Mises à jour de sécurité et maintenance des systèmes traitant des données personnelles",
          ],
        },
      ],
    },
    {
      heading: "Article 10. Cookies et dispositifs de collecte automatique",
      blocks: [
        { type: "p", text: "Le site web peut utiliser des cookies ou le stockage local du navigateur pour fournir le Service et maintenir votre environnement d'utilisation." },
        { type: "p", text: "Les cookies et le stockage local peuvent servir notamment à enregistrer les paramètres de jeu et à maintenir l'environnement d'utilisation." },
        { type: "p", text: "Vous pouvez refuser ou supprimer les cookies via les paramètres de votre navigateur. Certaines fonctionnalités du Service peuvent toutefois être limitées." },
      ],
    },
    {
      heading: "Article 11. Protection des données des enfants",
      blocks: [
        { type: "p", text: "L'Exploitant attache une grande importance à la protection des données personnelles des enfants." },
        { type: "p", text: "Lorsque la loi exige le consentement d'un parent ou tuteur, l'Exploitant suit les procédures prévues par la législation applicable." },
      ],
    },
    {
      heading: "Article 12. Responsable de la protection des données et contact",
      blocks: [
        { type: "p", text: "Les questions, réclamations et demandes de réparation relatives aux données personnelles peuvent être adressées au contact ci-dessous." },
        {
          type: "contact",
          items: [
            { label: "Exploitant", value: "Jedaeroweb" },
            { label: "Service", value: "Package Sorting Puzzle" },
            { label: "Site web", value: "https://sorter.jedaeroweb.co.kr/", kind: "url" },
            { label: "E-mail de contact (données personnelles)", kind: "email" },
          ],
        },
      ],
    },
    {
      heading: "Article 13. Modification de la présente politique",
      blocks: [
        { type: "p", text: "La présente politique de confidentialité peut être modifiée en fonction de l'évolution de la législation, du Service ou des politiques d'exploitation." },
        { type: "p", text: "Toute modification sera annoncée sur le site web." },
      ],
    },
  ],
};

export default fr;
