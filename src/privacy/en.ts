import type { PrivacyContent } from "./types";

const en: PrivacyContent = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Package Sorting Puzzle website and mobile applications.",
  effective: "Effective date: December 8, 2026",
  translationNote:
    "This is a translation of the Korean original. In case of any discrepancy, the Korean version prevails.",
  intro: [
    "Jedaeroweb (the \"Operator\") values the personal information of users of Package Sorting Puzzle (the \"Service\") and complies with applicable laws, including the Personal Information Protection Act of the Republic of Korea.",
    "This Privacy Policy applies to the Service's website and its iOS and Android mobile applications.",
  ],
  sections: [
    {
      heading: "Article 1. Purposes of Processing",
      blocks: [
        { type: "p", text: "The Operator processes personal information for the following purposes:" },
        {
          type: "ol",
          items: [
            "Providing and operating the game service",
            "Storing game scores and providing the ranking service",
            "Preventing abnormal score submissions and fraudulent use",
            "Analyzing service usage statistics and identifying errors",
            "Maintaining service security and responding to outages",
            "Serving ads and operating advertising services (when an ad SDK is used)",
          ],
        },
        { type: "p", text: "The Operator does not use personal information for any purpose other than those listed above." },
      ],
    },
    {
      heading: "Article 2. Personal Information Processed",
      blocks: [
        { type: "p", text: "The Service can generally be used without creating an account." },
        { type: "p", text: "The following information may be generated or collected while you use the Service:" },
        {
          type: "table",
          head: ["Category", "Items", "Purpose"],
          rows: [
            ["Game usage data", "Game identifier, score, game records", "Providing rankings and the game service"],
            ["Anonymous identifier", "Random identifier generated to use the Service", "Distinguishing users and managing scores"],
            ["Access data", "IP address, access time, request logs", "Security and outage response"],
            ["Device and environment data", "Operating system, device type, browser information", "Service optimization and error analysis"],
            ["Advertising data", "Advertising identifier and ad interaction data", "Serving ads (when the relevant SDK is used)"],
          ],
        },
        { type: "p", text: "Information generated while using the Service is processed for service provision and security purposes." },
      ],
    },
    {
      heading: "Article 3. Retention Period",
      blocks: [
        { type: "p", text: "The Operator destroys personal information without delay once the purpose of processing has been achieved." },
        {
          type: "ol",
          items: [
            "Game scores and ranking data: for as long as needed to provide the ranking service",
            "Anonymous identifiers: for as long as needed to manage game records and rankings",
            "Server access logs: for as long as needed for security and outage response",
            "Advertising data: for the period set by the relevant ad provider's privacy policy and applicable laws",
          ],
        },
        { type: "p", text: "However, information that must be kept for a certain period under applicable laws is retained for the period those laws specify." },
      ],
    },
    {
      heading: "Article 4. Provision to Third Parties",
      blocks: [
        { type: "p", text: "As a rule, the Operator does not provide users' personal information to third parties." },
        { type: "p", text: "The following cases are exceptions:" },
        {
          type: "ol",
          items: [
            "When the user has given prior consent",
            "When specifically required by law",
            "When requested by investigative authorities in accordance with procedures and methods prescribed by law",
          ],
        },
      ],
    },
    {
      heading: "Article 5. Outsourcing and Use of External Services",
      blocks: [
        { type: "p", text: "The Operator may use external services to operate the Service." },
        {
          type: "table",
          head: ["Provider", "Purpose", "Information processed"],
          rows: [
            ["Google LLC (when AdMob is used)", "Serving mobile ads and measuring ad performance", "Advertising identifier, device information, IP address, ad interaction data, etc."],
            ["Server and hosting providers", "Storing game data and operating the API service", "Service usage data, access logs, etc."],
          ],
        },
        { type: "p", text: "Personal information processed through external services is subject to each provider's policies and applicable laws." },
      ],
    },
    {
      heading: "Article 6. International Transfers",
      blocks: [
        { type: "p", text: "When services of overseas providers such as Google AdMob are used, personal information may be processed or transferred outside the Republic of Korea." },
        { type: "p", text: "If such services are actually used, the Operator will separately provide the information required by law, including the recipient, destination country, items transferred, purpose, timing and method of transfer, and retention period." },
      ],
    },
    {
      heading: "Article 7. Destruction Procedures and Methods",
      blocks: [
        { type: "p", text: "The Operator destroys personal information when its retention period has expired or the purpose of processing has been achieved." },
        {
          type: "ol",
          items: [
            "Electronic files: deleted in a way that cannot be recovered",
            "Database records: the relevant data is removed from the database",
            "Logs and other records: deleted after the set retention period",
          ],
        },
      ],
    },
    {
      heading: "Article 8. Your Rights and How to Exercise Them",
      blocks: [
        { type: "p", text: "You may exercise the following rights regarding your personal information at any time:" },
        {
          type: "ol",
          items: [
            "Request access to your personal information",
            "Request correction of your personal information",
            "Request deletion of your personal information",
            "Request suspension of processing of your personal information",
          ],
        },
        { type: "p", text: "Requests can be submitted through the privacy contact below, and the Operator will handle them in accordance with applicable laws." },
      ],
    },
    {
      heading: "Article 9. Security Measures",
      blocks: [
        { type: "p", text: "The Operator takes the following measures to keep personal information secure:" },
        {
          type: "ol",
          items: [
            "Managing access rights to personal information",
            "Controlling access to servers and databases",
            "Encrypting network communications (HTTPS)",
            "Security management against abnormal access and use of the Service",
            "Security updates and maintenance of systems handling personal information",
          ],
        },
      ],
    },
    {
      heading: "Article 10. Cookies and Automatic Collection",
      blocks: [
        { type: "p", text: "The website may use cookies or the browser's local storage to provide the Service and maintain your usage environment." },
        { type: "p", text: "Cookies and local storage may be used for purposes such as saving game settings and maintaining your usage environment." },
        { type: "p", text: "You can refuse or delete cookies through your web browser settings. However, some features of the Service may be limited." },
      ],
    },
    {
      heading: "Article 11. Children's Privacy",
      blocks: [
        { type: "p", text: "The Operator takes the protection of children's personal information seriously." },
        { type: "p", text: "Where parental or guardian consent is required by law, the Operator follows the procedures set out in applicable laws." },
      ],
    },
    {
      heading: "Article 12. Privacy Officer and Contact",
      blocks: [
        { type: "p", text: "Inquiries, complaints and requests for remedies regarding personal information can be submitted to the contact below." },
        {
          type: "contact",
          items: [
            { label: "Operator", value: "Jedaeroweb" },
            { label: "Service", value: "Package Sorting Puzzle" },
            { label: "Website", value: "https://sorter.jedaeroweb.co.kr/", kind: "url" },
            { label: "Privacy contact email", kind: "email" },
          ],
        },
      ],
    },
    {
      heading: "Article 13. Changes to This Policy",
      blocks: [
        { type: "p", text: "This Privacy Policy may be revised in response to changes in laws, the Service, or operating policies." },
        { type: "p", text: "Any changes to this Privacy Policy will be announced on the website." },
      ],
    },
  ],
};

export default en;
