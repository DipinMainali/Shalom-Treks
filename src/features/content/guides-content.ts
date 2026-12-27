import type { Locale } from "@/lib/i18n/config";

/**
 * PROPOSED (BRD §4 — Travel Guides, Safety & FAQ Hub):
 * Grounded, factual preparation guides in English and Hebrew.
 * Avoids inventing live prices, permit fees, or unapproved policies.
 */
export interface GuidesContent {
  toc: Array<{ id: string; label: string }>;
  regions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      name: string;
      slug: string;
      seasons: string;
      elevation: string;
      character: string;
      bestFor: string;
    }>;
  };
  permits: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      detail: string;
    }>;
    note: string;
  };
  altitude: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: Array<{
      title: string;
      text: string;
    }>;
    warningTitle: string;
    warningText: string;
  };
  packing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Array<{
      title: string;
      items: string[];
    }>;
    builderNote: string;
  };
  kosher: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: Array<{
      title: string;
      text: string;
    }>;
    israeliHub: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      briefingStrip: Array<{
        stepCode: string;
        title: string;
        detail: string;
      }>;
      honestyTitle: string;
      honestyText: string;
      tiers: Array<{
        title: string;
        badge: string;
        subtitle: string;
        items: string[];
      }>;
      shabbatTitle: string;
      shabbatSubtitle: string;
      shabbatDays: Array<{
        tag: string;
        title: string;
        summary: string;
        isRest?: boolean;
        steps: Array<{
          time: string;
          text: string;
        }>;
      }>;
      shabbatLimitsNote: string;
      chabadTitle: string;
      chabadSubtitle: string;
      chabadDisclaimer: string;
      chabadCards: Array<{
        area: string;
        title: string;
        summary: string;
        rows: Array<{ label: string; value: string; isPlaceholder?: boolean }>;
      }>;
      postArmyTitle: string;
      postArmySubtitle: string;
      postArmyCards: Array<{
        title: string;
        text: string;
      }>;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
}

