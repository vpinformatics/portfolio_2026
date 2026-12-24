// Text shared by the three home page options. Simple English: short sentences, common words.
export const waMeeting = `https://wa.me/919664743159?text=${encodeURIComponent("Hi, I'd like to schedule a strategy consultation.")}`;
export const phone = ['+91 96647 43159', 'tel:+919664743159'];

export const projects = [
  { id: 'printing-packaging', name: 'Printing and packaging', line: 'One system from customer enquiry to production, dispatch, and invoice.', result: 'You see every order, up to the invoice', parts: ['Orders move clearly from sales to production', 'Planning, job cards, and status', 'Shipment and billing records ready for audit'] },
  { id: 'pcb-electronics', name: 'PCB and electronics', line: 'Customers order online. The admin team manages production.', result: 'Control from online order to production', parts: ['Orders come in online', 'Give work and track each step', 'See every batch and job clearly'] },
  { id: 'textile-embroidery', name: 'Textile and job work', line: 'Cloth, yarn, pieces, production, and rate in one calculation.', result: 'Same costing every time, with less waste', parts: ['Cloth, yarn, and pieces for each colour', 'Same price rules every time', 'Planning made for the least waste'] },
  { id: 'iot-embroidery', name: 'Embroidery machine monitoring', line: 'Sensors show thread breaks and needle or head faults.', result: 'You see machine faults live', parts: ['Know why the machine stopped', 'Know where the thread broke', 'See machine use and stopped time'] },
  { id: 'giftism', name: 'Corporate gifting', line: 'An online gift catalogue with bulk quote requests and an admin panel.', result: 'A website from catalogue to quote', parts: ['Gifts by category, collection, and occasion', 'Buyers ask for a bulk price', 'Products, pages, and quotes in one place'] },
];

export const steps = [
  ['We study your work', 'We learn your planning, approvals, stock, and reports, and who the work depends on.'],
  ['We plan the system', 'We find the delays, the ERP gaps, and the work that can become automatic.'],
  ['We start it and test it', 'It runs beside your present work. Your real users test it on real jobs.'],
  ['We hand it over to you', 'You get the documents, the training, and the ownership.'],
];

export const products = [
  ['WhatsApp CRM', 'One inbox for leads, support, and sales, with campaigns and automation.', '/products/whatsapp-crm'],
  ['Business website', 'Designed, secured, and put live by our team for ₹11,000, with CRM, work planner, and accounting.', '/products/static-website'],
  ['DaySpark', 'Our Android app.', '/dayspark'],
];

export const footerLinks = [
  ['Case studies', '/case-studies'],
  ['Products', '/products'],
  ['Custom software solutions', '/custom-software-solutions'],
  ['Technical overview', '/technical-overview'],
  ['DaySpark Android app', '/dayspark'],
];

// Buttons of option 4, used by its server and browser parts.
export const btn = 'inline-flex items-center justify-center gap-2 min-h-[54px] px-6 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-colors';
export const redBtn = `${btn} bg-red-600 text-white hover:bg-red-700`;
export const lineBtn = `${btn} border-2 border-slate-300 text-slate-950 bg-white hover:border-red-600 hover:text-red-600`;
