# VP Informatics website: analysis and improvement plan

Reviewed 24 December 2026, from the code in this repository and the live site at vpinformatics.in.

## 1. Summary

The site has a strong idea: **a business should not depend on specific people to keep running**. The case studies are specific and the look is consistent. Four things hold the home page back:

1. **It talks to factories only**, but the company also sells a WhatsApp CRM and websites, makes the DaySpark app, and builds websites such as Giftism’s. Visitors from those groups do not see themselves on the page.
2. **It says the same thing several times.** Five of the eleven sections make the same "people vs systems" point in different words.
3. **Proof comes late and has no names.** There is no named client and no testimonial, and case studies start in the eighth section.
4. **Search engines and some visitors miss content.** FAQ answers are not in the page HTML, and 21 blocks stay invisible until JavaScript runs.

The improved home page is at `/custom-software-solutions`, linked from the footer. The current home page is unchanged apart from Giftism in the portfolio and the shared footer, so the two can be compared before switching (section 13).

## 2. What is on the website

| Page | Purpose | Title length | Description length |
|---|---|---|---|
| `/` | Home: positioning, services, proof, form | 76 | 198 |
| `/products` | WhatsApp CRM, website package, DaySpark | 25 | 173 |
| `/products/whatsapp-crm` | Product page | 29 | 182 |
| `/products/static-website` | Product page, ₹11,000 package | 44 | 224 |
| `/case-studies` | List of case studies | 29 | 190 |
| `/case-studies/printing-packaging` | Case study | 89 | 256 |
| `/case-studies/pcb-electronics` | Case study | 79 | 255 |
| `/case-studies/textile-embroidery` | Case study | 91 | 270 |
| `/case-studies/iot-embroidery` | Case study | 102 | 281 |
| `/dayspark` and two sub-pages | App website, separate design | n/a | n/a |

Google usually shows about 60 characters of a title and 155 of a description. Every page measured has a description over that, and five titles are too long.

## 3. Concepts the site uses

| Concept | Where | Verdict |
|---|---|---|
| Knowledge should live in systems, not people | Home, footer, FAQ | The strongest idea. Keep it, say it once, say it well. |
| "We don't replace your ERP" | Home, FAQ | Strong. It removes a real fear. Keep. |
| ERP gap assessment | Every call to action | Clear to someone with an ERP. Means little to someone running on Excel, or wanting a website. |
| Problem → solution → outcome | Service list, case studies | Good structure for owners. Keep. |
| Right fit / not the right fit | Home | Honest, builds trust. One line contradicts the product range (section 6). |

## 4. Content patterns

**What works**
- Short lists with concrete roles: planner, store manager, QC head.
- Specific numbers: 4 hours → 30 minutes, up to 15% less waste, 99.8% inventory accuracy.
- Case studies share one template, so they are easy to compare.

**What to change**
- **Abstract wording.** "Operational visibility", "operational dependency" and "operational bottleneck" appear throughout. An owner says "I don't know where the order is".
- **Internal notes shown to customers.** "This section qualifies serious buyers and builds trust before the first call", "Organized Around Why Customers Buy" and the label "Final CTA" are notes for the team.
- **Numbers without context.** The moving strip shows figures with no hint of what was measured. Each needs its situation beside it.
- **"Measured / Expected Outcomes"** in case studies mixes results with hopes. Separate them once real figures are available.

## 5. UI patterns

| Pattern | Finding |
|---|---|
| Colour and type | Red, near-black and white with Sora and Manrope. Recognisable. Keep. |
| Blueprint grid | Suits manufacturing. Keep, in one place only. |
| Uppercase micro-labels (10–11px) | Used in almost every block. Hard to read, and pale grey on white is about 2.6:1 contrast (the minimum is 4.5:1). |
| Hero carousel | Five messages, changing every 8 seconds with no pause button. Most people see only the first. |
| Two visual styles | Home uses flat lines. Inner pages use rounded cards. |
| Emoji as icons | Look different on every device. |
| Form | Eight inputs, one label. The others rely on placeholders that disappear while typing. |
| After sending the form | The visitor is sent straight to WhatsApp and barely sees the confirmation. |
| Mobile | The wide chat button covered content at the bottom of the screen. It is now a small icon on phones. |
| Images | The only image on the home page is the logo. No product or client work is shown. |

