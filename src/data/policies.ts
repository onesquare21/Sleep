import { BRAND } from './brand';

export interface PolicySection {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
}

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: '01. Introduction',
    body: [
      `This Privacy Policy explains how ${BRAND.name} ("we," "us," or "our") collects, uses, stores, and shares information when you visit our website or interact with our online catalog. Editable placeholders indicate details that must be confirmed by legal counsel before live launch.`,
      'Important Notice: This website design does not claim HIPAA compliance or covered-entity status unless formally audited, verified, and documented by legal and compliance advisors.',
    ],
  },
  {
    id: 'information-collected',
    title: '02. Information We Collect',
    body: ['Depending on how you use the website, we may collect information you voluntarily provide and standard technical data generated during browsing.'],
  },
  {
    id: 'personal-information',
    title: '03. Personal Information',
    body: ['May include your full name, email address, phone number, billing address, shipping address, and account login credentials when you register or submit an inquiry.'],
  },
  {
    id: 'order-information',
    title: '04. Order Information',
    body: ['Details regarding products viewed, added to your cart, ordered, returned, or exchanged, along with prescription documentation workflow status where applicable. [Confirm exact prescription storage method and retention vendor.]'],
  },
  {
    id: 'payment-information',
    title: '05. Payment Information',
    body: ['[Editable Placeholder: Payment card details are intended to be processed directly by PCI-compliant third-party payment processors (e.g., Stripe, PayPal, or Authorize.Net once verified and activated). We do not store full payment card numbers on our own servers.]'],
  },
  {
    id: 'usage-data',
    title: '06. Website Usage Data',
    body: ['Standard technical information such as browser type, device type, pages visited, referring URLs, and approximate geographic region used to maintain site performance and security.'],
  },
  {
    id: 'cookies',
    title: '07. Cookies and Tracking Technologies',
    body: ['We use essential browser storage and may use cookies for cart persistence, preference memory, and site analytics. [Confirm cookie banner, analytics tools, and opt-out mechanism prior to launch.]'],
  },
  {
    id: 'how-we-use',
    title: '08. How We Use Information',
    bullets: [
      'Respond to product questions and customer support inquiries.',
      'Process and fulfill confirmed orders and coordinate shipping.',
      'Verify prescription requirements where applicable under U.S. regulations.',
      'Improve catalog clarity, accessibility, and website reliability.',
      'Meet legal, accounting, and tax record-keeping obligations.',
    ],
    body: ['We use collected information strictly for legitimate retail and customer service operations:'],
  },
  {
    id: 'payment-processing',
    title: '09. Payment Processing',
    body: ['[Insert final verified payment processor names, links to their privacy policies, and transaction security disclosures once payment gateways are activated.]'],
  },
  {
    id: 'information-sharing',
    title: '10. Information Sharing',
    body: ['We do not sell personal information to unrelated third parties. Information may be shared only with service providers needed to operate the store, shipping carriers, authorized clinical verification partners (when applicable), or legal authorities when required by law.'],
  },
  {
    id: 'third-party-services',
    title: '11. Third-Party Services',
    body: ['[Editable Placeholder: List hosting provider, ecommerce platform (e.g., WordPress/WooCommerce), email service, analytics provider, and support desk software here.]'],
  },
  {
    id: 'data-security',
    title: '12. Data Security',
    body: ['We intend to employ commercially reasonable administrative, technical, and physical safeguards (such as HTTPS encryption) to protect information. No online transmission or storage method is guaranteed to be 100% secure.'],
  },
  {
    id: 'data-retention',
    title: '13. Data Retention',
    body: ['[Editable Placeholder: Specify exact retention periods for order records, customer accounts, support messages, and any prescription documents in compliance with federal and state law.]'],
  },
  {
    id: 'privacy-rights',
    title: '14. Customer Privacy Rights',
    body: ['Depending on your state of residence, you may request access to, correction of, or deletion of personal information we maintain, subject to legal retention exceptions.'],
  },
  {
    id: 'state-laws',
    title: '15. Applicable State Privacy Laws',
    body: ['[Editable Placeholder: Add state-specific disclosures (such as CCPA/CPRA, Virginia, Colorado, Texas, or other applicable U.S. state privacy notices) as confirmed by legal counsel based on operational scope.]'],
  },
  {
    id: 'childrens-privacy',
    title: '16. Children\'s Privacy',
    body: ['This website is intended for adult shoppers in the United States and is not directed to children under 13. We do not knowingly collect personal information from children under 13.'],
  },
  {
    id: 'policy-updates',
    title: '17. Policy Updates',
    body: ['We may revise this Privacy Policy periodically as store operations evolve. Material updates will be reflected by an updated revision date at the top of this page.'],
  },
  {
    id: 'contact',
    title: '18. Contact Information',
    body: [
      `Privacy Inquiries Email: ${BRAND.placeholders.email}`,
      `Phone: ${BRAND.placeholders.phone}`,
      `Mailing Address: ${BRAND.placeholders.address}`,
    ],
  },
];

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: '01. Introduction',
    body: [`Welcome to ${BRAND.name}. By accessing or using this website, you agree to these Terms & Conditions. Unconfirmed terms are marked as editable placeholders for attorney review prior to launch.`],
  },
  {
    id: 'website-use',
    title: '02. Website Use',
    body: ['You agree to use this website solely for lawful personal shopping and informational purposes, without attempting to disrupt website functionality or scrape catalog data.'],
  },
  {
    id: 'eligibility',
    title: '03. Eligibility',
    body: ['You must be at least 18 years old and legally able to enter binding agreements within the United States to purchase equipment through the final store.'],
  },
  {
    id: 'user-accounts',
    title: '04. User Accounts',
    body: ['Account holders are responsible for keeping login credentials confidential and updating accurate billing, shipping, and contact information.'],
  },
  {
    id: 'product-information',
    title: '05. Product Information',
    body: ['We strive for accurate product descriptions, compatibility notes, and imagery. Specifications and contents shown in this design preview contain placeholders that must be verified against official manufacturer documentation prior to sale.'],
  },
  {
    id: 'pricing-availability',
    title: '06. Pricing and Availability',
    body: ['All prices are displayed in U.S. Dollars (USD) once confirmed. We reserve the right to correct typographical errors, adjust pricing, or discontinue items before order acceptance.'],
  },
  {
    id: 'orders-acceptance',
    title: '07. Orders and Acceptance',
    body: ['Submitting an order request does not guarantee acceptance. Orders may be held or canceled pending payment authorization, stock verification, or valid prescription confirmation where required.'],
  },
  {
    id: 'payment-terms',
    title: '08. Payment Terms',
    body: ['[Editable Placeholder: Specify accepted payment methods, authorization timing, sales tax collection rules, and billing policies once payment gateways are live.]'],
  },
  {
    id: 'shipping',
    title: '09. Shipping',
    body: ['Order processing, carriers, and delivery timelines are detailed on our Shipping Policy page.'],
  },
  {
    id: 'returns-refunds',
    title: '10. Returns and Refunds',
    body: ['Return eligibility, hygiene restrictions, and refund procedures are governed by our Return & Refund Policy page.'],
  },
  {
    id: 'prescription-requirements',
    title: '11. Prescription Requirements',
    body: ['Certain products—including CPAP machines, APAP machines, BiPAP machines, select mask kits, and oxygen concentrators—require a valid prescription from a licensed U.S. healthcare provider under applicable regulations. Orders missing valid verification will not ship until resolved.'],
  },
  {
    id: 'product-use-safety',
    title: '12. Product Use and Safety',
    body: ['Information on this website is educational only and does not constitute individualized medical advice, diagnosis, or treatment. Always follow your prescribing clinician\'s instructions and the manufacturer\'s official operating manual.'],
  },
  {
    id: 'intellectual-property',
    title: '13. Intellectual Property',
    body: [`The ${BRAND.name} brand name, official logo, layout design, and original text belong to ${BRAND.name}. Third-party trademarks and manufacturer product names belong to their respective owners.`],
  },
  {
    id: 'third-party-links',
    title: '14. Third-Party Links',
    body: ['Our website may link to manufacturer manuals or external resources for convenience. We are not responsible for external website content or privacy practices.'],
  },
  {
    id: 'limitation-liability',
    title: '15. Limitation of Liability',
    body: ['[Editable Placeholder: Insert jurisdiction-appropriate limitation of liability and damage cap language drafted by qualified legal counsel.]'],
  },
  {
    id: 'disclaimers',
    title: '16. Disclaimers',
    body: ['Except as expressly stated by an applicable manufacturer warranty, website content is provided on an "as is" basis pending formal legal review of implied warranty disclaimers.'],
  },
  {
    id: 'governing-law',
    title: '17. Applicable Governing Law',
    body: [`[Editable Placeholder: These Terms are governed by the laws of ${BRAND.placeholders.governingState}, United States, without regard to conflict-of-law principles. Confirm venue and arbitration provisions with counsel.]`],
  },
  {
    id: 'changes',
    title: '18. Changes to Terms',
    body: ['We may update these Terms from time to time. Continued use of the website after updates constitutes acceptance of the revised Terms.'],
  },
  {
    id: 'contact',
    title: '19. Contact Information',
    body: [
      `Legal & Support Email: ${BRAND.placeholders.email}`,
      `Phone: ${BRAND.placeholders.phone}`,
      `Mailing Address: ${BRAND.placeholders.address}`,
    ],
  },
];

