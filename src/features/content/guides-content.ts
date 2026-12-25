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