const en: GuidesContent = {
  toc: [
    { id: "regions", label: "Himalayan Regions" },
    { id: "permits", label: "Permits & Paperwork" },
    { id: "altitude", label: "Altitude & Safety" },
    { id: "packing", label: "Packing & Gear" },
    { id: "kosher", label: "Kosher & Israeli Logistics" },
    { id: "faq", label: "Expanded FAQ" },
  ],
  regions: {
    eyebrow: "Regions",
    title: "Choosing Your Himalayan Region",
    subtitle:
      "Compare Nepal's primary trekking corridors by trail style, elevation profile, and seasonal windows.",
    items: [
      {
        name: "Annapurna Region",
        slug: "annapurna",
        seasons: "Spring (Mar–May) & Autumn (Oct–Nov)",
        elevation: "Moderate to 5,416m (Thorong La Pass)",
        character:
          "Diverse river valleys, terraced villages, rhododendron forests, and high mountain passes with well-established teahouses and road access from Pokhara.",
        bestFor:
          "First-time Himalayan trekkers, scenic variety, and flexible durations from 4 to 16 days.",
      },
      {
        name: "Everest (Khumbu) Region",
        slug: "everest",
        seasons: "Spring (Mar–May) & Autumn (Oct–Nov)",
        elevation: "High alpine up to 5,545m (Kala Patthar)",
        character:
          "Iconic Sherpa villages, suspension bridges, glaciers, and dramatic amphitheaters around the world's highest peaks, reached via Lukla mountain flights or road-and-trail approaches.",
        bestFor:
          "Bucket-list high-altitude expeditions with structured acclimatization rest days.",
      },
      {
        name: "Langtang Valley",
        slug: "langtang",
        seasons: "Spring (Mar–May), Autumn (Oct–Nov) & early Winter",
        elevation: "Up to 4,984m (Tserko Ri day hike)",
        character:
          "Accessible overland north from Kathmandu without domestic flights, featuring quiet alpine valleys, Tamang heritage, and close-up snow peaks.",
        bestFor:
          "Travelers seeking shorter schedules, overland convenience, and quieter trails.",
      },
    ],
  },
  permits: {
    eyebrow: "Permits & Entry",
    title: "TIMS, Conservation & National Park Permits",
    subtitle:
      "Trekking in Nepal requires official area and conservation permits registered before entering protected trail checkpoints.",
    items: [
      {
        title: "TIMS (Trekkers' Information Management System)",
        detail:
          "Mandatory trekker registration used by Nepal authorities and trekking agencies to log emergency contact and route details for trail safety.",
      },
      {
        title: "ACAP & Regional Conservation Permits",
        detail:
          "Routes in Annapurna require the Annapurna Conservation Area Permit (ACAP), while restricted valleys require special regional permits processed through a licensed operator.",
      },
      {
        title: "National Park Entry (Sagarmatha & Langtang)",
        detail:
          "Everest and Langtang itineraries require national park entry permits checked at park gates and village checkpoints.",
      },
      {
        title: "Documents Needed Before Arrival",
        detail:
          "Bring a passport valid for at least 6 months beyond your return date, passport-sized photos for physical permit cards, and active emergency contact details.",
      },
    ],
    note: "Official permit fees are set by Nepalese authorities and confirmed in your authoritative quotation snapshot before departure.",
  },
  altitude: {
    eyebrow: "Mountain Safety",
    title: "Altitude Acclimatization & Trail Safety",
    subtitle:
      "Smart pacing above 3,000 meters is the single strongest factor in a safe, enjoyable Himalayan trek.",
    pillars: [
      {
        title: "Climb High, Sleep Moderate",
        text: "Above 3,000m, itineraries include built-in acclimatization days with short daytime ridge walks before returning to sleep at a lower lodge.",
      },
      {
        title: "Hydration & Steady Pace",
        text: "Maintain steady uphill pacing ('bistari, bistari'), aim for 3–4 liters of safe water or warm herbal tea daily, and avoid alcohol at high elevations.",
      },
      {
        title: "Recognize AMS Early",
        text: "Headache, nausea, dizziness, or unusual fatigue can signal Acute Mountain Sickness. Always inform your guide immediately rather than pushing higher.",
      },
      {
        title: "High-Altitude Rescue Insurance",
        text: "Travelers must carry comprehensive travel insurance explicitly covering trekking up to their route's maximum elevation and emergency helicopter evacuation.",
      },
    ],
    warningTitle: "Safety Rule of Thumb",
    warningText:
      "Never ascend to a higher sleeping elevation with worsening altitude symptoms. Rest, hydrate, and descend immediately if symptoms escalate.",
  },
  packing: {
    eyebrow: "Gear & Packing",
    title: "Essential Himalayan Packing Checklist",
    subtitle:
      "Mountain temperatures swing rapidly between sunny valley afternoons and freezing high-pass mornings.",
    categories: [
      {
        title: "Footwear & Trekking Basics",
        items: [
          "Broken-in waterproof trekking boots with ankle support",
          "Merino wool trekking socks (3–4 pairs) + light camp shoes",
          "Adjustable trekking poles (optional or rented in Kathmandu)",
        ],
      },
      {
        title: "Layering System",
        items: [
          "Moisture-wicking thermal base layers (top & bottom)",
          "Breathable mid-layer fleece or lightweight insulated jacket",
          "Windproof & waterproof outer shell jacket and rain cover",
          "Warm down jacket for evenings above 3,500m",
        ],
      },
      {
        title: "Sleep, Hydration & Sun",
        items: [
          "Sleeping bag rated to -10°C (or liner for teahouse blankets)",
          "Two 1L reusable water bottles + purification tablets or filter",
          "UV sunglasses, high-SPF sunscreen, warm beanie, and sun hat",
          "Headlamp with spare batteries and portable power bank",
        ],
      },
    ],
    builderNote:
      "Private porter support, gear kits, and teahouse comfort upgrades can be previewed and added directly inside the Interactive Trip Builder.",
  },
  kosher: {
    eyebrow: "Israeli & Kosher Logistics",
    title: "Planning Around Kosher & Shabbat Needs",
    subtitle:
      "Shalom Treks supports Israeli and kosher-observant travelers with clear route pacing and practical mountain coordination.",
    points: [
      {
        title: "Kathmandu & Pokhara Base Support",
        text: "Both Kathmandu (Thamel) and Pokhara have established Chabad houses offering kosher meals, Shabbat hospitality, and pre-trek provisions.",
      },
      {
        title: "Vegetarian & Sealed Trail Food",
        text: "Mountain teahouses prepare fresh vegetarian dal bhat, rice, potatoes, and plain boiled eggs; travelers keeping strict kosher can pack sealed dry goods, tuna, and dedicated utensils.",
      },
      {
        title: "Shabbat-Aware Custom Pacing",
        text: "In private or custom itineraries, rest days in scenic mountain villages (such as Namche Bazaar or Manang) can be scheduled around Shabbat.",
      },
      {
        title: "Hebrew & English Team Coordination",
        text: "Plan your itinerary in Hebrew or English online and coordinate route briefings and airport pickup directly with our Kathmandu team via WhatsApp.",
      },
    ],
    israeliHub: {
      eyebrow: "Israeli Trekker Field Guide",
      headline: "Kosher, Shabbat & Hebrew Logistics — Without False Promises",
      subheadline:
        "Clear pre-trek Zoom briefing from Israel, realistic 3-tier kosher options in shared teahouse kitchens, Shabbat pacing aligned with acclimatization, and factual Chabad proximity.",
      briefingStrip: [
        {
          stepCode: "01 · ZOOM",
          title: "Pre-trek Hebrew/EN Zoom",
          detail: "30 min on route, fitness, gear & rescue cover",
        },
        {
          stepCode: "02 · THAMEL",
          title: "Kathmandu desk coffee",
          detail: "Meet your guide & pack 10 kg duffel bags",
        },
        {
          stepCode: "03 · SAFETY",
          title: "Gear & insurance check",
          detail: "Verify 5,000 m+ rescue cover & rentals",
        },
        {
          stepCode: "04 · SHABBAT",
          title: "Shabbat & kosher prep",
          detail: "Sealed staples & Friday early-arrival plan",
        },
      ],
      honestyTitle: "Full Transparency on Teahouse Kosher",
      honestyText:
        "Mountain teahouses do NOT have rabbinical supervision, kosher certificates, or separate kitchens. Kitchens along trekking routes are shared by all guests. We help you choose fresh vegetarian staples, shop sealed supplies in Kathmandu, and brief local cooks clearly.",
      tiers: [
        {
          title: "1. Standard Teahouse Vegetarian",
          badge: "Available everywhere",
          subtitle: "Freshly cooked simple dishes without meat or unknown dairy.",
          items: [
            "Dal bhat (lentils, white rice, seasonal vegetables)",
            "Steamed or boiled potatoes & plain rice",
            "Porridge, simple pancakes & jam",
            "Plain boiled eggs & vegetable soup",
            "Boiled water, ginger tea & mint tea",
            "Fresh apples in lower valleys",
          ],
        },
        {
          title: "2. Sealed Provisions From Home / Kathmandu",
          badge: "Packed in 10 kg duffel",
          subtitle: "Carried inside your 10 kg porter allowance alongside personal gear.",
          items: [
            "Canned tuna, sardines & vegetables",
            "Crispbreads, crackers & instant hot cups",
            "Energy bars, nuts & dried fruit",
            "Disposable plates or personal small pot",
          ],
        },
        {
          title: "3. Strict Kosher / Passover Prep",
          badge: "Advance coordination",
          subtitle: "Pre-agreed backup menu, personal camping stove where permitted by park rules, and centralized Passover supply planning in Kathmandu with clear honesty on what must be brought from Israel.",
          items: [
            "Custom dry-food checklist before departure",
            "Confirm park stove regulations in advance",
          ],
        },
      ],
      shabbatTitle: "Shabbat Pacing on the Trail",
      shabbatSubtitle:
        "High-altitude routes like Everest and Annapurna already require acclimatization rest days. Aligning your natural rest day with Shabbat in Namche Bazaar (3,440 m), Manang (3,540 m), or Kyanjin Gompa (3,870 m) supports both safety and rest.",
      shabbatDays: [
        {
          tag: "Friday · Early Arrival",
          title: "Arrive early, settle before sunset",
          summary: "Shorter walking stage so the group settles into the lodge calmly ahead of candle-lighting.",
          steps: [
            { time: "13:30", text: "Reach teahouse in Namche or Manang and assign rooms." },
            { time: "15:00", text: "Hot shower, gear sort, and fill insulated thermoses." },
            { time: "16:30", text: "Simple warm dinner coordinated before local sunset." },
          ],
        },
        {
          tag: "Shabbat · Acclimatization Rest",
          title: "Stay put at altitude — let your body adapt",
          summary: "Zero pack-carrying and no pass push. Shabbat serves your physiology and the group's calm.",
          isRest: true,
          steps: [
            { time: "09:30", text: "Unhurried morning with pre-arranged cold staples, crackers, tuna, or coordinated pot." },
            { time: "12:00", text: "Short unladen village stroll or quiet reading in the teahouse courtyard." },
            { time: "18:00", text: "Havdalah and calm evening — no unrealistic hotplate or timer expectations." },
          ],
        },
        {
          tag: "Motzei Shabbat & Sunday",
          title: "Evening SpO₂ check & strong morning start",
          summary: "After two nights at the same altitude, hikers continue stronger and better acclimatized.",
          steps: [
            { time: "19:00", text: "Evening SpO₂ & Lake Louise check plus next-day weather briefing." },
            { time: "07:00", text: "Warm breakfast and fresh early start along the trail." },
            { time: "Note", text: "Private or closed-group bookings allow every Shabbat stop to be mapped in advance." },
          ],
        },
      ],
      shabbatLimitsNote:
        "Realistic teahouse limits: Mountain villages have NO eruv, NO Shabbat hotplates or timers, and electricity is mostly limited solar power (especially in winter). We review these limits candidly before booking.",
      chabadTitle: "Chabad Proximity in Kathmandu & Pokhara",
      chabadSubtitle:
        "Factual location context for travelers planning Shabbat meals or holiday seders before or after their trek.",
      chabadDisclaimer:
        "Important clarification: Shalom Treks has NO official partnership, sponsorship, or affiliation with Chabad House. All meal sign-ups and holiday bookings are made directly with Chabad. Current addresses and hours: [to verify].",
      chabadCards: [
        {
          area: "Kathmandu · Thamel",
          title: "Chabad Kathmandu (Thamel Area)",
          summary:
            "Located in central Thamel near our pre-trek briefing desk, convenient for Friday night dinners or last-minute provisions before flying to Lukla.",
          rows: [
            { label: "Walk from Thamel desk", value: "[to supply]", isPlaceholder: true },
            { label: "Nearby hotels", value: "Available across Thamel" },
            { label: "Address & hours", value: "[Check directly]", isPlaceholder: true },
          ],
        },
        {
          area: "Pokhara · Lakeside",
          title: "Chabad Pokhara (Lakeside)",
          summary:
            "Relevant after Annapurna Base Camp, Poon Hill, or Annapurna Circuit — a calm lakeside stop after descending from the mountains.",
          rows: [
            { label: "Recommended stay area", value: "Around Lakeside" },
            { label: "Luggage storage", value: "Via hotel or Chabad directly" },
            { label: "Holiday & meal times", value: "[Check directly]", isPlaceholder: true },
          ],
        },
      ],
      postArmyTitle: "Post-Army Big Trip — Smart Budget, Zero Safety Shortcuts",
      postArmySubtitle:
        "You don't need to gamble on an unvetted street broker to keep costs fair. Four practical ways groups and backpackers plan smartly:",
      postArmyCards: [
        {
          title: "Flexible date policy upfront",
          text: "Flight delayed or friend joining late? Understand permit and date-change terms before park permits are issued.",
        },
        {
          title: "Shared teahouse rooms",
          text: "Twin or triple lodge sharing lowers per-person costs meaningfully — itemized clearly on your quote.",
        },
        {
          title: "Rent heavy gear in Thamel",
          text: "Skip hauling bulky down jackets and -10°C sleeping bags from home; pack broken-in boots and rent cold layers locally.",
        },
        {
          title: "Clear group cost splitting",
          text: "Each friend sees the exact per-person total and deposit split upfront in USD without guesswork.",
        },
      ],
    },
  },
  faq: {
    eyebrow: "Expanded FAQ",
    title: "Questions Before You Book",
    subtitle:
      "Clear answers on quotes, locked pricing, fixed departures, and private journeys.",
    items: [
      {
        q: "How does the quote snapshot system work?",
        a: "When you customize a route in the Trip Builder, the server calculates an itemized price in USD and saves an immutable quote snapshot (ST-...) valid for 14 days.",
      },
      {
        q: "Are ILS or NPR exchange rates applied at checkout?",
        a: "No. All authoritative quotations, deposits, and balances are locked in USD. ILS and NPR are display-only notices until an approved multi-currency policy is configured.",
      },
      {
        q: "What is the difference between a fixed departure and a private trip?",
        a: "Fixed departures have published dates and live seat counts so you can join a planned group. Private trips let you select your preferred dates and custom pace.",
      },
      {
        q: "How much is the booking deposit and when is the balance due?",
        a: "Most trips use a 20% deposit to lock official permits and guide assignment, with the remaining balance due 14 days before departure or on arrival in Kathmandu.",
      },
      {
        q: "Can I look up an existing quote or booking later?",
        a: "Yes. Visit the Track Booking portal and enter your reference code (ST-... or BK-...) together with the email address used on your request.",
      },
      {
        q: "How do online payments work right now?",
        a: "Online checkout currently operates in explicit SANDBOX mode for verification while the live payment gateway integration is finalized.",
      },
    ],
  },
};