export const SHIPPING_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    title: '01. Shipping Overview',
    body: [`${BRAND.name} is designed to serve customers across the United States. All carrier names, shipping fees, cut-off times, and delivery windows below are editable placeholders until fulfillment operations are confirmed.`],
  },
  {
    id: 'destinations',
    title: '02. Shipping Destinations',
    body: ['[Editable Placeholder: Confirm eligibility for 48 contiguous U.S. states, Alaska, Hawaii, P.O. Boxes, and APO/FPO military addresses.]'],
  },
  {
    id: 'processing',
    title: '03. Order Processing',
    body: ['[Editable Placeholder: Confirm typical order handling time (e.g., business days before dispatch) and daily order cut-off hour.]'],
  },
  {
    id: 'delivery-times',
    title: '04. Estimated Delivery Times',
    body: ['[Editable Placeholder: Insert confirmed standard, expedited, and overnight transit estimates by region. Transit times are estimates only and not guaranteed unless explicitly stated.]'],
  },
  {
    id: 'charges',
    title: '05. Shipping Charges',
    body: ['[Editable Placeholder: Define flat-rate, weight-based, or carrier-calculated shipping fees displayed transparently at checkout.]'],
  },
  {
    id: 'free-shipping',
    title: '06. Free Shipping Eligibility',
    body: ['[Editable Placeholder: Specify minimum order value threshold or exclusions (e.g., oversized stationary oxygen equipment), if free shipping is offered.]'],
  },
  {
    id: 'tracking',
    title: '07. Tracking Information',
    body: ['Once an order ships, a tracking link will be sent to the email address provided at checkout. [Confirm carrier tracking notification workflow.]'],
  },
  {
    id: 'notifications',
    title: '08. Delivery Notifications',
    body: ['[Editable Placeholder: Clarify SMS or email delivery alerts and whether high-value medical equipment requires an adult signature upon delivery.]'],
  },
  {
    id: 'address-accuracy',
    title: '09. Address Accuracy',
    body: ['Customers are responsible for entering a complete, accurate U.S. delivery address at checkout. Contact support promptly if you notice an error before shipment.'],
  },
  {
    id: 'delayed-shipments',
    title: '10. Delayed Shipments',
    body: ['Weather events, carrier volume, and peak holidays may cause transit delays beyond our control. Contact support if tracking stops updating for more than [X business days placeholder].'],
  },
  {
    id: 'lost-packages',
    title: '11. Lost Packages',
    body: ['[Editable Placeholder: Outline exact carrier claim filing timeframe and replacement/refund review procedure for confirmed lost shipments.]'],
  },
  {
    id: 'damaged-packages',
    title: '12. Damaged Packages',
    body: ['Inspect packages promptly upon arrival. If equipment appears damaged in transit, retain all original packaging and notify support with photos within [X days placeholder].'],
  },
  {
    id: 'restricted-products',
    title: '13. Restricted Products',
    body: ['Certain lithium-ion battery kits, oversized stationary oxygen concentrators, or regulated items may have ground-only or freight delivery restrictions.'],
  },
  {
    id: 'prescription-delays',
    title: '14. Prescription Verification Delays',
    body: ['Orders containing prescription-required devices cannot ship until a valid prescription is verified. Processing time begins after verification is complete.'],
  },
  {
    id: 'support',
    title: '15. Shipping Support',
    body: [`Questions about an order shipment? Email ${BRAND.placeholders.email} or call ${BRAND.placeholders.phone} during ${BRAND.placeholders.hours}.`],
  },
];

