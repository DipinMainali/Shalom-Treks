# Shalom Treks: Market Gap Report (Trekking & Adventure Travel, Nepal)

**Status:** v1. It is based on desk research (web search across operator sites, industry blogs, traveller forums and regulation sources). A live browser audit of 12 competitor sites was planned but blocked because Chrome remote debugging was not approved. Findings marked *(desk)* should be re-checked against live sites before launch.

## 1. Market context

| Fact | Implication for design | Source type |
|---|---|---|
| Hundreds of Kathmandu/Pokhara agencies use near-identical WordPress templates and stock Himalaya photos ("template trap") | Differentiation must come from **proof** (people, numbers, process), not scenery | Nepali web agencies (rewasoft, apsan) *(desk)* |
| Since 2023, foreign trekkers must hire a **licensed guide through a registered agency** in most national parks and conservation areas | Every traveller now *has* to choose an agency, so the choice is about trust, not price alone | Regulation explainers *(desk)* |
| e-TIMS is issued via agencies. Khumbu (Everest) uses the **Khumbu Pasang Lhamu Rural Municipality permit** plus the **Sagarmatha NP permit** instead of TIMS | Permits are confusing, so an explainer page builds authority | Regulation explainers *(desk)* |
| Peak climbing requires refundable garbage deposits (about USD 500 for NMA peaks, about USD 4,000 for Everest) | A "rules and money" explainer helps expedition upsell | Regulation explainers *(desk)* |
| Israeli travellers are a large, recurring segment (post-army "big trip", peaks around Passover and Sukkot). Chabad Kathmandu acts as a community and emergency anchor | Identity-specific UX (Hebrew, kosher, Shabbat, holidays, Chabad proximity) is a moat | Community and news sources *(desk)* |
| Global brands (Intrepid, G Adventures, Exodus) offer polished UX but generic Nepal content and premium prices. Marketplaces (TourRadar, Bookmundi) commoditise operators into cards | A local operator with global-grade UX plus local proof can win both | Desk review |

## 2. Top traveller complaints and anxieties

1. **Hidden costs after the deposit.** Permits, Lukla flights, porter wages, tips, meals and hot showers or Wi-Fi at teahouses get added later.
2. **"Is this agency real?"** WhatsApp-only operators with no office, licence number or named team.
3. **Salesperson-to-operations hand-off.** The person who sold the trip vanishes and an unknown freelance guide appears.
4. **"Can I physically do this?"** Fear of altitude sickness, of holding a group back, of failing.
5. **Safety and rescue.** Who calls the helicopter, who pays, and is my insurance valid above 5,000 m?
6. **Uncertainty before departure.** What to pack, which documents, what happens on arrival.
7. **Family worry.** Days without signal, and parents can't see if their child is OK.
8. **Unverifiable reviews.** Pasted testimonials with no link to the reviewer or the trip.

## 3. Capability matrix (desk assessment, to verify live)

Legend: ● strong, ◐ partial, ○ absent or weak

| Capability | Typical Nepal local operator | Global adventure brand | Marketplace | **Shalom Treks v2 target** |
|---|---|---|---|---|
| All-in price transparency (permits, flights, porter, tips) | ○ | ◐ | ◐ | ● Itemised "price receipt" |
| Verifiable credentials (licence, TAAN, office) | ◐ badge images | ● | ◐ | ● Trust & Credentials hub |
| Fitness / readiness self-check | ○ | ◐ grading only | ○ | ● Readiness check plus training plan |
| Altitude profile & AMS guidance per day | ◐ text | ◐ | ○ | ● Day-by-day altitude chart plus safety center |
| Interactive route map | ◐ static image | ● | ◐ | ● Map split view |
| Custom trip builder with live price | ○ enquiry form | ◐ | ◐ (kimkim-style) | ● (exists, extend) |
| Named guide profiles assigned to the trip | ○ | ◐ | ○ | ● "Your guide" plus directory |
| Group / solo matching | ○ | ◐ group trips | ○ | ● Join-a-group with traveller mix |
| Verified, segmentable reviews | ○ | ● | ● | ● "People like me" filter |
| Hebrew / RTL and cultural fit | ◐ few agencies | ○ | ○ | ● Israeli Traveller Hub |
| Post-booking traveller portal | ○ | ◐ | ◐ | ● Countdown, checklist, payments, documents |
| Live trek check-ins / family share | ○ | ○ | ○ | ● *(PROPOSED)* |
| Porter welfare / impact proof | ◐ claims | ◐ | ○ | ● "Where your money goes" |
| Post-trip closure (certificate, story, referral) | ○ | ◐ | ○ | ● Memories page |

## 4. Gaps → features → pages

| Gap | Feature | Design frame(s) |
|---|---|---|
| G1 Hidden costs | Itemised price receipt, "no surprises" guarantee wording (OPEN DECISION: guarantee terms) | D5, T5, B3 |
| G2 Legitimacy | Credentials hub with placeholders for licence, PAN, TAAN and office photos | T1 |
| G3 Text walls | Modular itinerary (altitude, hours, teahouse, meals) | D5, D4 |
| G4 Capability fear | Readiness check plus 8-week plan | D3 |
| G5 Safety | Altitude & Safety Center, insurance step in checkout | T2, B2 |
| G6 Anonymous guides | Guide directory and profile, "Your guide" on trip and portal | T3, D5, B5 |
| G7 Fake-feeling reviews | Verified reviews with trip/date badges and persona filter | T4 |
| G8 Loneliness | Join a group / solo match | C2 |
| G9 Pre-trip uncertainty | "What happens next", portal, packing list | B4, B5, B6 |
| G10 Family worry | Tracker and family share link *(PROPOSED)* | O1, O2 |
| G11 Identity | Israeli Traveller Hub (Hebrew RTL) | C1 |
| G12 Ethics | Impact and porter welfare | C4, T5 |
| G13 Choice overload | Find-My-Trek quiz, compare, season planner | D2, D6, D7 |
| G14 No closure | Certificate, story, review, referral | O3 |
| G15 Rule confusion | Nepal Trekking Rules explainer | T6, D8 |
