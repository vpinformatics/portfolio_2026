// The text of the live home page (`/`), kept as it was. Other pages use siteData.js.

export const faqData = [
  ['Do we need to replace our ERP?', 'No. Most projects extend, automate, or integrate with existing systems. We eliminate the operational gaps around your ERP, spreadsheets, people, and production workflows.'],
  ['What happens if key personnel leave?', 'The objective is to move operational knowledge into workflows and systems so planning, approvals, allocation, and visibility remain consistent even when specific people are unavailable.'],
  ['Is custom software expensive?', 'The goal is measurable operational ROI, not software ownership. We focus on reducing long-term inefficiencies, manual dependency, repeated errors, and visibility gaps.'],
  ['What kind of companies are the best fit?', 'Manufacturers where planning, inventory, approvals, dispatch, or reporting still depend on spreadsheets, phone calls, manual decisions, or highly experienced employees.']
];

export const businessCards = [
  { icon: '⏱️', title: 'Production Planning', problem: 'Planning 3 complex production jobs required nearly 4 hours every day.', solution: 'Automated job orchestration and validation.', outcome: '4 Hours → 30 Minutes', points: ['8× Faster Planning', 'Better Delivery Confidence', 'Reduced Planning Bottlenecks'] },
  { icon: '📉', title: 'Material Optimization', problem: 'Material calculations depended on manual decisions.', solution: 'Intelligent sheet optimization and planning.', outcome: 'Up To 15% Waste Reduction', points: ['Lower Material Cost', 'Better Margin Control', 'Predictable Consumption'] },
  { icon: '🏭', title: 'Production Forecasting', problem: 'Shortages were discovered only after production delays occurred.', solution: 'Real-time machine input forecasting.', outcome: 'Predictive Production Visibility', points: ['Better Utilization', 'Earlier Bottleneck Detection', 'More Reliable Production Planning'] },
  { icon: '✅', title: 'Quality Control', problem: 'Manual approvals increased dispatch risk.', solution: 'Automated quality gates.', outcome: 'Controlled Production Release', points: ['Lower Rejection', 'Higher Process Discipline', 'Safer Dispatch Decisions'] },
  { icon: '📦', title: 'Inventory Visibility', problem: 'Inventory verification was manual.', solution: 'Live stock movement intelligence.', outcome: '99.8% Inventory Accuracy', points: ['Better Stock Confidence', 'Fewer Production Delays', 'Lower Verification Effort'] },
  { icon: '🚚', title: 'Smart Dispatch', problem: 'Dispatch planning consumed operational time.', solution: 'Automated logistics and trip execution.', outcome: 'Faster Shipment Release', points: ['Less Paperwork', 'Audit-Ready Operations', 'Faster Dispatch Execution'] }
];

export const portfolioSummary = [
  { id: 'printing-packaging', industry: 'Printing & Packaging', headline: 'End-to-end CRM to production, dispatch, and invoicing', outcome: 'Order-to-invoice visibility', items: [['CRM & Order Capture', 'Cleaner sales-to-production handoff'], ['Production Management', 'Planning, job cards, and status tracking'], ['Dispatch & Invoicing', 'Audit-ready shipment and billing flow']] },
  { id: 'pcb-electronics', industry: 'PCB / Electronics Manufacturing', headline: 'B2C order portal connected to admin production management', outcome: 'Portal-to-production control', items: [['B2C Order Intake', 'Customer orders captured digitally'], ['Admin Production Portal', 'Work allocation and stage tracking'], ['Quality & Traceability', 'Better visibility across batches and jobs']] },
  { id: 'textile-embroidery', industry: 'Textile / Embroidery / Job Work', headline: 'Complex cloth, yarn, pieces, manufacturing, and rate calculation', outcome: 'Consistent costing with less waste', items: [['Requirement Calculation', 'Color-wise cloth, yarn, and piece logic'], ['Rate & Job Work Engine', 'Repeatable pricing and production rules'], ['Waste Reduction Logic', 'Planning designed for least wastage']] },
  { id: 'iot-embroidery', industry: 'Industrial IoT / Embroidery Machine Efficiency', headline: 'Machine efficiency visibility with thread-break and needle/head fault detection', outcome: 'Real-time machine fault visibility', items: [['Thread Break Detection', 'Identify stoppage reason faster'], ['Needle & Head Tracking', 'Know where the break happened'], ['Machine Efficiency Dashboard', 'Track utilization, downtime, and fault patterns']] },
  { id: 'giftism', industry: 'Giftism / Corporate Gifting', headline: 'Online gift catalogue with bulk quote requests and an admin console', outcome: 'Catalogue-to-quote website', items: [['Product Catalogue', 'Browse by category, collection, and occasion'], ['Quote List', 'Buyers request bulk quotes instead of paying online'], ['Admin Console', 'Products, pages, quotes, and SEO in one place']] }
];
