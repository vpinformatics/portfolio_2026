export const siteUrl = 'https://vpinformatics.in';

export const logoUrl = `${siteUrl}/VPInformatics-logo.png`;

// A page that sets its own `openGraph` or `twitter` loses the image Next adds from app/opengraph-image.png, so pass this one.
export const socialImages = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'VP Informatics' }];

export const orgData = {
  name: 'VP Informatics',
  legalName: 'VP Informatics',
  description:
    'VP Informatics helps manufacturing businesses reduce operational dependency, eliminate bottlenecks, and improve production visibility through custom software, automation, and industrial IoT systems.',
  url: siteUrl,
  email: 'vpinformatics365@gmail.com',
};

// Structured data: one fixed id for the business. The home page describes it in full, other pages point to it.
export const businessId = `${siteUrl}/#business`;
export const businessRef = { '@type': 'Organization', '@id': businessId, name: orgData.name, url: siteUrl, logo: logoUrl };

export const navLinks = [
  ['/#outcomes', 'Outcomes'],
  ['/#solutions', 'Solutions'],
  ['/#portfolio', 'Case Studies'],
  ['/products', 'Products'],
  ['/#process', 'Process'],
  ['/#decision', 'Decision Framework'],
];

// Footer only: pages that are not in the main navigation.
export const exploreLinks = [
  ['/custom-software-solutions', 'Custom Software Solutions'],
  ['/technical-overview', 'Technical Overview'],
  ['/dayspark', 'DaySpark Android App'],
  ['/privacy', 'Privacy'],
];

export const faqData = [
  ['Do we need to replace our ERP?', 'No. Most projects add to your present system, connect with it, or make it automatic. We close the gaps between your ERP, Excel sheets, people, and production work.'],
  ['What if important people leave the job?', 'We put their knowledge into the system. Planning, approvals, work allocation, and live status stay the same, even when some people are not there.'],
  ['Is custom software expensive?', 'The goal is a return you can measure, not only to own software. We reduce wasted time, manual work, repeated mistakes, and work you cannot see.'],
  ['Which companies are the best fit?', 'Manufacturers whose planning, stock, approvals, dispatch, or reports still depend on Excel, phone calls, manual decisions, or very experienced employees.'],
];

export const businessCards = [
  { title: 'Production planning', problem: 'Planning 3 difficult jobs took almost 4 hours every day.', solution: 'The software plans the jobs and checks the plan.', outcome: '4 hours → 30 minutes', points: ['8 times faster planning', 'More sure about delivery', 'Fewer delays in planning'] },
  { title: 'Material saving', problem: 'People decided by hand how much material to use.', solution: 'The software finds the best way to use each sheet.', outcome: 'Up to 15% less waste', points: ['Lower material cost', 'Better control of profit', 'You know how much material you will use'] },
  { title: 'Production forecast', problem: 'Shortages were found only after production was late.', solution: 'A live forecast of what each machine needs.', outcome: 'See problems before they happen', points: ['Better use of machines', 'Find delays earlier', 'Production plans you can trust'] },
  { title: 'Quality control', problem: 'Approvals by hand made dispatch risky.', solution: 'Automatic quality checks.', outcome: 'Goods move only after approval', points: ['Less rejection', 'Better discipline in the process', 'Safer dispatch decisions'] },
  { title: 'Stock', problem: 'Stock was checked by hand.', solution: 'A live record of every stock movement.', outcome: '99.8% correct stock', points: ['More trust in stock numbers', 'Fewer production delays', 'Less work to check stock'] },
  { title: 'Dispatch', problem: 'Planning the dispatch took a lot of time.', solution: 'Automatic transport and trip planning.', outcome: 'Goods go out faster', points: ['Less paperwork', 'Records ready for audit', 'Faster dispatch work'] },
];

