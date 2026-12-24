import { Bricolage_Grotesque, Mukta } from 'next/font/google';
import EnquiryForm from '../root/EnquiryForm';
import DayStory from './DayStory';
import Street from './Street';
import Skyline from './Skyline';
import { Header, Footer, Faq, OptionBar } from './Parts';
import { steps, products, waMeeting } from './data';
import form from './threeForm.module.css';
import s from './three.module.css';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Mukta({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-body', display: 'swap' });

const scenes = [
  ['8 am', 'Work starts. It waits for you.', 'The machine is free, but the plan is in Excel, on one computer.'],
  ['10:40 am', 'A customer asks. Nobody knows.', 'You call the planner. The planner calls the supervisor. The supervisor goes to look.'],
  ['1 pm', 'The stock is not the real stock.', 'Somebody used the paper. Nobody wrote it down.'],
  ['4:30 pm', 'The goods are ready. The approval is not.', 'The truck waits, and so does the driver.'],
  ['9 pm', 'One person takes leave. The plan stops.', 'Only the planner knows how the plan is made.'],
];
const answers = [
  ['What should I run?', 'The plan is on the screen at the machine.', 'Planning took 4 hours. Now it takes 30 minutes.'],
  ['Where is my order?', 'Everyone sees the live status of every order.', 'You find delays earlier.'],
  ['Is this stock correct?', 'Every movement of stock is recorded.', 'Stock is 99.8% correct.'],
  ['Who approved this lot?', 'Goods move only after approval in the system.', 'Less rejection, and safer dispatch.'],
  ['Who will make the plan?', 'The rules are in the system, not only in one person’s mind.', 'Work goes on when someone is on leave.'],
];

export default function Three() {
  return (
    <div className={`${s.page} ${head.variable} ${body.variable}`}>
      <Header links={[['The answers', '#answers'], ['Our projects', '#projects'], ['How we work', '#process'], ['Products', '#products']]} />
      <main>
        <DayStory>
          <section data-scene className={s.hero}>
            <div>
              <h1>Stop running your factory from your phone</h1>
              <p>We make software that answers the daily questions for you: what to run, what is in stock, what is approved, and what goes out.</p>
              <div className={s.actions}><a href="#contact" className={s.button}>Get an ERP gap check</a><a href={waMeeting} target="_blank" rel="noopener noreferrer" className={s.button2}>Talk on WhatsApp</a></div>
              <p className={s.hint}>Scroll to see one day of a factory owner</p>
            </div>
          </section>
          {scenes.map(([time, title, text]) => (
            <section data-scene key={time}><div><p className={s.time}>{time}</p><h2>{title}</h2><p>{text}</p></div></section>
          ))}
          <section data-scene><div><p className={s.time}>11:30 pm</p><h2>The day is over. You only answered questions.</h2><p>Ten times today, work waited for one person. That person is you.</p></div></section>
          <section data-scene><div><p className={s.time}>Next day, 8 am</p><h2>Same factory. Now with our system.</h2><p>The plan is ready before you wake up. You see one screen, and only one thing needs you.</p><div className={s.actions}><a href="#contact" className={s.button}>I want this morning</a></div></div></section>
        </DayStory>

        <section id="answers" className={s.answers}>
          <div className={s.wrap}>
            <h2>The same questions. Now the system answers.</h2>
            <ul>{answers.map(([q, a, r]) => <li key={q}><p className={s.q}>{q}</p><p className={s.a}>{a}</p><p className={s.r}>{r}</p></li>)}</ul>
            <p className={s.erp}>You do not need a new ERP. We close the gaps between your ERP, your Excel sheets, and your people.</p>
          </div>
        </section>

        <section id="projects" className={s.projects}>
          <div className={s.wrap}><h2>Visit five of our projects</h2><p>Five businesses, five different systems. Choose a building.</p></div>
          <Street />
        </section>

        <section id="process" className={s.process}>
          <div className={s.wrap}>
            <h2>How your first quiet morning comes</h2>
            <ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section id="products" className={s.products}>
          <div className={s.wrap}>
            <div><h2>Ready to use now</h2><ul>{products.map(([t, d, h]) => <li key={t}><a href={h}><h3>{t}</h3><p>{d}</p></a></li>)}</ul></div>
            <div><h2>Questions</h2><Faq /></div>
          </div>
        </section>

        <section id="contact" className={s.contact}>
          <div className={s.stars} />
          <Skyline className={s.skyline} />
          <div className={s.wrap}>
            <div><h2>Sleep well tonight. Let us look at your day.</h2><p>Tell us which questions come to you every day. We find the gaps in your work and give you a step-by-step plan.</p></div>
            <EnquiryForm styles={form} />
          </div>
        </section>
      </main>
      <div className={s.foot}><Footer /></div>
      <OptionBar now={3} />
    </div>
  );
}