## 6. Home page, section by section

| # | Current section | Problem | Improvement, built on the new page |
|---|---|---|---|
| 1 | Hero carousel | Five competing messages; the main heading keeps changing | One fixed heading and one main button. A tangled red thread, which the visitor can pull straight, shows the idea instead of explaining it |
| 2 | Moving outcome strip | Keeps moving, no context | Three results drawn to scale: a measuring tape, a thousand dots, a hundred sheets |
| 3 | Business continuity risk | Good idea, wordy | Now “Non-stop work” in the account book |
| 4 | ERP gap assessment | Repeats section 3 | Dropped. The thread and the contact letter cover it |
| 5 | Before / after workflow | Repeats section 3 | One before and now line beside each project |
| 6 | Six software outcomes | Useful, but reads like a table | Shown through the projects themselves |
| 7 | "Most factories already have software" | Third repeat | Now an FAQ answer |
| 8 | Solutions | Heading is an internal note | Products shown as objects: a chat, a price tag, a phone |
| 9 | Case studies | Too low, no images, no named client | Moved straight after the opening. Each project is drawn in the material of its trade |
| 10 | Process | Clear, but says only what we do | Four things the client holds, pegged to the thread |
| 11 | Fit and FAQ | Fit list turns away website buyers while the hero sells a website; answers missing from HTML | Contradiction removed; questions and answers laid out as a conversation, always visible |
| 12 | Contact form | Missing labels, forced redirect | A letter with labelled blanks, clear confirmation, WhatsApp offered as a choice |
| – | *Missing* | No testimonials, strengths, products or technology | Strengths, products and technology added. The testimonial section appears with the first real quote (section 10) |

## 7. What business owners are looking for

Customer satisfaction describes how a project *felt*. Owners buy what happens *after* it. The chosen message is:

> **We promise more than a happy customer.**

It fits the company's existing idea and is supported by the case studies. It is written as a *bahi-khata*, the red cloth-bound account book: the owner's problem today on one side, the promise of VP Informatics on the other. The six accounts are control, time, money, non-stop work, ownership and honesty.

## 8. SEO audit

| Area | Current home page | Rule | New page |
|---|---|---|---|
| Title | 76 characters, brand first | Under 60, main phrase first | Done |
| Description | 198 characters | Under 155, with a reason to click | Done |
| Main heading | One, but it rotates | One, fixed, containing the main phrase | Done |
| Search topic | Spread across ERP, IoT, CRM and websites | One main topic per page | "Custom software for manufacturers" |
| FAQ | Answers in structured data only | Marked-up content must be visible on the page | Done, always open |
| Hidden content | 21 blocks at zero opacity until scripts run | Content readable without JavaScript | Done, no scroll reveals |
| Internal links | Case studies and products only | Link to every key page with descriptive text | Done |
| Images | Logo only | Descriptive alt text, fixed size, modern format | Done, WebP |
| Structured data | ProfessionalService, FAQPage | Must match visible content | Service and FAQPage, both visible on the page |
| Social preview | Only the home page had an image; shared links to other pages showed none | Every page has a preview image | Done, on all VP Informatics pages |
| Local signals | No city or address | Consistent name, address and phone | **Needs your input** |
| Fake reviews | None | Never mark up reviews that do not exist | None added |

Notes:
- Google no longer shows FAQ dropdowns in results for most business sites. The FAQ is there for readers. The markup is a small extra.
- Two near-identical home pages would compete with each other in search. The new page therefore has its own address, title and topic.

## 9. Rules for future pages

