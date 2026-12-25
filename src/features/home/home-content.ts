import type { Locale } from "@/lib/i18n/config";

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
    items: Array<{ quote: string; name: string; trip: string }>;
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
    eyebrow: "Verified testimonials",
    heading: "What travelers say",
    subheading:
      "Reviews appear here once travelers have completed a trip and been verified by our team.",
    sampleTag: "Sample layout, not a real review",
    items: [
      {
        quote:
          "Placeholder: a verified traveler review will replace this card after their trip.",
        name: "Verified traveler",
        trip: "Trip name",
      },
      {
        quote:
          "Placeholder: reviews will include the traveler's first name and the route they walked.",
        name: "Verified traveler",
        trip: "Trip name",
      },
      {
        quote:
          "Placeholder: only reviews confirmed against a completed booking will be published.",
        name: "Verified traveler",
        trip: "Trip name",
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
        a: "Planned group departures are being set up. Ask through the enquiry form and the team will share what is available.",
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
    eyebrow: "המלצות מאומתות",
    heading: "מה אומרים המטיילים",
    subheading:
      "ביקורות יופיעו כאן לאחר שמטיילים השלימו טיול ואומתו על ידי הצוות שלנו.",
    sampleTag: "פריסת דוגמה, לא ביקורת אמיתית",
    items: [
      {
        quote: "דוגמה: ביקורת מאומתת של מטייל תחליף כרטיס זה לאחר הטיול.",
        name: "מטייל מאומת",
        trip: "שם הטיול",
      },
      {
        quote: "דוגמה: הביקורות יכללו את השם הפרטי של המטייל ואת המסלול שצעד.",
        name: "מטייל מאומת",
        trip: "שם הטיול",
      },
      {
        quote: "דוגמה: יפורסמו רק ביקורות שאומתו מול הזמנה שהושלמה.",
        name: "מטייל מאומת",
        trip: "שם הטיול",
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
        a: "יציאות קבוצתיות מתוכננות נמצאות בהקמה. פנו דרך טופס הפנייה והצוות ישתף מה זמין.",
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
