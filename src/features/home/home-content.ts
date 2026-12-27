import type { Locale } from "@/lib/i18n/config";
import type { GuidePortraitKey } from "@/features/home/home-images";

/**
 * Homepage editorial copy (English / Hebrew).
 *
 * Status legend (AGENTS.md):
 * - CONFIRMED: reuses statements that already exist in messages/*.json.
 * - PROPOSED: new marketing copy, no business policy or factual claim.
 * - OPEN DECISION: placeholder content that needs real data before launch
 *   (departure dates, verified testimonials, blog articles, newsletter
 *   delivery). These blocks are visibly labelled on the page.
 */
export interface HomeCopy {
  hero: {
    exploreTrips: string;
    buildTrip: string;
    scroll: string;
  };
  heroDawn: {
    liveChip: string;
    primaryCta: string;
    secondaryCta: string;
    fearPills: Array<{ title: string; subtitle: string }>;
    readinessCard: {
      eyebrow: string;
      badge: string;
      sampleTag: string;
      score: string;
      readyLabel: string;
      matchPrefix: string;
      matchTrek: string;
      description: string;
      chips: string[];
      cta: string;
    };
  };
  search: {
    heading: string;
    subheading: string;
    resultsMany: string; // {count}
    resultsOne: string;
    resultsNone: string;
    reset: string;
  };
  carousel: { previous: string; next: string };
  trust: { items: Array<{ title: string; text: string }> };
  trustStrip: {
    items: Array<{
      title: string;
      subtitle: string;
      placeholder?: string;
    }>;
  };
  threePaths: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    cards: Array<{
      num: string;
      title: string;
      text: string;
      cta: string;
      href: string;
      image: string;
      dark?: boolean;
    }>;
  };
  featuredFilters: {
    chips: Array<{ label: string; href: string }>;
  };
  honestPromise: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    lead: string;
    points: string[];
    cta: string;
    receipt: {
      sampleBadge: string;
      title: string;
      quoteRef: string;
      includedGroup: string;
      optionalGroup: string;
      includedLines: Array<{ label: string; amount: string }>;
      optionalLines: Array<{ label: string; amount: string }>;
      totalLabel: string;
      totalSub: string;
      totalAmount: string;
    };
  };
  realGuides: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    lead: string;
    stats: Array<{ value: string; label: string; ltr?: boolean }>;
    cta: string;
    placeholderNote: string;
    placeholderBadge: string;
    guides: Array<{
      slug: string;
      name: string;
      meta: string;
      badges: string[];
      portrait: GuidePortraitKey;
    }>;
  };
  safetyNet: {
    eyebrow: string;
    heading: string;
    lead: string;
    steps: Array<{ tag: string; title: string; text: string; tinted?: boolean }>;
    cta: string;
  };
  israeliHub: {
    eyebrow: string;
    heading: string;
    lead: string;
    chips: string[];
    primaryCta: string;
    secondaryCta: string;
    note: string;
  };
  stories: {
    eyebrow: string;
    heading: string;
    sampleTag: string;
    cta: string;
    items: Array<{
      tag: string;
      title: string;
      meta: string;
      photo: "summitHiker" | "nepalPrayerFlags" | "expeditionCampTent" | "kathmanduStupa" | "hikersTrail";
    }>;
  };
  humanCta: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    lead: string;
    whatsappCta: string;
    callCta: string;
  };
  experiences: { eyebrow: string; heading: string; subheading: string };
  why: {
    eyebrow: string;
    heading: string;
    points: string[];
  };
  builder: {
    chips: string[];
    daysLabel: string;
    travelersLabel: string;
    previewNote: string;
    routeStart: string;
    routeEnd: string;
  };
  how: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: Array<{ title: string; text: string }>;
  };
  departures: {
    eyebrow: string;
    heading: string;
    subheading: string;
    datesPending: string;
    ask: string;
    joinDeparture: string;
    seatsLeft: string;
    fullLabel: string;
    openNote: string;
    groupLabel: string;
    calendarLink: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    captions: string[];
    placeholderNote: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    subheading: string;
    sampleTag: string;
    viewAll: string;
    personaChips: Array<{ label: string; slug: string }>;
    items: Array<{
      quote: string;
      name: string;
      meta: string;
      trip: string;
      initials: string;
      persona: string;
    }>;
  };
  guides: {
    eyebrow: string;
    heading: string;
    subheading: string;
    read: string;
    items: Array<{ tag: string; title: string; text: string; href: string }>;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: Array<{ q: string; a: string }>;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    text: string;
  };
  newsletter: {
    eyebrow: string;
    heading: string;
    text: string;
    placeholder: string;
    button: string;
    label: string;
    subscribed: string;
    invalid: string;
  };
  footer: {
    planHeading: string;
    howItWorks: string;
    faq: string;
    gallery: string;
    contactHeading: string;
    whatsapp: string;
    languages: string;
    rights: string;
  };
}