export const portfolioSummary = [
  { id: 'printing-packaging', industry: 'Printing & Packaging', headline: 'End-to-end CRM to production, dispatch, and invoicing', outcome: 'Order-to-invoice visibility', items: [['CRM & Order Capture', 'Cleaner sales-to-production handoff'], ['Production Management', 'Planning, job cards, and status tracking'], ['Dispatch & Invoicing', 'Audit-ready shipment and billing flow']] },
  { id: 'pcb-electronics', industry: 'PCB / Electronics Manufacturing', headline: 'B2C order portal connected to admin production management', outcome: 'Portal-to-production control', items: [['B2C Order Intake', 'Customer orders captured digitally'], ['Admin Production Portal', 'Work allocation and stage tracking'], ['Quality & Traceability', 'Better visibility across batches and jobs']] },
  { id: 'textile-embroidery', industry: 'Textile / Embroidery / Job Work', headline: 'Complex cloth, yarn, pieces, manufacturing, and rate calculation', outcome: 'Consistent costing with less waste', items: [['Requirement Calculation', 'Color-wise cloth, yarn, and piece logic'], ['Rate & Job Work Engine', 'Repeatable pricing and production rules'], ['Waste Reduction Logic', 'Planning designed for least wastage']] },
  { id: 'iot-embroidery', industry: 'Industrial IoT / Embroidery Machine Efficiency', headline: 'Machine efficiency visibility with thread-break and needle/head fault detection', outcome: 'Real-time machine fault visibility', items: [['Thread Break Detection', 'Identify stoppage reason faster'], ['Needle & Head Tracking', 'Know where the break happened'], ['Machine Efficiency Dashboard', 'Track utilization, downtime, and fault patterns']] },
  { id: 'giftism', industry: 'Corporate Gifting', headline: 'Online gift catalogue with bulk quote requests and an admin console', outcome: 'Catalogue-to-quote website', items: [['Product Catalogue', 'Browse by category, collection, and occasion'], ['Quote List', 'Buyers request bulk quotes instead of paying online'], ['Admin Console', 'Products, pages, quotes, and SEO in one place']] }
];