const he: GuidesContent = {
  toc: [
    { id: "regions", label: "אזורים בהימלאיה" },
    { id: "permits", label: "אישורים וניירת" },
    { id: "altitude", label: "גובה ובטיחות" },
    { id: "packing", label: "רשימת ציוד" },
    { id: "kosher", label: "כשרות ומטיילים ישראלים" },
    { id: "faq", label: "שאלות נפוצות" },
  ],
  regions: {
    eyebrow: "אזורים",
    title: "בחירת האזור ההימלאיי שלכם",
    subtitle:
      "השוו בין אזורי הטרקים המרכזיים בנפאל לפי אופי השביל, פרופיל הגובה והעונות המומלצות.",
    items: [
      {
        name: "רכס האנאפורנה",
        slug: "annapurna",
        seasons: "אביב (מרץ–מאי) וסתיו (אוקטובר–נובמבר)",
        elevation: "בינוני עד 5,416 מ׳ (מעבר תורונג לה)",
        character:
          "עמקים מגוונים, כפרים מדורגים, יערות רודודנדרון ומעברי הרים גבוהים עם בתי תה מסודרים וגישה נוחה מפוקרה.",
        bestFor:
          "מטיילים בטרק ראשון בהימלאיה, גיוון נופי ומשכי טיול גמישים של 4 עד 16 ימים.",
      },
      {
        name: "אזור האוורסט (חומבו)",
        slug: "everest",
        seasons: "אביב (מרץ–מאי) וסתיו (אוקטובר–נובמבר)",
        elevation: "אלפיני גבוה עד 5,545 מ׳ (קאלה פאתאר)",
        character:
          "כפרי שרפה מסורתיים, גשרים תלויים, קרחונים ותצפיות דרמטיות על הפסגות הגבוהות בעולם, עם גישה דרך לוקלה או מסלול יבשתי.",
        bestFor:
          "חוויית שיא גבוהה עם ימי התאקלמות מובנים במסלול.",
      },
      {
        name: "עמק לנגטנג",
        slug: "langtang",
        seasons: "אביב (מרץ–מאי), סתיו (אוקטובר–נובמבר) ותחילת חורף",
        elevation: "עד 4,984 מ׳ (תצפית צ׳רקו רי)",
        character:
          "הגעה יבשתית ישירה צפונה מקטמנדו ללא טיסות פנים, עמקים שקטים, מורשת טמאנג ונוף פסגות קרוב.",
        bestFor:
          "מטיילים שמחפשים לוח זמנים קצר יותר, הגעה יבשתית נוחה ושבילים רגועים יותר.",
      },
    ],
  },
  permits: {
    eyebrow: "אישורים וכניסה",
    title: "אישורי TIMS, שמורות ופארקים לאומיים",
    subtitle:
      "היציאה לטרקים בנפאל מחייבת הנפקת אישורי שטח ושמורות רשמיים לפני המעבר בנקודות הביקורת.",
    items: [
      {
        title: "כרטיס TIMS (רישום מטיילים רשמי)",
        detail:
          "רישום חובה המשמש את הרשויות וסוכנויות הטרקים בנפאל לתיעוד פרטי חירום ומסלול לצורכי בטיחות בשטח.",
      },
      {
        title: "אישור ACAP ושמורות אזוריות",
        detail:
          "מסלולי האנאפורנה מחייבים אישור שמורת אנאפורנה (ACAP), ואזורים מוגבלים דורשים היתר מיוחד המונפק דרך סוכנות מורשית.",
      },
      {
        title: "כניסה לפארקים לאומיים (סגארמאטה ולנגטנג)",
        detail:
          "מסלולי האוורסט ולנגטנג דורשים אישור כניסה לפארק הלאומי הנבדק בשערי הכניסה ולאורך הכפרים.",
      },
      {
        title: "מסמכים שחשוב להכין מראש",
        detail:
          "דרכון בתוקף של 6 חודשים לפחות מעבר לתאריך החזרה, תמונות פספורט להנפקת כרטיסים פיזיים ופרטי איש קשר לשעת חירום.",
      },
    ],
    note: "עלויות האישורים נקבעות על ידי הרשויות בנפאל ומאושרות מראש בתמונת הצעת המחיר הרשמית.",
  },
  altitude: {
    eyebrow: "בטיחות בהרים",
    title: "התאקלמות לגובה ובטיחות על השביל",
    subtitle:
      "קצב עלייה מבוקר מעל גובה 3,000 מטרים הוא המפתח החשוב ביותר לטרק בטוח ומהנה.",
    pillars: [
      {
        title: "עולים גבוה, ישנים מתון",
        text: "מעל 3,000 מ׳ משלבים ימי התאקלמות עם הליכות קצרות לגובה וחזרה ללינה בכפר נמוך יותר.",
      },
      {
        title: "שתייה וקצב רגוע",
        text: "הולכים בקצב יציב ('ביסטרי, ביסטרי'), שותים 3–4 ליטר מים מטוהרים או תה חם ביום ונמנעים מאלכוהול בגובה.",
      },
      {
        title: "זיהוי מוקדם של מחלת גבהים",
        text: "כאב ראש, בחילה, סחרחורת או עייפות חריגה עשויים להעיד על השפעת גובה. מדווחים מיד למדריך ולא ממשיכים לטפס.",
      },
      {
        title: "ביטוח חילוץ בגובה רב",
        text: "חובה להצטייד בביטוח נסיעות המכסה במפורש טרקים עד לגובה המרבי של המסלול ופינוי מוטס בשעת הצורך.",
      },
    ],
    warningTitle: "כלל ברזל לבטיחות",
    warningText:
      "לעולם לא עולים לישון בגובה גבוה יותר כשמופיעים תסמיני גובה מחמירים. עוצרים, שותים ויורדים מיד בגובה אם המצב אינו משתפר.",
  },
  packing: {
    eyebrow: "ציוד ואריזה",
    title: "רשימת ציוד מומלצת לטרקים",
    subtitle:
      "מזג האוויר בהרים משתנה במהירות בין ימי שמש נעימים בעמקים לבקרים קפואים במעברי ההרים.",
    categories: [
      {
        title: "הנעלה ובסיס להליכה",
        items: [
          "נעלי הרים אטומות למים שכבר עברו הליכת התאמה",
          "גרבי טרקים מצמר מרינו (3–4 זוגות) + נעלי ערב קלות",
          "מקלות הליכה מתכווננים (אפשר להביא או לשכור בקטמנדו)",
        ],
      },
      {
        title: "שיטת השכבות",
        items: [
          "שכבה תרמית מנדפת זיעה (חולצה ומכנסיים)",
          "שכבת ביניים מפליז או מעיל מבודד קל",
          "מעיל חיצוני אטום לרוח וגשם וכיסוי גשם לתרמיל",
          "מעיל פוך חם לערבים מעל 3,500 מ׳",
        ],
      },
      {
        title: "לינה, מים והגנה משמש",
        items: [
          "שק שינה המותאם ל-10°C- (או סדין תרמי לשמיכות בתי התה)",
          "שני בקבוקי מים של 1 ליטר + טבליות טיהור או פילטר",
          "משקפי שמש עם הגנת UV, קרם הגנה, כובע צמר וכובע שמש",
          "פנס ראש עם סוללות רזרביות וסוללת גיבוי ניידת",
        ],
      },
    ],
    builderNote:
      "ניתן לבחון ולהוסיף שירותי סבל פרטי, ערכות ציוד ושדרוגי נוחות בבתי תה ישירות בתוך בונה המסלולים.",
  },
  kosher: {
    eyebrow: "כשרות ומטיילים ישראלים",
    title: "לוגיסטיקה למטיילים ישראלים ושומרי כשרות",
    subtitle:
      "שלום טרקס מלווה מטיילים ישראלים ושומרי מסורת עם תכנון קצב מתחשב ותיאום שוטף בשטח.",
    points: [
      {
        title: "היערכות בקטמנדו ובפוקרה",
        text: "בקטמנדו (טאמל) ובפוקרה פועלים בתי חב״ד המציעים ארוחות כשרות, שבתות והצטיידות לקראת היציאה לטרק.",
      },
      {
        title: "אוכל צמחוני ומנות סגורות על השביל",
        text: "בתי התה מגישים דאל באט צמחוני טרי, אורז ותפוחי אדמה; שומרי כשרות מחמירים יכולים להצטייד בשימורים, חטיפים וכלי בישול אישיים.",
      },
      {
        title: "תכנון ימי מנוחה ושבת במסלול פרטי",
        text: "במסלולים פרטיים ומותאמים ניתן למקם את ימי המנוחה וההתאקלמות (כמו נמצ׳ה בזאר או מאנאנג) בהתאם לשבת.",
      },
      {
        title: "תכנון בעברית ותקשורת ישירה בוואטסאפ",
        text: "תכננו את המסלול בעברית או באנגלית באתר ותאמו תדריך ואיסוף משדה התעופה ישירות מול הצוות שלנו בקטמנדו.",
      },
    ],
    israeliHub: {
      eyebrow: "מדריך למטייל הישראלי",
      headline: "אוכל כשר, שבת ולוגיסטיקה בעברית — בלי הבטחות שווא",
      subheadline:
        "תדריך זום בעברית מהארץ, מודל כשרות מציאותי ב-3 רמות, הצמדת שבת לימי ההתאקלמות, ומידע מיקומי עובדתי על בתי חב״ד.",
      briefingStrip: [
        {
          stepCode: "01 · זום מהארץ",
          title: "תדריך בעברית מהארץ",
          detail: "30 דקות על מסלול, כושר, ציוד וביטוח",
        },
        {
          stepCode: "02 · קטמנדו",
          title: "קפה והיכרות בטאמל",
          detail: "פגישה עם המדריך וחלוקת תיקי 10 ק״ג",
        },
        {
          stepCode: "03 · ציוד ובטיחות",
          title: "בדיקת ציוד וכיסוי חילוץ",
          detail: "אימות פוליסה מעל 5,000 מ׳ והשכרות",
        },
        {
          stepCode: "04 · שבת וכשרות",
          title: "התאמת שבת ואוכל כשר",
          detail: "מצרכים סגורים וכניסה מוקדמת בשישי",
        },
      ],
      honestyTitle: "שקיפות מלאה לגבי כשרות בבתי התה",
      honestyText:
        "אנו איננו מספקים השגחה רבנית או תעודת כשרות בבתי התה (טי-האוס). המטבחים לאורך השבילים משותפים לכלל המטיילים. אנו מסייעים בבחירת מנות צמחוניות פשוטות, ברכישת מצרכים ארוזים בקטמנדו ובתיאום ברור מול המטבח המקומי.",
      tiers: [
        {
          title: "1. מה אוכלים בפועל בבתי התה?",
          badge: "זמין בכל מסלול",
          subtitle: "מנות פשוטות, טריות ומבושלות לפי הזמנה — ללא בשר או מוצרי חלב לא מזוהים.",
          items: [
            "דאל באט (עדשים, אורז וירקות)",
            "תפוחי אדמה מאודים / צלויים",
            "שיבולת שועל, פנקייק פשוט וריבה",
            "ביצים קשות, אורז לבן ומרק ירקות",
            "מים רתוחים, תה ג׳ינג׳ר ונענע",
            "פירות טריים בכפרים הנמוכים",
          ],
        },
        {
          title: "2. מצרכים משלימים מהארץ או מקטמנדו",
          badge: "בתיק הסבל (עד 10 ק״ג)",
          subtitle: "נארז בתיק הדאפל שנושא הסבל יחד עם הציוד האישי.",
          items: [
            "טונה, סרדינים ושימורי ירקות",
            "פריכיות, קרקרים ומנות חמות",
            "חטיפי אנרגיה, אגוזים ופירות יבשים",
            "כלים חד-פעמיים / סיר אישי קטן",
          ],
        },
        {
          title: "3. רמת הקפדה גבוהה / פסח",
          badge: "תיאום מוקדם",
          subtitle: "תכנון תפריט חלופי מראש, גזייה אישית היכן שמותר בתקנות הפארק ורכישות פסח מרוכזות בקטמנדו — עם הבהרה מה זמין ומה כדאי להביא מהארץ.",
          items: [
            "רשימת הצטיידות יבשה לפני הטיסה",
            "בדיקת כללי הפארק לשימוש בגזייה",
          ],
        },
      ],
      shabbatTitle: "שבת על השביל — בלי לרוץ בשישי",
      shabbatSubtitle:
        "במסלולים כמו אוורסט או אנאפורנה ממילא נדרשים ימי התאקלמות. הצמדת יום המנוחה הטבעי לשבת בנמצ׳ה בזאר (3,440 מ׳), מאנאנג (3,540 מ׳) או קיאנג׳ין גומפה (3,870 מ׳) משרתת גם את הגוף וגם את השבת.",
      shabbatDays: [
        {
          tag: "שישי · כניסה מוקדמת",
          title: "מגיעים מוקדם, מתמקמים לפני שקיעה",
          summary: "יום הליכה קצר יותר כדי להגיע בנחת לפני כניסת שבת.",
          steps: [
            { time: "13:30", text: "הגעה לבית התה בנמצ׳ה או במאנאנג וקבלת החדרים." },
            { time: "15:00", text: "מקלחת חמה, התארגנות ומילוי תרמוסים מראש." },
            { time: "16:30", text: "תיאום ארוחת ערב פשוטה וחמה לפני השקיעה המקומית." },
          ],
        },
        {
          tag: "שבת · יום מנוחה והתאקלמות",
          title: "עוצרים בגובה ונותנים לגוף להתרגל",
          summary: "אין הליכת מעבר עם תיקים ואין העפלה — השבת עובדת לטובת ההתאקלמות והרוגע.",
          isRest: true,
          steps: [
            { time: "09:30", text: "בוקר רגוע ואוכל שהוכן מראש (מנות קרות, קרקרים, טונה או סיר מתואם)." },
            { time: "12:00", text: "שיטוט רגלי קצר בכפר ללא ציוד או מנוחה בחצר מול הפסגות." },
            { time: "18:00", text: "הבדלה וערב שקט — ללא ציפיות לא מציאותיות לחימום שבת בגובה." },
          ],
        },
        {
          tag: "מוצ״ש וראשון",
          title: "מדדים בערב והמשך חזק בבוקר",
          summary: "אחרי לילה שני באותו גובה, הקבוצה ממשיכה רעננה ומאוקלמת יותר.",
          steps: [
            { time: "19:00", text: "בדיקת SpO₂ ומדד Lake Louise ותדריך מזג אוויר למחר." },
            { time: "07:00", text: "ארוחת בוקר חמה ויציאה מוקדמת בשביל." },
            { time: "הערה", text: "בקבוצה פרטית או סגורה ניתן לתכנן כל עצירת שבת מראש." },
          ],
        },
      ],
      shabbatLimitsNote:
        "תיאום ציפיות ריאלי: ברוב בתי התה אין עירוב, אין פלטות או שעוני שבת, ותאורת החשמל מבוססת סולאר ומוגבלת בחורף. עוברים איתכם על כל הפרטים לפני סגירת המסלול.",
      chabadTitle: "מיקום ביחס לבית חב״ד בקטמנדו ובפוקרה",
      chabadSubtitle:
        "מידע גיאוגרפי עובדתי בלבד למטיילים המתכננים ארוחות שבת או חגים לפני ואחרי הטרק.",
      chabadDisclaimer:
        "הבהרה חשובה: ל-Shalom Treks אין שותפות רשמית, ייצוג או חסות מטעם בית חב״ד. כל הרשמה לארוחות שבת או סדר פסח מתבצעת ישירות מולם. כתובות ושעות עדכניות: [to verify].",
      chabadCards: [
        {
          area: "קטמנדו · טאמל",
          title: "בית חב״ד קטמנדו (אזור טאמל)",
          summary:
            "ממוקם במרכז טאמל בקרבת משרד התדריכים שלנו — נוח במיוחד להליכה בערב שבת או להצטיידות לפני הטיסה ללוקלה.",
          rows: [
            { label: "מרחק מהמשרד בטאמל", value: "[to supply]", isPlaceholder: true },
            { label: "מלונות קרובים", value: "זמינים באזור טאמל" },
            { label: "כתובת ושעות פתיחה", value: "[Check directly]", isPlaceholder: true },
          ],
        },
        {
          area: "פוקרה · לייקסייד",
          title: "בית חב״ד פוקרה (לייקסייד)",
          summary:
            "רלוונטי למטיילי אנאפורנה בייס קמפ, פון היל ומעגל אנאפורנה — נקודת עצירה רגועה ליד האגם אחרי הירידה מההר.",
          rows: [
            { label: "אזור מלונות מומלץ", value: "סביב לייקסייד" },
            { label: "אחסון מזוודות", value: "במלון או ישירות מול חב״ד" },
            { label: "זמני חגים וסעודות", value: "[Check directly]", isPlaceholder: true },
          ],
        },
      ],
      postArmyTitle: "הטיול הגדול אחרי צבא — חכם בתקציב, בלי להתפשר על בטיחות",
      postArmySubtitle:
        "לא צריך להמר על סוכן לא מוכר כדי לשמור על תקציב הוגן. ארבע נקודות מעשיות לתכנון חכם:",
      postArmyCards: [
        {
          title: "תאריכים גמישים מראש",
          text: "טיסה התעכבה או חבר מצטרף באיחור? מסבירים מראש את מדיניות השינוי לפני הנפקת אישורי הפארק.",
        },
        {
          title: "חדרים משותפים עם חברים",
          text: "לינה בחדרי זוגות או שלישיות בבתי התה מוזילה משמעותית את המחיר לאדם — ובשקיפות מלאה.",
        },
        {
          title: "השכרת ציוד בטאמל",
          text: "לא חייבים לסחוב מעיל פוך ושק שינה ענק מהארץ; מביאים נעלי הליכה מהבית ושוכרים שכבות חורף מקומיות.",
        },
        {
          title: "פיצול עלויות ברור לקבוצה",
          text: "כל משתתף רואה מראש את העלות לאדם ואת חלוקת המקדמה בדולר ארה״ב בלי ניחושים.",
        },
      ],
    },
  },
  faq: {
    eyebrow: "שאלות נפוצות מורחבות",
    title: "תשובות ברורות לפני שיוצאים לדרך",
    subtitle:
      "מידע מרוכז על הצעות מחיר, תמחור נעול בדולר, יציאות קבוצתיות ומסלולים פרטיים.",
    items: [
      {
        q: "איך עובדת תמונת המצב של הצעת המחיר?",
        a: "לאחר התאמת המסלול בבונה הטיולים, השרת מחשב פירוט מדויק בדולר ארה״ב ושומר הצעה רשמית (ST-...) התקפה ל-14 יום.",
      },
      {
        q: "האם המחירים מוחלים בשקלים או ברופי נפאלי?",
        a: "לא. כל הצעות המחיר, המקדמות והיתרות נעולות בדולר ארה״ב (USD). שקל ורופי מוצגים לעיון בלבד.",
      },
      {
        q: "מה ההבדל בין יציאה קבוצתית קבועה לטיול פרטי?",
        a: "ביציאות קבועות יש תאריכים מפורסמים וספירת מקומות פנויים להצטרפות לקבוצה. בטיול פרטי אתם בוחרים את התאריכים והקצב.",
      },
      {
        q: "מה גובה המקדמה ומתי משלמים את היתרה?",
        a: "במרבית המסלולים נדרשת מקדמה של 20% לשריון אישורי השטח והמדריך, והיתרה משולמת 14 יום לפני היציאה או עם ההגעה לקטמנדו.",
      },
      {
        q: "אפשר לאתר הצעת מחיר או הזמנה קיימת מאוחר יותר?",
        a: "כן. היכנסו לאזור המטייל ('מעקב הזמנה') והזינו את מספר האסמכתא (ST-... או BK-...) יחד עם האימייל מהבקשה.",
      },
      {
        q: "איך פועל התשלום המקוון כיום?",
        a: "מערכת התשלום המקוונת פועלת כעת במצב Sandbox מפורש לבדיקות עד להשלמת חיבור הסליקה המלא.",
      },
    ],
  },
};

export function getGuidesContent(locale: Locale): GuidesContent {
  return locale === "he" ? he : en;
}