const en: HomeCopy = {
  hero: {
    exploreTrips: "Explore Trips",
    buildTrip: "Build Your Trip",
    scroll: "Scroll",
  },
  heroDawn: {
    liveChip: "Kathmandu team online · replies in Hebrew & English",
    primaryCta: "Can I do this trek?",
    secondaryCta: "Explore Trips",
    fearPills: [
      {
        title: "Altitude plan on every day",
        subtitle: "Oximeter checks · rest days built in",
      },
      {
        title: "Price you see = price you pay",
        subtitle: "Permits, flights & porter shown",
      },
    ],
    readinessCard: {
      eyebrow: "Trek Readiness",
      badge: "2 min",
      sampleTag: "Sample",
      score: "72",
      readyLabel: "ready",
      matchPrefix: "Illustrative match:",
      matchTrek: "Annapurna Base Camp",
      description:
        "Self-check across 6 planning questions: walking habits, stairs, altitude history, and pace preference.",
      chips: ["+ 8-week plan", "3 matched treks"],
      cta: "Take the readiness check",
    },
  },
  search: {
    heading: "Find your trail",
    subheading: "Choose what matters. We match it against our current trips.",
    resultsMany: "{count} trips match",
    resultsOne: "1 trip matches",
    resultsNone: "No trips match yet. Try widening a filter.",
    reset: "Reset",
  },
  carousel: { previous: "Previous destination", next: "Next destination" },
  trust: {
    items: [
      {
        title: "Hebrew & English",
        text: "Plan in the language you are most comfortable with.",
      },
      {
        title: "Classic & custom routes",
        text: "Follow a proven trek or shape your own itinerary.",
      },
      {
        title: "Details upfront",
        text: "Duration, difficulty and altitude before you enquire.",
      },
      {
        title: "Kathmandu-based team",
        text: "People on the ground who know the trails.",
      },
    ],
  },
  trustStrip: {
    items: [
      {
        title: "Govt. licensed agency",
        subtitle: "DoT licence",
        placeholder: "[No. to supply]",
      },
      {
        title: "Meet your guide",
        subtitle: "Video call before you pay",
      },
      {
        title: "Daily health checks",
        subtitle: "SpO₂ + Lake Louise score",
      },
      {
        title: "Office in Thamel",
        subtitle: "Walk in for tea & answers",
      },
      {
        title: "עברית · English",
        subtitle: "WhatsApp · 07:00–23:00 NPT",
      },
    ],
  },
  threePaths: {
    eyebrow: "Start where you are",
    heading: "Three honest ways to begin.",
    headingAccent: "No pressure, no spam.",
    cards: [
      {
        num: "01 · 2 MIN",
        title: '"I\'m not sure I can do it."',
        text: "Readiness self-check, matched treks, and an 8-week training plan you can start today.",
        cta: "Check my readiness",
        href: "/readiness",
        image: "/images/isometric/step-party-dates.png",
      },
      {
        num: "02 · 4 MIN",
        title: '"I know roughly what I want."',
        text: "Find-My-Trek quiz narrows routes down to your top 3, then compare side by side.",
        cta: "Find my trek",
        href: "/find-my-trek",
        image: "/images/isometric/step-route-select.png",
        dark: true,
      },
      {
        num: "03 · 6 MIN",
        title: '"I want it my way."',
        text: "Build day by day with live USD pricing. Save a 14-day quote snapshot and decide later.",
        cta: "Open trip builder",
        href: "/trip-builder",
        image: "/images/isometric/step-addons-customize.png",
      },
    ],
  },
  featuredFilters: {
    chips: [
      { label: "All treks", href: "/trips" },
      { label: "First trek", href: "/trips?difficulty=MODERATE" },
      { label: "Under 7 days", href: "/trips?duration=SHORT" },
      { label: "High passes", href: "/trips?elevation=ABOVE_5000" },
      { label: "Shabbat-friendly pacing", href: "/trips?shabbat=1" },
    ],
  },
  honestPromise: {
    eyebrow: "The honest price promise",
    heading: "The number you see is",
    headingAccent: "the number you pay.",
    lead: "Many quotes leave out permits, Lukla flights, or porter insurance until you arrive in Kathmandu. Every line item is calculated upfront in USD before you share an email.",
    points: [
      "Permits, e-TIMS & municipality fees itemised",
      "Domestic flights with weather-delay plan",
      "Porter wage, insurance & gear allowance",
      "Suggested tips shown, never added silently",
    ],
    cta: "Where your money goes",
    receipt: {
      sampleBadge: "Illustrative Sample",
      title: "EBC Classic · 14 days · per person",
      quoteRef: "SAMPLE ST-2027-0412",
      includedGroup: "Included (sample breakdown)",
      optionalGroup: "Your choice",
      includedLines: [
        { label: "Licensed guide (14 days)", amount: "$420" },
        { label: "Porter, 1 per 2 trekkers (wage + ins.)", amount: "$190" },
        { label: "Kathmandu ⇄ Lukla flights", amount: "$436" },
        { label: "Sagarmatha NP + Khumbu permits", amount: "$50" },
        { label: "Teahouses (12 nights) + 3 meals/day", amount: "$684" },
        { label: "Daily SpO₂ checks · first-aid · sat-msg", amount: "$110" },
      ],
      optionalLines: [
        { label: "Private room upgrade", amount: "+$140" },
        { label: "Suggested team tips (guidance only)", amount: "~$150" },
      ],
      totalLabel: "All-in sample total",
      totalSub: "Authoritative USD · locked 14 days once quoted",
      totalAmount: "$1,890",
    },
  },
  realGuides: {
    eyebrow: "Real faces, not logos",
    heading: "The person who answers your WhatsApp is",
    headingAccent: "on the trail with you.",
    lead: "Meet your assigned guide on a video call and review their trail experience before you pay a deposit.",
    stats: [
      { value: "11", label: "avg. yrs guiding (sample)", ltr: true },
      { value: "100%", label: "first-aid focus", ltr: true },
      { value: "EN/HE", label: "bilingual briefings", ltr: true },
    ],
    cta: "Meet all guides",
    placeholderNote:
      "Guide names, portraits & certifications shown here are illustrative until verified staff profiles are supplied.",
    placeholderBadge: "Placeholder",
    guides: [
      {
        slug: "pemba-s",
        name: "Pemba S.",
        meta: "Everest specialist · 14 yrs · EN/HE basics",
        badges: ["NMA [to supply]", "WFR"],
        portrait: "pemba",
      },
      {
        slug: "sita-g",
        name: "Sita G.",
        meta: "Annapurna · 9 yrs · female guide",
        badges: ["Licensed [to supply]", "First-aid"],
        portrait: "sita",
      },
      {
        slug: "ang-d",
        name: "Ang D.",
        meta: "High passes · 17 yrs · fluent Hebrew",
        badges: ["NMA [to supply]", "Rescue"],
        portrait: "ang",
      },
      {
        slug: "ram-t",
        name: "Ram T.",
        meta: "Langtang · 8 yrs · culture specialist",
        badges: ["Licensed [to supply]", "First-aid"],
        portrait: "ram",
      },
    ],
  },
  safetyNet: {
    eyebrow: "Your safety net",
    heading: "What happens if something goes wrong?",
    lead: "The question nobody asks out loud. Here is our step-by-step mountain safety protocol.",
    steps: [
      {
        tag: "STEP 1 · EVERY EVENING",
        title: "SpO₂ & symptom check",
        text: "Guide logs oxygen level and Lake Louise score every evening above 3,000 m.",
      },
      {
        tag: "STEP 2 · IF SCORES DROP",
        title: "Rest or descend plan",
        text: "Strict stop-rule: never ascend with worsening AMS symptoms. Spare acclimatization day built in.",
      },
      {
        tag: "STEP 3 · EMERGENCY",
        title: "Sat-messenger to ops",
        text: "Guide alerts Kathmandu ops via satellite messenger to coordinate with your evacuation insurer.",
      },
      {
        tag: "STEP 4 · FAMILY",
        title: "Your people are told",
        text: "Your nominated emergency contact receives updates in Hebrew or English promptly.",
        tinted: true,
      },
    ],
    cta: "Visit the Altitude & Safety Center",
  },
  israeliHub: {
    eyebrow: "For Israeli Travellers · R-C1",
    heading: "Feel at home, even at 5,000 meters.",
    lead: "Hebrew pre-trek briefings by Zoom or in Thamel, honest 3-tier kosher coordination, Shabbat-friendly acclimatization stops, and proximity to Chabad Kathmandu & Pokhara.",
    chips: [
      "Hebrew briefings",
      "3-tier kosher guide",
      "Shabbat rest stops",
      "Passover & Sukkot",
      "Post-army smart budget",
    ],
    primaryCta: "Explore Shabbat & Kosher Guide",
    secondaryCta: "Filter Shabbat-friendly treks",
    note: "Honest notice: mountain teahouses have shared kitchens with no rabbinical certification. Chabad proximity notes are factual only with no official affiliation.",
  },
  stories: {
    eyebrow: "Trail stories",
    heading: "Stories & dispatches from the high valleys",
    sampleTag: "Sample layout",
    cta: "All trail stories",
    items: [
      {
        tag: "Story · 6 min read",
        title: '"Turning around 200 m before the pass was the smartest call of the trek."',
        meta: "Yael & Tom · Annapurna Circuit (Sample)",
        photo: "summitHiker",
      },
      {
        tag: "Photo essay",
        title: "A quiet Shabbat in Namche Bazaar",
        meta: "3,440 m acclimatization day",
        photo: "nepalPrayerFlags",
      },
      {
        tag: "Field note",
        title: "What sleeping at 5,164 m actually feels like",
        meta: "Gorak Shep & Kala Patthar",
        photo: "expeditionCampTent",
      },
      {
        tag: "City prep",
        title: "Kathmandu in 48 hours before trailhead",
        meta: "Gear, permits & Thamel",
        photo: "kathmanduStupa",
      },
      {
        tag: "Impact",
        title: "The porters who carry the Himalaya",
        meta: "20 kg load cap & gear standards",
        photo: "hikersTrail",
      },
    ],
  },
  humanCta: {
    eyebrow: "Talk to a human",
    heading: "Not ready to book?",
    headingAccent: "Good.",
    lead: "Ask us the honest questions first. A trek planner in Kathmandu replies in Hebrew or English with zero obligation and zero spam.",
    whatsappCta: "Chat with a planner",
    callCta: "Send a custom enquiry",
  },
  experiences: {
    eyebrow: "Travel experiences",
    heading: "One destination. Many ways to explore.",
    subheading:
      "From classic trails to fully private journeys, pick the rhythm that suits you.",
  },
  why: {
    eyebrow: "Why choose Shalom Treks",
    heading: "Built around the traveler, not the brochure",
    points: [
      "Browse and plan in English or Hebrew",
      "Start from a recommended route or build your own",
      "Review the route details before you request a quotation",
      "Reach a Kathmandu-based team through WhatsApp",
    ],
  },
  builder: {
    chips: ["Private porter", "Jeep upgrade", "Teahouse comfort", "Gear kit"],
    daysLabel: "Days",
    travelersLabel: "Travelers",
    previewNote: "Illustrative preview of the builder",
    routeStart: "Kathmandu",
    routeEnd: "Your summit",
  },
  how: {
    eyebrow: "How it works",
    heading: "From first idea to the trailhead",
    subheading: "Four clear steps, with a real person available at every one.",
    steps: [
      {
        title: "Choose a route",
        text: "Browse treks and tours, or start with a blank page.",
      },
      {
        title: "Make it yours",
        text: "Adjust duration, travelers and add-ons in the trip builder.",
      },
      {
        title: "Request a quote",
        text: "Send your plan and receive a formal quotation reference.",
      },
      {
        title: "Confirm and go",
        text: "Review the quote, secure your booking and pack your boots.",
      },
    ],
  },
  departures: {
    eyebrow: "Upcoming group departures",
    heading: "Walk with others, on a planned route",
    subheading:
      "Fixed-departure routes for travelers who prefer to join a group.",
    datesPending: "Dates to be announced",
    ask: "Ask about dates",
    joinDeparture: "Join / Customize",
    seatsLeft: "seats left",
    fullLabel: "Full",
    openNote:
      "Need different dates? Open the Trip Builder to arrange a private departure on your schedule.",
    groupLabel: "Group departure",
    calendarLink: "View full departures calendar",
  },
  gallery: {
    eyebrow: "Travel stories & photography",
    heading: "Moments from the high country",
    subheading:
      "Prayer flags, long ridgelines and the quiet that comes with altitude.",
    captions: [
      "Prayer flags above the trail",
      "A morning on the Khumbu path",
      "Cairns, wind and open sky",
      "Annapurna in clear light",
      "Mountain stillness",
    ],
    placeholderNote: "Sample photography. Shalom Treks photo library coming soon.",
  },
  testimonials: {
    eyebrow: "Verified testimonials (Sample)",
    heading: "Hear from travellers like you",
    subheading:
      "Sample review layout. Real reviews appear here once travelers have completed a trip and been verified by our team.",
    sampleTag: "Sample · Illustrative",
    viewAll: "See review policy & sample hub",
    personaChips: [
      { label: "First trek", slug: "first-trek" },
      { label: "50+", slug: "50-plus" },
      { label: "Solo travellers", slug: "solo-women" },
      { label: "Israeli groups", slug: "israeli" },
      { label: "Families", slug: "families" },
    ],
    items: [
      {
        quote:
          "Sample layout: 'I was anxious about the altitude. My guide checked SpO₂ every night and we paced our rest day without any pressure.'",
        name: "Dana L. (Sample)",
        meta: "First trek · Haifa",
        trip: "Everest Base Camp",
        initials: "DL",
        persona: "First trek",
      },
      {
        quote:
          "Sample layout: 'Every permit, porter wage, and flight line item was clear upfront in USD before we paid a deposit.'",
        name: "Maya K. (Sample)",
        meta: "Solo trekker",
        trip: "Annapurna Base Camp",
        initials: "MK",
        persona: "Solo travellers",
      },
      {
        quote:
          "Sample layout: 'Shabbat rest in Namche and realistic kosher guidance made planning from Israel completely stress-free.'",
        name: "Noa B. (Sample)",
        meta: "Post-army group · Tel Aviv",
        trip: "Langtang Valley",
        initials: "NB",
        persona: "Israeli groups",
      },
    ],
  },
  guides: {
    eyebrow: "Travel guides & blog",
    heading: "Plan smarter before you pack",
    subheading: "Starting points for choosing a region, a route and a pace.",
    read: "Explore",
    items: [
      {
        tag: "Regions",
        title: "Choosing your Himalayan region",
        text: "Compare Annapurna, Everest and Langtang side by side.",
        href: "/guides#regions",
      },
      {
        tag: "Permits",
        title: "TIMS, ACAP & national park permits",
        text: "What mountain paperwork is required before hitting the trail.",
        href: "/guides#permits",
      },
      {
        tag: "Packing",
        title: "What to pack for the high trails",
        text: "Layering, footwear, altitude basics, and gear add-on options.",
        href: "/guides#packing",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked questions",
    heading: "Good questions, straight answers",
    items: [
      {
        q: "Can I plan my trip in Hebrew?",
        a: "Yes. The whole site is available in Hebrew and English, and you can contact the team while you plan.",
      },
      {
        q: "Can I customise a route?",
        a: "Yes. Start from a recommended trek or from scratch in the trip builder, then request a quotation for your version.",
      },
      {
        q: "Which currency are prices shown in?",
        a: "Prices currently display in USD. ILS and NPR are shown for reference only and are not applied.",
      },
      {
        q: "How does booking work?",
        a: "You request a quotation, review it, then continue to the booking page. Online payment is currently running in sandbox mode while the gateway is being connected.",
      },
      {
        q: "Do you run group departures?",
        a: "Planned group departures are listed on the Departures page. Ask through the enquiry form for custom or private group dates.",
      },
      {
        q: "How do I reach the team?",
        a: "Use the contact page or WhatsApp. The team is based in Kathmandu, Nepal.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready when you are",
    heading: "Your next adventure starts here",
    text: "Pick a route, shape it your way and let the mountains do the rest.",
  },
  newsletter: {
    eyebrow: "Newsletter",
    heading: "Trail notes, straight to your inbox",
    text: "Seasonal route ideas and new departures. No spam.",
    placeholder: "you@example.com",
    button: "Subscribe",
    label: "Email address",
    subscribed:
      "Thank you! Your email has been saved to our seasonal trail updates list.",
    invalid: "Please enter a valid email address.",
  },
  footer: {
    planHeading: "Plan",
    howItWorks: "How it works",
    faq: "FAQ",
    gallery: "Photography",
    contactHeading: "Get in touch",
    whatsapp: "WhatsApp & contact",
    languages: "Hebrew · English",
    rights: "All rights reserved.",
  },
};

const he: HomeCopy = {
  hero: {
    exploreTrips: "גלו טיולים",
    buildTrip: "בנו את הטיול שלכם",
    scroll: "גללו",
  },
  heroDawn: {
    liveChip: "הצוות בקטמנדו זמין עכשיו · מענה בעברית ובאנגלית",
    primaryCta: "האם הטרק מתאים לי?",
    secondaryCta: "גלו טיולים",
    fearPills: [
      {
        title: "תוכנית גובה בכל יום",
        subtitle: "בדיקות חמצן · ימי מנוחה מובנים",
      },
      {
        title: "המחיר שרואים = המחיר שמשלמים",
        subtitle: "אישורים, טיסות וסבלים מוצגים מראש",
      },
    ],
    readinessCard: {
      eyebrow: "בדיקת מוכנות לטרק",
      badge: "2 דק׳",
      sampleTag: "דוגמה",
      score: "72",
      readyLabel: "מוכנות",
      matchPrefix: "התאמה להמחשה:",
      matchTrek: "אנאפורנה בייס קמפ",
      description:
        "בדיקה עצמית ב-6 שאלות: הרגלי הליכה, מדרגות, ניסיון גובה והעדפת קצב.",
      chips: ["+ תוכנית 8 שבועות", "3 מסלולים תואמים"],
      cta: "בדקו את המוכנות שלכם",
    },
  },
  search: {
    heading: "מצאו את השביל שלכם",
    subheading: "בחרו מה חשוב לכם, ואנחנו נתאים מול הטיולים הקיימים.",
    resultsMany: "{count} טיולים מתאימים",
    resultsOne: "טיול אחד מתאים",
    resultsNone: "אין עדיין טיולים מתאימים. נסו להרחיב סינון.",
    reset: "איפוס",
  },
  carousel: { previous: "היעד הקודם", next: "היעד הבא" },
  trust: {
    items: [
      {
        title: "עברית ואנגלית",
        text: "מתכננים בשפה הנוחה לכם.",
      },
      {
        title: "מסלולים קלאסיים ומותאמים",
        text: "הולכים במסלול מוכר או מעצבים מסלול משלכם.",
      },
      {
        title: "הפרטים מראש",
        text: "משך, רמת קושי וגובה לפני שפונים אלינו.",
      },
      {
        title: "צוות מבוסס בקטמנדו",
        text: "אנשים בשטח שמכירים את השבילים.",
      },
    ],
  },
  trustStrip: {
    items: [
      {
        title: "סוכנות מורשית בנפאל",
        subtitle: "רישיון DoT",
        placeholder: "[מס׳ להשלמה]",
      },
      {
        title: "פוגשים את המדריך",
        subtitle: "שיחת וידאו לפני תשלום",
      },
      {
        title: "בדיקת בריאות יומית",
        subtitle: "סטורציה SpO₂ + מדד Lake Louise",
      },
      {
        title: "משרד בטאמל, קטמנדו",
        subtitle: "קפה ותשובות פנים אל פנים",
      },
      {
        title: "עברית · English",
        subtitle: "וואטסאפ · 07:00–23:00 NPT",
      },
    ],
  },
  threePaths: {
    eyebrow: "התחילו מהמקום שלכם",
    heading: "שלוש דרכים כנות להתחיל.",
    headingAccent: "בלי לחץ ובלי ספאם.",
    cards: [
      {
        num: "01 · 2 דק׳",
        title: '"אני לא בטוח/ה שאצליח."',
        text: "שאלון מוכנות עצמי, מסלולים מתאימים ותוכנית אימון של 8 שבועות.",
        cta: "בדיקת מוכנות",
        href: "/readiness",
        image: "/images/isometric/step-party-dates.png",
      },
      {
        num: "02 · 4 דק׳",
        title: '"יש לי כיוון כללי."',
        text: "שאלון התאמה שמצמצם את המסלולים לשלושת המתאימים ביותר להשוואה.",
        cta: "מצאו לי טרק",
        href: "/find-my-trek",
        image: "/images/isometric/step-route-select.png",
        dark: true,
      },
      {
        num: "03 · 6 דק׳",
        title: '"אני רוצה בדרך שלי."',
        text: "בנו יום אחר יום עם מחיר שקוף בדולר ושמרו הצעה ל-14 יום.",
        cta: "פתיחת בונה הטיולים",
        href: "/trip-builder",
        image: "/images/isometric/step-addons-customize.png",
      },
    ],
  },
  featuredFilters: {
    chips: [
      { label: "כל הטרקים", href: "/trips" },
      { label: "טרק ראשון", href: "/trips?difficulty=MODERATE" },
      { label: "עד 6 ימים", href: "/trips?duration=SHORT" },
      { label: "מעברי הרים גבוהים", href: "/trips?elevation=ABOVE_5000" },
      { label: "קצב מותאם לשבת", href: "/trips?shabbat=1" },
    ],
  },
  honestPromise: {
    eyebrow: "הבטחת המחיר השקוף",
    heading: "המספר שאתם רואים הוא",
    headingAccent: "המספר שאתם משלמים.",
    lead: "הצעות רבות משמיטות אישורי שמורה, טיסות פנים או ביטוח סבלים עד שמגיעים לקטמנדו. אצלנו כל סעיף מחושב מראש בדולר עוד לפני שמשאירים מייל.",
    points: [
      "פירוט אישורים, e-TIMS ואגרות מקומיות",
      "טיסות פנים כולל יום גיבוי למזג אוויר",
      "שכר סבל, ביטוח וציוד מוצגים בגלוי",
      "המלצה לטיפים מוצגת מראש, ללא הפתעות",
    ],
    cta: "לאן הולך הכסף שלכם",
    receipt: {
      sampleBadge: "פירוט להמחשה",
      title: "אוורסט בייס קמפ · 14 יום · למשתתף",
      quoteRef: "SAMPLE ST-2027-0412",
      includedGroup: "כלול (פירוט לדוגמה)",
      optionalGroup: "לבחירתכם",
      includedLines: [
        { label: "מדריך מורשה (14 ימים)", amount: "$420" },
        { label: "סבל 1:2 (שכר + ביטוח)", amount: "$190" },
        { label: "טיסות קטמנדו ⇄ לוקלה", amount: "$436" },
        { label: "אישורי סגארמאטה וח׳ומבו", amount: "$50" },
        { label: "בתי תה (12 לילות) + 3 ארוחות ביום", amount: "$684" },
        { label: "בדיקות SpO₂ יומיות · עזרה ראשונה · לוויין", amount: "$110" },
      ],
      optionalLines: [
        { label: "שדרוג לחדר פרטי", amount: "+$140" },
        { label: "טיפ מומלץ לצוות (להערכה בלבד)", amount: "~$150" },
      ],
      totalLabel: "סה״כ לדוגמה",
      totalSub: "מחיר רשמי בדולר · נעול ל-14 יום מרגע הצעה",
      totalAmount: "$1,890",
    },
  },
  realGuides: {
    eyebrow: "פנים אמיתיות, לא לוגו",
    heading: "האדם שעונה לכם בוואטסאפ הוא",
    headingAccent: "מי שהולך איתכם על השביל.",
    lead: "פגשו את המדריך המיועד בשיחת וידאו ועברו על הניסיון שלו עוד לפני שמשלמים מקדמה.",
    stats: [
      { value: "11", label: "שנות הדרכה בממוצע (דוגמה)", ltr: true },
      { value: "100%", label: "מיקוד בעזרה ראשונה", ltr: true },
      { value: "עב/אנ", label: "תדריך דו-לשוני", ltr: false },
    ],
    cta: "לכל המדריכים",
    placeholderNote:
      "השמות, התמונות וההסמכות המוצגים כאן הם להמחשה עד להשלמת פרופילי צוות מאומתים.",
    placeholderBadge: "להמחשה",
    guides: [
      {
        slug: "pemba-s",
        name: "פמבה ס.",
        meta: "מומחה אוורסט · 14 שנה · אנגלית ועברית בסיסית",
        badges: ["NMA [להשלמה]", "WFR"],
        portrait: "pemba",
      },
      {
        slug: "sita-g",
        name: "סיטה ג.",
        meta: "אנאפורנה · 9 שנים · מדריכה אישה",
        badges: ["רישיון [להשלמה]", "עזרה ראשונה"],
        portrait: "sita",
      },
      {
        slug: "ang-d",
        name: "אנג ד.",
        meta: "מעברים גבוהים · 17 שנה · עברית שוטפת",
        badges: ["NMA [להשלמה]", "חילוץ"],
        portrait: "ang",
      },
      {
        slug: "ram-t",
        name: "ראם ט.",
        meta: "לנגטנג · 8 שנים · מומחה תרבות מקומית",
        badges: ["רישיון [להשלמה]", "עזרה ראשונה"],
        portrait: "ram",
      },
    ],
  },
  safetyNet: {
    eyebrow: "רשת הביטחון שלכם",
    heading: "מה קורה אם משהו משתבש בדרך?",
    lead: "השאלה שכולם חושבים עליה. הנה פרוטוקול הבטיחות שלנו בהרים, שלב אחר שלב.",
    steps: [
      {
        tag: "שלב 1 · כל ערב",
        title: "בדיקת SpO₂ ותסמינים",
        text: "המדריך מתעד רמת חמצן ומדד Lake Louise בכל ערב מעל 3,000 מ׳.",
      },
      {
        tag: "שלב 2 · אם המדדים יורדים",
        title: "תוכנית מנוחה או ירידה",
        text: "כלל ברזל: לא ממשיכים לעלות עם תסמינים מחמירים. ימי התאקלמות וגיבוי מובנים.",
      },
      {
        tag: "שלב 3 · חירום",
        title: "התקשרות לוויינית לחדר המצב",
        text: "המדריך מזעיק תיאום חילוץ מקטמנדו מול חברת הביטוח שלכם.",
      },
      {
        tag: "שלב 4 · המשפחה",
        title: "הקרובים מעודכנים",
        text: "איש הקשר שהגדרתם מקבל עדכון מסודר בעברית או באנגלית בהקדם.",
        tinted: true,
      },
    ],
    cta: "למרכז הבטיחות והגובה",
  },
  israeliHub: {
    eyebrow: "למטיילים מישראל · R-C1",
    heading: "מרגישים בבית, גם בגובה 5,000 מטר.",
    lead: "תדריך בעברית בזום או בטאמל, תיאום אוכל כשר מציאותי ב-3 רמות, ימי מנוחה בשבת ומידע מיקומי על בית חב״ד בקטמנדו ובפוקרה.",
    chips: [
      "תדריך בעברית",
      "מדריך כשרות מציאותי",
      "מנוחת שבת בשביל",
      "פסח וסוכות",
      "טיול אחרי צבא",
    ],
    primaryCta: "למדריך השבת והכשרות המלא",
    secondaryCta: "סינון מסלולים מותאמי שבת",
    note: "שקיפות מלאה: בבתי התה בהרים המטבחים משותפים ואין תעודת כשרות. המידע על בתי חב״ד הוא גיאוגרפי בלבד וללא שיוך רשמי.",
  },
  stories: {
    eyebrow: "סיפורי שבילים",
    heading: "רשמים מהעמקים הגבוהים",
    sampleTag: "תצוגת דוגמה",
    cta: "לכל סיפורי המסע",
    items: [
      {
        tag: "כתבה · 6 דק׳ קריאה",
        title: '"הפנייה אחורה 200 מ׳ לפני המעבר הייתה ההחלטה הכי חכמה במסע."',
        meta: "יעל ותום · סובב אנאפורנה (דוגמה)",
        photo: "summitHiker",
      },
      {
        tag: "יומן צילום",
        title: "שבת שקטה בנמצ׳ה בזאר",
        meta: "יום התאקלמות ב-3,440 מ׳",
        photo: "nepalPrayerFlags",
      },
      {
        tag: "מהשטח",
        title: "איך מרגישה לינה בגובה 5,164 מ׳",
        meta: "גוראק שפ וקאלה פאתאר",
        photo: "expeditionCampTent",
      },
      {
        tag: "הכנה בעיר",
        title: "48 שעות בקטמנדו לפני היציאה לשביל",
        meta: "ציוד, אישורים וטאמל",
        photo: "kathmanduStupa",
      },
      {
        tag: "אחריות",
        title: "הסבלים שנושאים את ההימלאיה",
        meta: "תקרת 20 ק״ג וסטנדרט ציוד",
        photo: "hikersTrail",
      },
    ],
  },
  humanCta: {
    eyebrow: "שיחה עם בן אדם",
    heading: "עוד לא מוכנים להזמין?",
    headingAccent: "מעולה.",
    lead: "שאלו אותנו את כל השאלות הכנות מראש. מתכנן מסלולים בקטמנדו עונה בעברית או באנגלית ללא התחייבות.",
    whatsappCta: "שיחה עם מתכנן",
    callCta: "שליחת בקשה מותאמת",
  },
  experiences: {
    eyebrow: "חוויות טיול",
    heading: "יעד אחד. הרבה דרכים לגלות.",
    subheading: "ממסלולים קלאסיים ועד מסעות פרטיים לגמרי, בחרו את הקצב שלכם.",
  },
  why: {
    eyebrow: "למה שלום טרקס",
    heading: "בנוי סביב המטייל, לא סביב החוברת",
    points: [
      "גלישה ותכנון בעברית או באנגלית",
      "מתחילים ממסלול מומלץ או בונים משלכם",
      "בודקים את פרטי המסלול לפני בקשת הצעת מחיר",
      "מגיעים לצוות בקטמנדו דרך וואטסאפ",
    ],
  },
  builder: {
    chips: ["סבל פרטי", "שדרוג ג׳יפ", "נוחות בבתי תה", "ערכת ציוד"],
    daysLabel: "ימים",
    travelersLabel: "מטיילים",
    previewNote: "הדגמה להמחשה של בונה הטיולים",
    routeStart: "קטמנדו",
    routeEnd: "הפסגה שלכם",
  },
  how: {
    eyebrow: "איך זה עובד",
    heading: "מהרעיון הראשון ועד נקודת היציאה",
    subheading: "ארבעה שלבים ברורים, ואדם אמיתי זמין בכל אחד מהם.",
    steps: [
      {
        title: "בוחרים מסלול",
        text: "עוברים על טרקים וטיולים, או מתחילים מדף ריק.",
      },
      {
        title: "מתאימים אישית",
        text: "משנים משך, מספר מטיילים ותוספות בבונה הטיולים.",
      },
      {
        title: "מבקשים הצעת מחיר",
        text: "שולחים את התוכנית ומקבלים מספר הצעה רשמי.",
      },
      {
        title: "מאשרים ויוצאים",
        text: "בודקים את ההצעה, מאבטחים הזמנה ואורזים נעליים.",
      },
    ],
  },
  departures: {
    eyebrow: "יציאות קבוצתיות קרובות",
    heading: "הולכים עם אחרים, במסלול מתוכנן",
    subheading: "מסלולי יציאה קבועה למי שמעדיף להצטרף לקבוצה.",
    datesPending: "התאריכים יפורסמו בהמשך",
    ask: "שאלו על תאריכים",
    joinDeparture: "הצטרפו / התאימו",
    seatsLeft: "מקומות פנויים",
    fullLabel: "מלא",
    openNote:
      "מעדיפים תאריכים אחרים? פתחו את בונה הטיולים לתכנון יציאה פרטית בתאריכים שלכם.",
    groupLabel: "יציאה קבוצתית",
    calendarLink: "ללוח היציאות המלא",
  },
  gallery: {
    eyebrow: "סיפורי מסע וצילום",
    heading: "רגעים מהרמות הגבוהות",
    subheading: "דגלי תפילה, רכסים אינסופיים והשקט שמגיע עם הגובה.",
    captions: [
      "דגלי תפילה מעל השביל",
      "בוקר בשביל הקומבו",
      "ערמות אבנים, רוח ושמיים פתוחים",
      "האנאפורנה באור צלול",
      "שקט הרים",
    ],
    placeholderNote: "צילומי דוגמה. ספריית התמונות של שלום טרקס בדרך.",
  },
  testimonials: {
    eyebrow: "המלצות מאומתות (דוגמה)",
    heading: "שמעו ממטיילים כמוכם",
    subheading:
      "תצוגת דוגמה. ביקורות אמיתיות יופיעו כאן לאחר השלמת טיול ואימות מול הזמנה.",
    sampleTag: "דוגמה להמחשה",
    viewAll: "מדיניות אימות וביקורות לדוגמה",
    personaChips: [
      { label: "טרק ראשון", slug: "first-trek" },
      { label: "בני 50+", slug: "50-plus" },
      { label: "מטיילים לבד", slug: "solo-women" },
      { label: "קבוצות מישראל", slug: "israeli" },
      { label: "משפחות", slug: "families" },
    ],
    items: [
      {
        quote:
          "דוגמה: 'חששתי מהגובה. המדריך בדק לנו חמצן כל ערב והקצב בהתאקלמות היה רגוע ובלי לחץ.'",
        name: "דנה ל. (דוגמה)",
        meta: "טרק ראשון · חיפה",
        trip: "מחנה הבסיס של האוורסט",
        initials: "דל",
        persona: "טרק ראשון",
      },
      {
        quote:
          "דוגמה: 'כל אישור, שכר סבל וטיסת פנים היו ברורים מראש בדולר עוד לפני ששילמנו מקדמה.'",
        name: "מאיה ק. (דוגמה)",
        meta: "מטיילת סולו",
        trip: "אנאפורנה בייס קמפ",
        initials: "מק",
        persona: "מטיילים לבד",
      },
      {
        quote:
          "דוגמה: 'מנוחת שבת בנמצ׳ה והנחיות כשרות מציאותיות הפכו את התכנון מהארץ להרבה יותר פשוט.'",
        name: "נועה ב. (דוגמה)",
        meta: "אחרי צבא · תל אביב",
        trip: "עמק לנגטנג",
        initials: "נב",
        persona: "קבוצות מישראל",
      },
    ],
  },
  guides: {
    eyebrow: "מדריכי טיול ובלוג",
    heading: "מתכננים חכם לפני שאורזים",
    subheading: "נקודות פתיחה לבחירת אזור, מסלול וקצב.",
    read: "גלו",
    items: [
      {
        tag: "אזורים",
        title: "בחירת האזור ההימלאיי שלכם",
        text: "משווים בין אנאפורנה, האוורסט ולנגטנג.",
        href: "/guides#regions",
      },
      {
        tag: "אישורים",
        title: "אישורי TIMS, ACAP ושמורות טבע",
        text: "מה צריך להכין מראש לפני היציאה לשביל בהרי נפאל.",
        href: "/guides#permits",
      },
      {
        tag: "ציוד",
        title: "מה אורזים לשבילים הגבוהים",
        text: "שכבות לבוש, נעליים, יסודות לגובה ואפשרויות ציוד.",
        href: "/guides#packing",
      },
    ],
  },
  faq: {
    eyebrow: "שאלות נפוצות",
    heading: "שאלות טובות, תשובות ישירות",
    items: [
      {
        q: "אפשר לתכנן את הטיול בעברית?",
        a: "כן. כל האתר זמין בעברית ובאנגלית, ואפשר ליצור קשר עם הצוות במהלך התכנון.",
      },
      {
        q: "אפשר להתאים מסלול אישית?",
        a: "כן. מתחילים מטרק מומלץ או מאפס בבונה הטיולים, ואז מבקשים הצעת מחיר לגרסה שלכם.",
      },
      {
        q: "באיזה מטבע מוצגים המחירים?",
        a: "המחירים מוצגים כעת בדולר. שקל ורופי נפאלי מוצגים לעיון בלבד ואינם מיושמים.",
      },
      {
        q: "איך עובדת ההזמנה?",
        a: "מבקשים הצעת מחיר, בודקים אותה, ואז ממשיכים לעמוד ההזמנה. התשלום המקוון פועל כרגע במצב ניסיון עד לחיבור שער התשלום.",
      },
      {
        q: "יש יציאות קבוצתיות?",
        a: "יציאות קבוצתיות מופיעות בעמוד היציאות הקבוצתיות. אפשר גם לפנות לתכנון קבוצה פרטית.",
      },
      {
        q: "איך יוצרים קשר עם הצוות?",
        a: "דרך עמוד יצירת הקשר או וואטסאפ. הצוות מבוסס בקטמנדו, נפאל.",
      },
    ],
  },
  finalCta: {
    eyebrow: "מוכנים כשאתם מוכנים",
    heading: "ההרפתקה הבאה שלכם מתחילה כאן",
    text: "בחרו מסלול, עצבו אותו בדרככם ותנו להרים לעשות את השאר.",
  },
  newsletter: {
    eyebrow: "ניוזלטר",
    heading: "הערות מהשביל, ישר לתיבה",
    text: "רעיונות למסלולים עונתיים ויציאות חדשות. בלי ספאם.",
    placeholder: "you@example.com",
    button: "הרשמה",
    label: "כתובת אימייל",
    subscribed:
      "תודה! כתובת האימייל שלכם נשמרה ברשימת עדכוני המסלולים שלנו.",
    invalid: "נא להזין כתובת אימייל תקינה.",
  },
  footer: {
    planHeading: "תכנון",
    howItWorks: "איך זה עובד",
    faq: "שאלות נפוצות",
    gallery: "צילום",
    contactHeading: "צרו קשר",
    whatsapp: "וואטסאפ ויצירת קשר",
    languages: "עברית · אנגלית",
    rights: "כל הזכויות שמורות.",
  },
};

const dictionaries: Record<Locale, HomeCopy> = { en, he };

export function getHomeCopy(locale: Locale): HomeCopy {
  return dictionaries[locale];
}