**Content**
1. Say what the visitor gets before how it works.
2. Use the customer's words: order, stock, dispatch, follow-up. Many readers are not fluent in English, so keep sentences short, use common words, and avoid idioms.
3. Make each point once.
4. Give every number its context.
5. Never publish a quote, logo or figure that cannot be backed up.

**User experience**
1. One main action per screen. Buttons say what happens next.
2. Text at least 14px, contrast at least 4.5:1.
3. Nothing moves on its own. Respect the reduced-motion setting.
4. Every field has a visible label. Errors say how to fix the problem.
5. Everything works with a keyboard, on a 360px-wide phone, and in both themes.

**SEO**
1. One topic, one main heading and one address per page.
2. Title under 60 characters, description under 155, both unique.
3. Add every new page to `app/sitemap.js` and link to it from at least one other page.
4. Structured data repeats visible content only.
5. Images need alt text, width, height and lazy loading below the first screen.

## 10. Testimonials

**No testimonial about VP Informatics exists yet** in this repository, on the live site or on the older site. The three reviews on Giftism's website are about Giftism's products, so they cannot be used here. Invented quotes would mislead buyers and can break consumer-protection and Google rules, so none were written.

Until then the page shows no testimonial section, and the contact section invites past clients to share feedback. When the first quote arrives, add it to `testimonials` in `components/siteData.js` and the section appears after the results:

```js
{ quote: 'Their words', name: 'Full name', role: 'Owner', company: 'Company', caseStudy: 'giftism' }
```

A message you can send to clients:

> Hello, thank you for working with VP Informatics. Could you share two or three lines for our website? What was difficult before, what is easier now, and would you recommend us? Please also confirm that we may show your name, role and company.

## 11. Giftism in the portfolio

- Added as a case study at `/case-studies/giftism`, and to both home pages and the case study list, as one project among five.
- Shown with four real screenshots in browser and phone frames: home page, phone catalogue, desktop catalogue and quote list.
- The text covers only what can be seen on the live site. No sales or traffic results are claimed.
- The site has an **administrator sign-in page**. The case study describes what the console does but does not give its address. Advertising an admin login invites password attacks.

Found on the Giftism site while reviewing:
- **The logo is broken.** The image file returns "404 not found", so visitors see a placeholder gift icon.
- **Search engines are blocked.** `robots.txt` disallows everything. That is right before launch and must change at launch.

## 12. Design of the new pages

**One red thread.** It starts from the red dot in the logo, is tangled at the top, gets pulled straight, and runs down the page to the contact button. Each project changes its material:

| Section | Drawn as |
|---|---|
| Printing and packaging | A flat carton that folds into a box |
| PCB | A circuit board with the order as a signal |
| Embroidery | Satin stitch on indigo cloth |
| Machine monitoring | A twelve-head machine whose threads the visitor can break |
| Giftism | Gift wrap and ribbon around real screenshots |
| Promises | A red account book |
| Technical overview | Layers lifted apart, a cross-stitch chart, plugs and locks |

The display type is Anek Latin, from an Indian type foundry. The thread, colours and type live in `components/home/home.module.css`.

## 13. Open items

| Item | Who |
|---|---|
| Confirm the promises in the account book, especially telling a client when new software is not needed | VP Informatics |
| Collect two or three real testimonials with permission | VP Informatics |
| Confirm the public address. The older site says Gandhinagar, Gujarat | VP Informatics |
| Confirm the older site's claims ("10+ years", "50+ projects") before reusing them | VP Informatics |
| Confirm Giftism agrees to be named | VP Informatics |
| Fix the Giftism logo; allow search engines at launch | Giftism project |
| Shorten titles and descriptions on existing case study and product pages | Next website update |
| Make the new page the home page | After your review |

**Switching the home page:** render `NewHome` in `app/page.jsx` with its metadata pointing to `/`, redirect `/custom-software-solutions` to `/` permanently in `next.config.mjs`, then update the links in `navLinks` and the sitemap.