export const caseStudies = [
  {
    id: 'printing-packaging',
    label: 'Printing & Packaging',
    title: 'End-to-End CRM, Production Management, Dispatch & Invoicing',
    metaTitle: 'Printing & Packaging ERP Case Study',
    metaDescription: 'How one system connects customer orders, production planning, job status, dispatch, and invoicing for a printing and packaging business, without Excel.',
    outcome: 'Order-to-Invoice Operational Visibility',
    intro: 'A connected business system that moves customer requirements from CRM into production planning, job execution, dispatch release, and invoicing without relying on scattered spreadsheets or repeated manual follow-ups.',
    problem: ['Sales orders, production requirements, dispatch details, and invoicing were handled across separate tools and manual communication.', 'Production status depended on people asking the right person at the right time.', 'Dispatch and invoice readiness lacked one connected operational view.'],
    risk: ['Customer commitments could be delayed because order status was not visible across departments.', 'Managers spent time coordinating updates instead of improving throughput.', 'Important production knowledge stayed with experienced staff rather than inside a repeatable system.'],
    solution: ['CRM and customer requirement capture', 'Production job creation and planning workflow', 'Job status, task allocation, and production visibility', 'Dispatch readiness and shipment execution flow', 'Invoice-ready records with cleaner handoff'],
    before: ['CRM / sales entry', 'Manual production handoff', 'Production follow-up by phone or Excel', 'Dispatch coordination', 'Invoice preparation'],
    after: ['Connected order record', 'System-driven production workflow', 'Live job status visibility', 'Dispatch release workflow', 'Invoice-ready operational data'],
    outcomes: ['Cleaner sales-to-production handoff', 'Better delivery confidence', 'Reduced manual coordination', 'Improved dispatch and invoice traceability', 'Less dependency on specific coordinators'],
    relevant: ['CRM, production, dispatch, and invoicing are disconnected', 'Production status updates depend on phone calls or WhatsApp', 'Dispatch readiness is difficult to verify quickly', 'Owners need one view from order to invoice']
  },
  {
    id: 'pcb-electronics',
    label: 'PCB / Electronics Manufacturing',
    title: 'B2C Order Portal With Admin Production Management',
    metaTitle: 'PCB Order & Production Software Case Study',
    metaDescription: 'How PCB orders move from an online customer portal into production, with stage tracking, quality checks, and clear order status in one admin system.',
    outcome: 'Customer Orders Converted Into Controlled Production Workflows',
    intro: 'A system where B2C orders are accepted from a customer-facing portal and then managed through an internal admin production portal for tracking, allocation, quality, and production visibility.',
    problem: ['Orders were accepted digitally but production required separate internal coordination.', 'Admin teams needed a reliable way to convert customer orders into production tasks.', 'Production tracking, quality checks, and order status needed better visibility.'],
    risk: ['Customer-facing order growth could increase internal confusion.', 'Production teams could miss priority, specification, or stage information.', 'Without traceability, order investigation and status updates took longer.'],
    solution: ['B2C customer order intake portal', 'Admin portal for order review and production planning', 'Production stage tracking and assignment logic', 'Quality control and order status workflows', 'Traceability between customer order and production execution'],
    before: ['Customer places order', 'Admin manually reviews details', 'Production coordination outside system', 'Status depends on follow-up', 'Customer update requires manual checking'],
    after: ['Customer order enters portal', 'Admin validates and releases production', 'Production stages tracked centrally', 'Quality and progress visible', 'Order status becomes easier to manage'],
    outcomes: ['Better customer-order-to-production control', 'Reduced manual order handling', 'Improved batch and job traceability', 'Faster internal status visibility', 'Cleaner admin production management'],
    relevant: ['You accept orders online but manage production manually', 'Admin teams re-enter customer order details', 'Order status is hard to track after production starts', 'Quality or traceability requires manual checking']
  },
  {
    id: 'textile-embroidery',
    label: 'Textile / Embroidery / Job Work',
    title: 'Complex Cloth, Yarn, Pieces, Manufacturing & Rate Calculation',
    metaTitle: 'Embroidery Job Work & Costing Software',
    metaDescription: 'Case study: software that calculates cloth, yarn, pieces, and job work rates for embroidery, so costing is the same every time and less material is wasted.',
    outcome: 'Consistent Costing With Least-Wastage Planning',
    intro: 'A calculation and planning engine for embroidery and job-work operations where different fabric colors, yarn colors, piece quantities, manufacturing steps, and rate logic must be calculated accurately with minimum wastage.',
    problem: ['Requirement calculation depended on experienced staff and manual judgement.', 'Different cloth colors, yarn combinations, pieces, and job-work rates made costing complex.', 'Waste control required planning intelligence rather than simple manual estimation.'],
    risk: ['Costing mistakes could reduce margin.', 'Material planning errors could increase waste or shortage.', 'Work allocation and rate calculation depended heavily on specific people.'],
    solution: ['Color-wise cloth and yarn requirement logic', 'Piece-wise manufacturing calculation', 'Rate calculation engine for job work and production', 'Least-wastage planning rules', 'Repeatable costing and production estimation workflow'],
    before: ['Manual color and material calculation', 'Experienced-person dependency', 'Rate calculation by judgement', 'Waste risk during planning', 'Production estimate varies by person'],
    after: ['System-driven material calculation', 'Repeatable requirement logic', 'Consistent rate engine', 'Least-wastage planning support', 'Clear production and costing output'],
    outcomes: ['More consistent costing', 'Better material consumption planning', 'Reduced dependency on experienced calculators', 'Lower wastage risk', 'Improved margin control'],
    relevant: ['Your costing changes depending on who calculates it', 'Different cloth and yarn colors make planning complex', 'Wastage control affects profitability', 'Job-work rates require repeatable logic']
  },
  {
    id: 'iot-embroidery',
    label: 'Industrial IoT / Embroidery Machine Efficiency',
    title: 'Embroidery Machine Efficiency, Thread Break & Needle/Head Fault Tracking',
    metaTitle: 'Embroidery Machine Monitoring System',
    metaDescription: 'See how our IoT system tracks embroidery machine efficiency and thread breaks, and shows which needle and head stopped the machine. Read the case study.',
    outcome: 'Real-Time Visibility Into Machine Stoppages And Efficiency',
    intro: 'An Industrial IoT system for embroidery machines that tracks machine efficiency and identifies thread breaks, including which needle and head caused the stoppage, so teams can act faster and improve production visibility.',
    problem: ['Machine stoppages were not always visible immediately or accurately.', 'Thread breaks affected output, but the exact needle and head issue required manual observation.', 'Production efficiency depended on after-the-fact reporting rather than real-time signals.'],
    risk: ['Small stoppages could create large productivity losses across multiple heads and shifts.', 'Supervisors spent time investigating the reason instead of correcting it quickly.', 'Management lacked reliable data on machine efficiency, break frequency, and downtime patterns.'],
    solution: ['Machine signal capture through IoT hardware', 'Thread-break event detection', 'Needle and head level fault identification', 'Efficiency, downtime, and event dashboard', 'Alert and reporting layer for supervisors and management'],
    before: ['Machine stops', 'Operator notices issue', 'Supervisor checks manually', 'Reason recorded later or missed', 'Efficiency reviewed after delay'],
    after: ['Machine event captured', 'Thread break detected', 'Needle/head identified', 'Supervisor sees fault location', 'Efficiency data available in dashboard'],
    outcomes: ['Faster fault identification', 'Better embroidery machine utilization visibility', 'Reduced investigation time', 'Improved supervisor response', 'Data-driven efficiency improvement'],
    relevant: ['Thread breaks reduce output but are hard to track', 'You need needle/head-level visibility', 'Machine efficiency is reviewed late or manually', 'Supervisors need faster fault information']
  },
  // Facts below come from the public Giftism site. Do not add sales or traffic results without the client's figures.
  // The client's admin console is described here, but its address is never published.
  {
    id: 'giftism',
    label: 'Corporate Gifting / Website & Catalogue',
    title: 'Corporate Gifting Catalogue With Quote Requests',
    metaTitle: 'Corporate Gifting Website Case Study',
    metaDescription: 'How VP Informatics built a corporate gifting website with a filterable catalogue, bulk quote requests, and an admin console.',
    outcome: 'Buyers Choose Products And Ask For A Quote In One Visit',
    intro: 'Our client is a corporate gifting company in Ahmedabad that brands and delivers gift sets, desktop accessories, trophies, and awards for businesses across India. We built its website: a product catalogue for buyers and an admin console for the team.',
    clientUrl: 'https://giftism.vpinformatics.in/',
    headings: {
      problem: 'What The Website Had To Solve',
      risk: 'Why It Matters In Corporate Gifting',
      before: 'What A Buyer Does',
      after: 'What The Team Does',
      outcomes: 'What Is Live Today',
    },
    cta: {
      title: 'Need a catalogue that brings in enquiries?',
      text: 'Tell us what you sell and how customers order today. We will suggest a website that fits.',
      label: 'Discuss Your Website',
      href: '/custom-software-solutions#contact',
    },
    problem: ['Corporate gifts are ordered in bulk and branded, so a normal shopping cart does not fit.', 'Buyers search in different ways: by product type, by collection, or by occasion such as Diwali or employee joining.', 'The team needs to change products and pages without calling a developer.'],
    risk: ['If minimum order quantities are not clear, enquiries arrive that cannot be served.', 'If the request form is vague, the sales team has to call back just to understand the need.', 'If updates are slow, festive products reach the website after the season has started.'],
    solution: ['Product catalogue with category, collection, and occasion filters', 'Minimum order quantity shown on every product', 'Quote list, so one request can cover several products', 'Quote form with occasion, budget per piece, and requirements', 'Admin console for catalogue, page content, quote requests, and search settings', 'Backups and an activity log for the admin team'],
    before: ['Finds products by category or occasion', 'Checks the minimum order quantity', 'Adds products to the quote list', 'Shares occasion, budget, and requirements', 'Sends one quote request'],
    after: ['Adds and groups products', 'Updates pages for each season', 'Receives quote requests in the console', 'Replies with the details already in hand', 'Edits search titles and descriptions'],
    outcomes: ['Filterable product catalogue', 'Multi-product quote requests', 'Pages for occasions and festivals', 'Self-managed content', 'Search settings the team controls'],
    relevant: ['You sell in bulk or by quotation, not by online payment', 'Your catalogue lives in a PDF or on WhatsApp', 'Enquiries arrive without quantity, budget, or occasion', 'You depend on a developer for every website change']
  }
];

