'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { projectArt } from './Scenes';
import s from './root.module.css';

const projects = [
  ['printing-packaging', 'Printing and packaging', 'From customer enquiry to production, dispatch, and invoice', 'You see every order, up to the invoice', [['CRM and orders', 'Clear handover from sales to production'], ['Production', 'Planning, job cards, and status'], ['Dispatch and invoice', 'Shipment and billing records ready for audit']]],
  ['pcb-electronics', 'PCB and electronics', 'Customers order online, and the admin team manages production', 'Control from online order to production', [['Online orders', 'Customer orders come in online'], ['Admin panel', 'Give work and track each step'], ['Quality and tracking', 'See batches and jobs more clearly']]],
  ['textile-embroidery', 'Textile, embroidery, and job work', 'Cloth, yarn, pieces, production, and rate calculation', 'Same costing every time, with less waste', [['Material needed', 'Cloth, yarn, and pieces for each colour'], ['Rate and job work', 'Same price and production rules every time'], ['Less waste', 'Planning made for the least waste']]],
  ['iot-embroidery', 'Embroidery machine monitoring', 'Industrial IoT: see machine efficiency, thread breaks, and needle or head faults', 'You see machine faults live', [['Thread break', 'Know faster why the machine stopped'], ['Needle and head', 'Know where the thread broke'], ['Efficiency dashboard', 'See machine use, stopped time, and repeated faults']]],
  ['giftism', 'Corporate gifting', 'Online gift catalogue with bulk quote requests and an admin panel', 'A website from catalogue to quote', [['Gift catalogue', 'See gifts by category, collection, and occasion'], ['Quote list', 'Buyers ask for a bulk price, with no online payment'], ['Admin panel', 'Products, pages, quotes, and SEO in one place']]],
];

/** A list of projects beside the open one. On a phone, each project opens under its own name. */
export default function Projects() {
  const [open, setOpen] = useState(0);
  const names = useRef([]);
  const first = useRef(true);

  // On a phone, closing a project above can push the chosen name off the screen.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const name = names.current[open];
    if (name.getBoundingClientRect().top < 70) name.scrollIntoView({ block: 'start', behavior: 'auto' });
  }, [open]);

  return (
    <div className={s.projects}>
      {projects.map(([id, name, line, result, items], i) => (
        <Fragment key={id}>
          <h3 className={i === open ? s.chosen : undefined}>
            <button type="button" ref={(el) => { names.current[i] = el; }} aria-expanded={i === open} aria-controls={`project-${id}`} onClick={() => setOpen(i)}>{name}</button>
          </h3>
          <div id={`project-${id}`} className={s.project} hidden={i !== open}>
            <p className={s.line}>{line}</p>
            <ul>
              {items.map(([title, text], n) => (
                <li key={title}>
                  <div className={s.art}>{projectArt[id][n]}</div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <div className={s.outcome}>
              <p><span>Result</span>{result}</p>
              <a href={`/case-studies/${id}`} className={s.button}>See this project<span className="sr-only">: {name}</span></a>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
