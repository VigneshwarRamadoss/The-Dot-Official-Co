export type LegalPolicyKey = "privacy" | "terms" | "cookies";

export interface LegalTable {
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: LegalTable;
  closingParagraphs?: string[];
}

export interface LegalPolicyData {
  key: LegalPolicyKey;
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const LEGAL_POLICY_LINKS: Array<{
  key: LegalPolicyKey;
  label: string;
  shortLabel: string;
  href: string;
}> = [
  {
    key: "privacy",
    label: "Privacy Policy",
    shortLabel: "Privacy",
    href: "/privacy-policy",
  },
  {
    key: "terms",
    label: "Terms & Conditions",
    shortLabel: "Terms",
    href: "/terms-and-conditions",
  },
  {
    key: "cookies",
    label: "Cookie Policy",
    shortLabel: "Cookies",
    href: "/cookie-policy",
  },
];

export const PRIVACY_POLICY_DATA: LegalPolicyData = {
  key: "privacy",
  title: "Privacy Policy",
  lastUpdated: "December 11, 2026",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      paragraphs: [
        "Welcome to The Dot. The Dot is a creative and technology agency based in Chennai, Tamil Nadu, India. We provide website and mobile application development, custom software solutions, content creation, photography, videography and digital marketing services. We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store and protect your information when you visit our website, submit an enquiry or communicate with us regarding our services. Website: https://thedotco.in.",
      ],
    },
    {
      id: "information-we-collect",
      heading: "2. Information We Collect",
      table: {
        caption: "Categories of information collected by The Dot",
        columns: ["Information category", "Information collected"],
        rows: [
          [
            "Personal information",
            "Full name, email address and phone number.",
          ],
          [
            "Business information",
            "Company or organisation name, business website or social media links, industry or business category and professional designation, if provided.",
          ],
          [
            "Project information",
            "Services of interest, project requirements and descriptions, budget expectations if provided, and reference images, documents or attachments voluntarily shared with us.",
          ],
          [
            "Technical information",
            "Basic information necessary for website operation, security and troubleshooting, which may include browser type and version, device information, operating system, IP address, server logs and error logs.",
          ],
        ],
      },
    },
    {
      id: "how-we-collect-information",
      heading: "3. How We Collect Information",
      bullets: [
        "Contact and project enquiry forms on our website.",
        "Direct email communications and phone conversations.",
        "Social media interactions.",
        "Information voluntarily shared during meetings and project discussions.",
      ],
      closingParagraphs: [
        "We do not currently use WhatsApp as an official website enquiry submission channel.",
      ],
    },
    {
      id: "how-we-use-your-information",
      heading: "4. How We Use Your Information",
      bullets: [
        "Responding to enquiries and service requests.",
        "Understanding project requirements and preparing quotations, proposals and estimates.",
        "Communicating about potential and ongoing projects.",
        "Delivering our creative, technology and digital services and providing customer support.",
        "Maintaining business correspondence and records, improving our website and services, and meeting applicable legal and regulatory requirements.",
      ],
      closingParagraphs: [
        "We do not currently conduct promotional email or WhatsApp marketing campaigns using website enquiry information. If we introduce marketing communications in the future, we will provide an appropriate opportunity to opt in.",
      ],
    },
    {
      id: "how-we-store-your-information",
      heading: "5. How We Store Your Information",
      paragraphs: [
        "Currently, information submitted through our website enquiry process is handled through business email communication. Enquiry details may be stored in our business email account and associated email service infrastructure, including applicable archives and backups. We do not currently maintain a separate customer enquiry database for this website enquiry process. We take reasonable measures to restrict access to business communications and protect the information shared with us.",
      ],
    },
    {
      id: "sharing-of-information",
      heading: "6. Sharing of Information",
      paragraphs: [
        "The Dot does not sell, rent or trade your personal information. We may share relevant information with trusted service providers where necessary, including email and communication service providers, website hosting and infrastructure providers, technical support providers and professional advisers. We may also disclose information to government authorities or law enforcement agencies when required by applicable law. Such sharing will be limited to what is reasonably necessary for the relevant purpose.",
      ],
    },
    {
      id: "cookies-and-website-tracking",
      heading: "7. Cookies and Website Tracking",
      paragraphs: [
        "Our website may use essential cookies or similar technologies required for basic functionality, security and performance. We do not currently intentionally use third-party analytics platforms to track visitor behaviour. We may introduce analytics and other website improvement technologies in the future. If we do, we will update this Privacy Policy and provide appropriate notices and consent options where required. For further information, please refer to our Cookie Policy.",
      ],
    },
    {
      id: "data-security",
      heading: "8. Data Security",
      paragraphs: [
        "We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse. These measures may include restricting access to business email accounts, using appropriate account security measures, maintaining secure website infrastructure and taking reasonable precautions when handling client information. However, no electronic transmission or storage system can be guaranteed to be completely secure.",
      ],
    },
    {
      id: "data-retention",
      heading: "9. Data Retention",
      paragraphs: [
        "We retain personal information only for as long as reasonably necessary to respond to enquiries, manage business communications, handle project discussions and client relationships, maintain business and financial records, and fulfil applicable legal obligations. When information is no longer required, we will take appropriate steps to delete or anonymise it, subject to applicable retention requirements.",
      ],
    },
    {
      id: "your-privacy-rights",
      heading: "10. Your Privacy Rights",
      paragraphs: ["Subject to applicable laws, you may have the right to:"],
      bullets: [
        "Request information about how your personal information is handled.",
        "Request access to your personal information.",
        "Request correction of inaccurate information.",
        "Request deletion where applicable.",
        "Withdraw consent where processing is based on consent.",
        "Raise concerns or complaints about the handling of your information.",
      ],
      closingParagraphs: [
        "To exercise these rights, please contact us through our official email address. We will review and respond to requests in accordance with applicable laws.",
      ],
    },
    {
      id: "third-party-websites",
      heading: "11. Third-Party Websites",
      paragraphs: [
        "Our website may contain links to external websites and platforms, including Instagram, LinkedIn and other third-party services. These websites operate independently and have their own privacy policies and data-handling practices. The Dot is not responsible for the privacy practices, content or security of external websites. We encourage visitors to review the privacy policies of third-party websites before sharing personal information.",
      ],
    },
    {
      id: "changes-to-this-privacy-policy",
      heading: "12. Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy to reflect changes in our business operations, website features, technology or applicable legal requirements. Any updated version will be published on this page with a revised Last Updated date. We encourage visitors to review this page periodically.",
      ],
    },
    {
      id: "contact-information",
      heading: "13. Contact Information",
      paragraphs: [
        "For questions, concerns, privacy-related requests or complaints regarding this policy, please contact The Dot at admin@thedot.in. Website: https://thedotco.in. Location: Chennai, Tamil Nadu, India.",
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS_DATA: LegalPolicyData = {
  key: "terms",
  title: "Terms & Conditions",
  lastUpdated: "December 11, 2026",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      paragraphs: [
        "Welcome to The Dot. These Terms & Conditions govern your access to and use of https://thedotco.in and the services provided by The Dot. The Dot is a creative and technology agency based in Chennai, Tamil Nadu, India, offering website and mobile application development, custom software solutions, UI/UX design, content creation, photography, videography and digital marketing services. By accessing our website or engaging with our services, you agree to these Terms & Conditions. If you do not agree with these terms, please discontinue using our website.",
      ],
    },
    {
      id: "use-of-our-website",
      heading: "2. Use of Our Website",
      bullets: [
        "Use our website only for lawful purposes.",
        "Do not use the website for fraudulent or unlawful activities, attempt to gain unauthorised access to our website or systems, interfere with website functionality or security, upload malicious software or harmful code, copy or reproduce website content without appropriate permission, or use the website in a manner that may harm The Dot or its reputation.",
        "We reserve the right to restrict access to our website where misuse or suspicious activity is identified.",
      ],
    },
    {
      id: "our-services",
      heading: "3. Our Services",
      paragraphs: [
        "The Dot provides creative, digital and technology-related services based on individual client requirements. Services may include website and mobile application development, e-commerce development, custom software, business automation, dashboards and admin panels, API and system integrations, UI/UX design, content creation, photography, videography, video editing, creative design, branding support, social media management, digital marketing and search engine optimisation. The exact scope, deliverables and availability of services will be confirmed separately for each project.",
      ],
    },
    {
      id: "project-enquiries-and-quotations",
      heading: "4. Project Enquiries and Quotations",
      paragraphs: [
        "Submitting an enquiry through our website does not automatically create a client relationship or guarantee acceptance of a project. After receiving an enquiry, The Dot may contact you to understand your requirements and discuss the proposed work. Quotations and proposals may specify project scope, deliverables, estimated timelines, pricing and applicable taxes, payment terms and other project-specific conditions. A project will be considered confirmed only after the applicable acceptance and payment requirements have been fulfilled.",
      ],
    },
    {
      id: "pricing-and-payments",
      heading: "5. Pricing and Payments",
      bullets: [
        "All service prices will be communicated through individual quotations or proposals.",
        "Prices may vary depending on project complexity and requirements.",
        "Applicable taxes will be communicated in the quotation or invoice.",
        "Advance payments may be required before project commencement, and milestone-based payments may apply.",
        "Additional requirements outside the agreed scope may involve additional charges.",
        "The client is responsible for making payments according to the agreed payment schedule.",
      ],
    },
    {
      id: "project-scope-and-revisions",
      heading: "6. Project Scope and Revisions",
      paragraphs: [
        "Each project will have an agreed scope of work. The Dot will make reasonable efforts to deliver the agreed services and deliverables. Additional features, changes or requirements outside the original scope may require a revised quotation, additional payment or changes to the delivery timeline. The number of revisions and the revision process will be specified in the relevant project proposal or agreement.",
      ],
    },
    {
      id: "client-responsibilities",
      heading: "7. Client Responsibilities",
      bullets: [
        "Provide accurate project information and supply required content, images, documents and materials.",
        "Provide timely feedback and approvals.",
        "Ensure that supplied materials do not violate third-party rights.",
        "Make payments according to the agreed terms.",
        "Provide access to necessary accounts, platforms or systems where required.",
        "Delays in receiving required materials, approvals or information may affect project delivery timelines.",
      ],
    },
    {
      id: "intellectual-property-rights",
      heading: "8. Intellectual Property Rights",
      paragraphs: [
        "All original content, designs, code, graphics, creative materials and other intellectual property created by The Dot remain the property of The Dot until ownership or usage rights are transferred under the applicable project agreement. Third-party software, frameworks, fonts, stock images, plugins and other licensed materials remain subject to their respective licence terms. Clients may not reproduce, distribute, resell or commercially exploit The Dot's proprietary materials without appropriate written permission. Ownership and usage rights for completed project deliverables will be governed by the relevant quotation, agreement or written arrangement.",
      ],
    },
    {
      id: "confidentiality",
      heading: "9. Confidentiality",
      paragraphs: [
        "Both parties should take reasonable steps to protect confidential information shared during project discussions and service delivery. Confidential information may include business strategies, technical information, project documents, credentials and access details, unpublished creative materials, and commercial and financial information. Confidential information should not be disclosed to unauthorised third parties except where legally required or otherwise agreed in writing.",
      ],
    },
    {
      id: "third-party-services",
      heading: "10. Third-Party Services",
      paragraphs: [
        "Some projects may require third-party platforms, tools, software or service providers, including hosting providers, domain registrars, payment gateways, cloud infrastructure, external APIs, social media platforms, licensed software and plugins. The availability, performance, pricing and policies of these services are controlled by their respective providers. The Dot is not responsible for service interruptions, policy changes or failures caused by third-party providers outside its reasonable control.",
      ],
    },
    {
      id: "service-availability-and-results",
      heading: "11. Service Availability and Results",
      paragraphs: [
        "The Dot will make reasonable efforts to provide services professionally and within agreed timelines. However, we do not guarantee specific business results, sales figures, website traffic, search engine rankings, advertising performance or audience engagement. Results may depend on factors outside our control, including market conditions, competition, platform algorithms and client participation.",
      ],
    },
    {
      id: "cancellation-and-refunds",
      heading: "12. Cancellation and Refunds",
      paragraphs: [
        "Project cancellation, postponement and refund arrangements will be governed by the applicable quotation, project agreement or written payment terms. Advance payments may cover planning, resource allocation, production preparation or work already completed. Any applicable refund will be assessed based on the agreed terms, services performed and applicable laws. Please contact us before confirming a project if you have questions about cancellation or refund arrangements.",
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "13. Limitation of Liability",
      paragraphs: [
        "To the extent permitted by applicable law, The Dot will not be liable for indirect, incidental or consequential losses arising from the use of our website or services. Nothing in these Terms & Conditions excludes liability that cannot legally be excluded under applicable law. Project-specific liability and responsibility arrangements may be separately documented in the relevant agreement.",
      ],
    },
    {
      id: "website-content-and-accuracy",
      heading: "14. Website Content and Accuracy",
      paragraphs: [
        "We make reasonable efforts to ensure that information on our website is accurate and updated. However, service descriptions, project examples, prices and other website content may change without prior notice. Website content is provided for general information and should not be treated as a binding service quotation unless expressly confirmed in writing.",
      ],
    },
    {
      id: "suspension-or-termination",
      heading: "15. Suspension or Termination",
      paragraphs: [
        "We reserve the right to suspend or restrict access to our website where we identify unlawful activities, misuse, security risks or violations of these terms. Project termination will be handled according to the relevant project agreement or written arrangement.",
      ],
    },
    {
      id: "changes-to-these-terms",
      heading: "16. Changes to These Terms",
      paragraphs: [
        "We may revise these Terms & Conditions from time to time to reflect changes in our services, website operations or applicable laws. Updated terms will be published on this page with a revised Last Updated date. Continued use of our website after updates are published constitutes acceptance of the revised terms to the extent permitted by applicable law.",
      ],
    },
    {
      id: "governing-law-and-jurisdiction",
      heading: "17. Governing Law and Jurisdiction",
      paragraphs: [
        "These Terms & Conditions shall be governed by the laws of India. Subject to applicable law, disputes relating to these terms shall be subject to the jurisdiction of the competent courts in Chennai, Tamil Nadu, India.",
      ],
    },
    {
      id: "contact-information",
      heading: "18. Contact Information",
      paragraphs: [
        "For questions regarding these Terms & Conditions, please contact The Dot at admin@thedot.in. Website: https://thedotco.in. Location: Chennai, Tamil Nadu, India.",
      ],
    },
  ],
};

export const COOKIE_POLICY_DATA: LegalPolicyData = {
  key: "cookies",
  title: "Cookie Policy",
  lastUpdated: "December 11, 2026",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      paragraphs: [
        "Welcome to The Dot. This Cookie Policy explains how cookies and similar technologies may be used on https://thedotco.in. We believe in being transparent about how our website operates and how information may be collected through cookies and other tracking technologies. This policy should be read together with our Privacy Policy.",
      ],
    },
    {
      id: "what-are-cookies",
      heading: "2. What Are Cookies?",
      paragraphs: [
        "Cookies are small text files stored on your device when you visit a website. They help websites function properly, remember certain preferences and understand how visitors interact with website pages. Cookies may be temporary or persistent. Session cookies are generally removed when you close your browser. Persistent cookies remain on your device for a specified period or until you delete them.",
      ],
    },
    {
      id: "types-of-cookies",
      heading: "3. Types of Cookies",
      table: {
        caption: "Cookie classifications and current usage disclosure",
        columns: ["Cookie category", "Purpose", "Current usage"],
        rows: [
          [
            "Essential",
            "Necessary for basic website functionality, security and navigation. They may support website functionality, security and fraud prevention, form submission, session management and basic technical operations.",
            "May be used where necessary for basic website operation, security and performance.",
          ],
          [
            "Performance and analytics",
            "May help understand website traffic, popular pages, visitor interactions, website performance and technical errors.",
            "Not currently intentionally used. The Dot does not currently intentionally use third-party analytics platforms; analytics may be introduced in the future with appropriate notice and consent options where required.",
          ],
          [
            "Functional",
            "May remember user preferences and improve website usability, such as interface preferences or settings.",
            "May be used if interface preference or usability storage is implemented.",
          ],
          [
            "Advertising and marketing",
            "May be used to understand advertising effectiveness or support relevant promotional campaigns.",
            "Not currently used for promotional tracking.",
          ],
        ],
      },
    },
    {
      id: "how-we-currently-use-cookies",
      heading: "4. How We Currently Use Cookies",
      paragraphs: [
        "At present, The Dot does not intentionally use third-party analytics or advertising tracking platforms. Our website may use essential cookies or similar technologies necessary for basic operation, security and performance. The exact cookies used may depend on the website infrastructure, hosting configuration and technologies implemented. We will update this policy when additional cookie or tracking technologies are introduced.",
      ],
    },
    {
      id: "third-party-cookies",
      heading: "5. Third-Party Cookies",
      paragraphs: [
        "Certain third-party services integrated into our website may place cookies or use similar technologies on your device. These services may include external media, embedded content, hosting infrastructure or other integrated tools. Such third parties operate under their own privacy and cookie policies. The Dot does not control the cookie practices of independent third-party services.",
      ],
    },
    {
      id: "managing-cookies",
      heading: "6. Managing Cookies",
      bullets: [
        "You can manage or delete cookies through your web browser settings.",
        "Most browsers allow you to view stored cookies, delete existing cookies, block certain cookies, restrict third-party cookies and receive notifications when cookies are stored.",
        "Disabling essential cookies may affect certain website features or functionality.",
        "Where required, The Dot will provide an appropriate cookie consent mechanism for non-essential cookies and tracking technologies.",
      ],
    },
    {
      id: "future-use-of-analytics",
      heading: "7. Future Use of Analytics",
      paragraphs: [
        "We may introduce analytics platforms in the future to better understand website traffic, visitor behaviour and website performance. If analytics services are implemented, this policy will be updated to identify relevant technologies and explain their purpose. We will also implement appropriate notice and consent mechanisms where required by applicable laws.",
      ],
    },
    {
      id: "changes-to-this-cookie-policy",
      heading: "8. Changes to This Cookie Policy",
      paragraphs: [
        "We may update this Cookie Policy to reflect changes in our website functionality, cookie usage, third-party integrations or applicable legal requirements. Any changes will be published on this page with an updated Last Updated date. We encourage visitors to review this policy periodically.",
      ],
    },
    {
      id: "contact-information",
      heading: "9. Contact Information",
      paragraphs: [
        "If you have any questions or concerns regarding our use of cookies or similar technologies, please contact The Dot at admin@thedot.in. Website: https://thedotco.in. Location: Chennai, Tamil Nadu, India.",
      ],
    },
  ],
};