// Real client quotes only, published with the client's permission. While this is empty, the testimonials
// section shows project results instead. Shape: { quote, name, role, company, caseStudy: 'giftism' }
export const testimonials = [];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.id === slug);
}

// Also used in the titles and descriptions that Google shows.
export const websitePrice = '₹11,000';

export const products = [
  {
    id: 'whatsapp-crm',
    label: 'WhatsApp CRM',
    accent: 'whatsapp',
    kicker: 'All-In-One WhatsApp CRM',
    title: 'The Complete WhatsApp CRM For Sales & Support',
    metaTitle: 'WhatsApp CRM Software in India',
    metaDescription: 'Manage all WhatsApp chats in one shared inbox. Send campaigns, automate replies and follow-ups, and stop losing leads. Made for sales and support teams.',
    titleHighlight: 'WhatsApp CRM',
    outcome: 'Turn WhatsApp Conversations Into Customers',
    intro: 'Manage every WhatsApp conversation, automate marketing, and close more deals — all from one unified platform built for growing businesses.',
    summary: 'Unified inbox, campaigns, automation, and commerce — built to run sales and support on WhatsApp without losing a single lead.',
    pricing: null,
    features: [
      { title: 'Inbox', desc: 'Manage all your WhatsApp conversations in one unified inbox. Never miss a message.' },
      { title: 'Contacts', desc: 'Organize and manage your contacts with tags, notes, and custom fields.' },
      { title: 'Campaigns', desc: 'Send targeted WhatsApp campaigns to reach the right audience at the right time.' },
      { title: 'Templates', desc: 'Create, save, and reuse message templates to save time and maintain consistency.' },
      { title: 'Drip Campaigns', desc: 'Automate follow-ups and nurture leads with smart drip sequences.' },
      { title: 'Automations', desc: 'Automate workflows, replies, and actions to run your business on autopilot.' },
      { title: 'Session Broadcasts', desc: 'Send unlimited messages with WhatsApp Session for more reach and engagement.' },
      { title: 'Forms', desc: 'Create custom WhatsApp forms to collect leads and feedback effortlessly.' },
      { title: 'Reminders', desc: 'Set reminders and follow-ups to stay on top of important conversations and tasks.' },
      { title: 'Commerce', desc: 'Showcase products, share catalogs, and close sales directly on WhatsApp.' }
    ],
    perfectFor: ['Sales Teams', 'Customer Support', 'D2C & Retail Brands', 'Service Businesses', 'Marketing Teams'],
    relevant: [
      'You currently handle sales or support conversations on personal WhatsApp',
      'Leads get lost in chats and missed follow-ups',
      'You want to automate repetitive replies, reminders, and campaigns',
      'A growing team needs one shared inbox instead of one phone'
    ],
    cta: {
      primaryLabel: 'Get Started Today',
      primaryHref: 'https://wa.vpinformatics.in',
      primaryExternal: true,
      secondaryLabel: 'Chat On WhatsApp',
      secondaryHref: 'https://wa.me/919664743159?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20the%20WhatsApp%20CRM.'
    }
  },
  {
    id: 'static-website',
    label: 'Professional Static Website',
    accent: 'software',
    kicker: 'Professional Static Website',
    title: 'A Professional Business Website, Live In Days',
    metaTitle: `Static Website Price in India: ${websitePrice}`,
    metaDescription: `Get a business website for ${websitePrice}. First-year domain, hosting, and business email included, plus contact form, AI chatbot, and mobile-friendly design.`,
    titleHighlight: 'Live In Days',
    outcome: 'A Dependable Online Presence That Works From Day One',
    intro: 'A complete, professionally built static business website — designed, secured, and launched by our team, so you can focus on running the business instead of managing tech.',
    summary: 'A dependable, professionally delivered online presence — built, secured, and launched by our team, ready for business from day one.',
    featuresHeading: 'Why Your Business Needs This',
    pricing: {
      name: 'Complete Business Website Package',
      price: websitePrice,
      priceNote: 'Domain, hosting & business email for the first year included',
      payLink: 'https://rzp.io/rzp/MNhQ5atH',
      includes: [
        'Professional Static Business Website',
        'AI Chatbot For Customer Support',
        'Domain Name Included (1 Year)',
        'Mobile-Friendly Design',
        'Basic SEO Setup',
        'Admin Panel To Manage Content',
        '1 Year Hosting Included',
        'Business Email',
        'Contact Form & WhatsApp Integration*',
        'SSL Security Certificate'
      ],
      tools: [
        { title: 'CRM', desc: 'Track leads to close' },
        { title: 'Work Planner', desc: 'Meetings, notes, follow-ups' },
        { title: 'Contacts', desc: 'One customer directory' },
        { title: 'Accounting', desc: 'Books & invoices, in-house' },
        { title: 'Calculators', desc: 'GST & tax, instantly' }
      ],
      note: '*WhatsApp Integration requires a WhatsApp Business API connection, provided by the customer or set up separately.'
    },
    features: [
      { title: 'Instant Credibility', desc: 'Customers judge trust in seconds. A professional website makes your business look established and reliable, not informal.' },
      { title: '24/7 Storefront', desc: 'Your business stays reachable and visible around the clock — even outside working hours, weekends, and holidays.' },
      { title: 'More Qualified Leads', desc: 'A contact form, AI chatbot, and WhatsApp integration capture inquiries you would otherwise miss.' },
      { title: 'Mobile-Ready Reach', desc: 'Most customers search on mobile first — a responsive, mobile-friendly design keeps you visible wherever they look.' },
      { title: 'Run The Business, Not Just Show Up Online', desc: 'Built-in CRM, work planner, accounting, and calculators mean the site does real work, not just marketing.' },
      { title: 'Faster Than Custom Development', desc: 'Launch in days, not months, at a fraction of custom software cost — with no technical knowledge required from you.' }
    ],
    perfectFor: ['Small Businesses', 'Startups', 'Doctors & Clinics', 'Consultants', 'Manufacturers', 'Traders', 'Educational Institutes', 'Service Providers'],
    relevant: [
      'Your business doesn’t have a professional website yet',
      'You rely only on social media or word of mouth for new customers',
      'You need to look credible and established without enterprise pricing',
      'You want a website that also helps run the business — leads, planning, and billing in one place'
    ],
    cta: {
      primaryLabel: 'Request A Free Quote',
      primaryHref: '/#contact',
      secondaryLabel: 'Schedule Strategy Consultation',
      secondaryHref: 'https://wa.me/919664743159?text=Hi%2C%20I%27d%20like%20to%20schedule%20a%20strategy%20consultation.'
    }
  }
];

export function getProduct(slug) {
  return products.find((p) => p.id === slug);
}