export const RETURN_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    title: '01. Return Policy Overview',
    body: [`This Return & Refund Policy outlines the framework for returns, exchanges, and cancellations at ${BRAND.name}. Specific return windows, restocking fees, and refund timelines are editable placeholders pending business verification.`],
  },
  {
    id: 'eligibility',
    title: '02. Return Eligibility',
    body: ['[Editable Placeholder: Specify which sealed, unopened, or unused products qualify for return.]'],
  },
  {
    id: 'request-process',
    title: '03. Return Request Process',
    bullets: [
      'Step 1: Contact customer support with your order number and item name.',
      'Step 2: Receive Return Merchandise Authorization (RMA) instructions if eligible.',
      'Step 3: Pack eligible items securely in original packaging with all manuals and parts.',
      'Step 4: Ship using the approved return label/instructions and retain tracking proof.',
    ],
    body: ['Before sending any item back, obtain authorization from our team:'],
  },
  {
    id: 'timeframe',
    title: '04. Return Timeframe',
    body: ['[Editable Placeholder: Insert confirmed return request window in days from delivery date.]'],
  },
  {
    id: 'condition',
    title: '05. Product Condition Requirements',
    body: ['Eligible items must generally be unused, undamaged, clean, and include all original accessories, power supplies, cables, and documentation.'],
  },
  {
    id: 'packaging',
    title: '06. Original Packaging Requirements',
    body: ['[Editable Placeholder: Clarify whether factory seals must remain intact and whether missing packaging affects eligibility or incurs a confirmed fee.]'],
  },
  {
    id: 'non-returnable',
    title: '07. Non-Returnable Products',
    body: ['[Editable Placeholder: Explicitly list final-sale items, opened hygiene items, custom orders, or completed home sleep test services.]'],
  },
  {
    id: 'medical-restrictions',
    title: '08. Medical Equipment Return Restrictions',
    body: ['For health and safety compliance, used positive airway pressure machines, oxygen concentrators, and opened respiratory devices are commonly restricted from standard returns once opened or operated. [Confirm exact policy and any manufacturer-backed trial program if offered.]'],
  },
  {
    id: 'hygiene-restrictions',
    title: '09. Hygiene and Personal Care Restrictions',
    body: ['Unsealed CPAP masks, nasal pillows, cushions, headgear, tubing, chin straps, and cleaning consumables are generally non-returnable for hygiene reasons unless defective or shipped in error.'],
  },
  {
    id: 'damaged-defective',
    title: '10. Damaged or Defective Products',
    body: ['If you receive a defective or transit-damaged product, contact support within [X days placeholder] so we can coordinate inspection, replacement, or manufacturer warranty assistance.'],
  },
  {
    id: 'incorrect-items',
    title: '11. Incorrect Items',
    body: ['If an incorrect item is delivered, notify us promptly with your order number and photos so we can arrange an exchange at no additional cost to you.'],
  },
  {
    id: 'refund-processing',
    title: '12. Refund Processing',
    body: ['[Editable Placeholder: Specify inspection turnaround and estimated business days for approved refunds to post after receipt.]'],
  },
  {
    id: 'refund-method',
    title: '13. Refund Method',
    body: ['Approved refunds are generally issued back to the original payment method used for the order, excluding non-refundable original shipping fees where applicable.'],
  },
  {
    id: 'exchange-policy',
    title: '14. Exchange Policy',
    body: ['[Editable Placeholder: Clarify whether exchanges are handled directly or by returning eligible items and placing a new order.]'],
  },
  {
    id: 'return-shipping',
    title: '15. Return Shipping Costs',
    body: ['[Editable Placeholder: Clarify whether the customer covers return shipping on discretionary returns and confirm how defective/incorrect item shipping is covered.]'],
  },
  {
    id: 'cancellation',
    title: '16. Order Cancellation',
    body: ['Orders may be canceled before shipment by contacting customer support promptly. Once dispatched, standard return terms apply.'],
  },
  {
    id: 'contact',
    title: '17. Contact for Returns',
    body: [`Returns Support Email: ${BRAND.placeholders.email} · Phone: ${BRAND.placeholders.phone} · Hours: ${BRAND.placeholders.hours}`],
  },
];
