import type { Locale } from "@/lib/i18n/config";
import type {
  BudgetBand,
  DurationBand,
  ElevationBand,
  SeasonBand,
  TripSortOption,
} from "./trip-discovery";

export interface TripsCopy {
  heroChips: {
    curated: string;
    usdLocked: string;
    hebrewEnglish: string;
  };
  filters: {
    regionLabel: string;
    categoryLabel: string;
    difficultyLabel: string;
    elevationLabel: string;
    seasonLabel: string;
    durationLabel: string;
    budgetLabel: string;
    sortLabel: string;
    allLabel: string;
    activeCountOne: string;
    activeCountMany: string;
    matchingCountOne: string;
    matchingCountMany: string;
    clearAll: string;
    exactDaysSuffix: string;
    emptyTitle: string;
    emptyDesc: string;
    elevationOptions: Array<{ value: ElevationBand; label: string }>;
    seasonOptions: Array<{ value: SeasonBand; label: string }>;
    durationOptions: Array<{ value: DurationBand; label: string }>;
    budgetOptions: Array<{ value: BudgetBand; label: string }>;
    sortOptions: Array<{ value: TripSortOption; label: string }>;
    difficultyLabels: Record<string, string>;
  };
  compare: {
    add: string;
    added: string;
    trayLabel: string;
    selectedCount: string;
    compareNow: string;
    hideMatrix: string;
    clear: string;
    maxHint: string;
    matrixTitle: string;
    matrixSubtitle: string;
    rows: {
      region: string;
      duration: string;
      elevation: string;
      difficulty: string;
      seasons: string;
      routePoints: string;
      bookingMode: string;
      deposit: string;
      baseRate: string;
    };
    bookingModes: Record<string, string>;
    viewRoute: string;
    customizeRoute: string;
  };
  readinessBand: {
    eyebrow: string;
    title: string;
    subtitle: string;
    builderCta: string;
    enquiryCta: string;
    guidesCta: string;
  };
  detail: {
    overviewHeading: string;
    departuresHeading: string;
    noDeparturesText: string;
    seatsLeft: string;
    seatsFull: string;
    joinDeparture: string;
    lodgingLabel: string;
    mealsLabel: string;
    sidebarRateLabel: string;
    licensedGuides: string;
    flexibleChanges: string;
    policiesLink: string;
    altitudeSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      chartHeading: string;
      dayLabel: string;
      peakLabel: string;
      noProfileNote: string;
      acclimatizationRule: string;
    };
    readinessGrid: {
      eyebrow: string;
      title: string;
      subtitle: string;
      permitsTitle: string;
      permitsNote: string;
      inclusionsMatchLabel: string;
      seasonalTitle: string;
      seasonsLabel: string;
      packingLink: string;
      israeliTitle: string;
      guidesLink: string;
    };
    permitsByDestination: Record<
      string,
      {
        regionLabel: string;
        permits: Array<{ code: string; name: string; detail: string }>;
      }
    >;
    seasonalAdvisory: {
      highAltitudeNote: string;
      moderateAltitudeNote: string;
      generalLayersNote: string;
    };
  };
}

const en: TripsCopy = {
  heroChips: {
    curated: "Curated Lodge-to-Lodge Routes",
    usdLocked: "Authoritative USD Rates",
    hebrewEnglish: "Hebrew & English Briefings",
  },
  filters: {
    regionLabel: "Region",
    categoryLabel: "Trip Type",
    difficultyLabel: "Difficulty",
    elevationLabel: "Max Elevation",
    seasonLabel: "Season",
    durationLabel: "Duration",
    budgetLabel: "USD Budget",
    sortLabel: "Sort by",
    allLabel: "All",
    activeCountOne: "1 filter active",
    activeCountMany: "{count} filters active",
    matchingCountOne: "1 route matches",
    matchingCountMany: "{count} routes match",
    clearAll: "Clear all filters",
    exactDaysSuffix: "days (from search)",
    emptyTitle: "No treks match your current filters",
    emptyDesc:
      "Try widening your elevation, season, or budget criteria — or design a custom route with our Kathmandu team.",
    elevationOptions: [
      { value: "UNDER_4000", label: "Under 4,000m" },
      { value: "4000_5000", label: "4,000–5,000m" },
      { value: "ABOVE_5000", label: "Above 5,000m" },
    ],
    seasonOptions: [
      { value: "SPRING", label: "Spring (Mar–May)" },
      { value: "AUTUMN", label: "Autumn (Sep–Nov)" },
      { value: "WINTER", label: "Winter (Dec–Feb)" },
    ],
    durationOptions: [
      { value: "SHORT", label: "Short (≤6d)" },
      { value: "CLASSIC", label: "Classic (7–11d)" },
      { value: "EXPEDITION", label: "Expedition (12+d)" },
    ],
    budgetOptions: [
      { value: "UNDER_800", label: "Under $800" },
      { value: "800_1200", label: "$800–$1,200" },
      { value: "OVER_1200", label: "$1,200+" },
    ],
    sortOptions: [
      { value: "featured", label: "Featured & Duration" },
      { value: "price-asc", label: "Price: Low to High" },
      { value: "price-desc", label: "Price: High to Low" },
      { value: "duration-asc", label: "Shortest Duration" },
      { value: "altitude-desc", label: "Highest Elevation" },
    ],
    difficultyLabels: {
      EASY: "Easy",
      MODERATE: "Moderate",
      CHALLENGING: "Challenging",
      DEMANDING: "Demanding",
    },
  },
  compare: {
    add: "Compare",
    added: "Added",
    trayLabel: "Side-by-Side Comparison",
    selectedCount: "{count}/3 selected",
    compareNow: "Compare Routes",
    hideMatrix: "Close Comparison",
    clear: "Clear",
    maxHint: "Select up to 3 routes",
    matrixTitle: "Side-by-Side Trek Comparison",
    matrixSubtitle:
      "Compare altitude ceilings, seasonal windows, booking formats, and authoritative USD base rates.",
    rows: {
      region: "Region",
      duration: "Duration",
      elevation: "Max Elevation",
      difficulty: "Difficulty",
      seasons: "Best Seasons",
      routePoints: "Start → End",
      bookingMode: "Booking Format",
      deposit: "Permit Deposit",
      baseRate: "USD Base Rate",
    },
    bookingModes: {
      HYBRID: "Group or Private",
      INSTANT: "Instant Departure",
      ENQUIRY_ONLY: "Custom Enquiry",
    },
    viewRoute: "View Details",
    customizeRoute: "Customize",
  },
  readinessBand: {
    eyebrow: "Tailored Expedition Planning",
    title: "Can't decide between routes or dates?",
    subtitle:
      "Configure your party size, porter support, and preferred dates in the Trip Builder, or review Nepal permit and altitude guides first.",
    builderCta: "Open Interactive Trip Builder",
    enquiryCta: "Send Custom Enquiry",
    guidesCta: "Read Nepal Guides",
  },
  detail: {
    overviewHeading: "Trek Overview",
    departuresHeading: "Upcoming Group Departures",
    noDeparturesText:
      "No scheduled group departures yet for this route. Arrange a private departure on your dates.",
    seatsLeft: "{left} of {total} seats available",
    seatsFull: "No seats remaining",
    joinDeparture: "Join Departure",
    lodgingLabel: "Lodging:",
    mealsLabel: "Meals:",
    sidebarRateLabel: "Authoritative Base Rate",
    licensedGuides: "Government Licensed Himalayan Guides",
    flexibleChanges: "Flexible Date Changes (up to 30 days prior)",
    policiesLink: "Booking, Cancellation & Privacy Policies",
    altitudeSection: {
      eyebrow: "Altitude Safety & Profile",
      title: "Day-by-Day Elevation & Acclimatization",
      subtitle:
        "Visualizing scheduled stage elevations alongside core Himalayan altitude safety practices.",
      chartHeading: "Scheduled Stage Elevations (meters)",
      dayLabel: "Day",
      peakLabel: "Route Peak",
      noProfileNote:
        "Detailed day-by-day elevation points are finalized in your route briefing and quotation schedule.",
      acclimatizationRule: "Never ascend with worsening symptoms",
    },
    readinessGrid: {
      eyebrow: "Nepal & Israeli Readiness",
      title: "Permits, Seasons, Packing & Kosher Notes",
      subtitle:
        "Practical preparation grounded in this route's mountain corridor, altitude ceiling, and seasonal windows.",
      permitsTitle: "Required Mountain Permits",
      permitsNote:
        "Exact official permit fees are set by Nepalese authorities and confirmed in your locked USD quotation snapshot.",
      inclusionsMatchLabel: "Confirmed in route inclusions",
      seasonalTitle: "Seasonal Windows & Packing",
      seasonsLabel: "Recommended Seasons",
      packingLink: "View full packing checklist",
      israeliTitle: "Israeli & Kosher Logistics",
      guidesLink: "Explore full Kosher & Shabbat guide",
    },
    permitsByDestination: {
      annapurna: {
        regionLabel: "Annapurna Conservation Corridor",
        permits: [
          {
            code: "ACAP",
            name: "Annapurna Conservation Area Permit",
            detail:
              "Mandatory conservation entry permit checked at Besisahar, Dharapani, Manang, and Ghorepani checkpoints.",
          },
          {
            code: "TIMS",
            name: "Trekkers' Information Management System",
            detail:
              "Official safety registration linking your itinerary and emergency contact with Nepal trekking authorities.",
          },
        ],
      },
      everest: {
        regionLabel: "Khumbu & Sagarmatha Corridor",
        permits: [
          {
            code: "SNP",
            name: "Sagarmatha National Park Entry Permit",
            detail:
              "Required at the Monjo national park gate above Phakding for all Everest & Khumbu trails.",
          },
          {
            code: "KPLM / TIMS",
            name: "Khumbu Local Municipality & Safety Card",
            detail:
              "Local Khumbu Pasang Lhamu Rural Municipality entry registration issued at Lukla/Monjo alongside trail safety logging.",
          },
        ],
      },
      langtang: {
        regionLabel: "Langtang National Park Corridor",
        permits: [
          {
            code: "LNP",
            name: "Langtang National Park Entry Permit",
            detail:
              "Checked at Dhunche and Syabrubesi entry gates before ascending into the Langtang Valley.",
          },
          {
            code: "TIMS",
            name: "Trekkers' Information Management System",
            detail:
              "Mandatory trekker safety card registered through a licensed Nepal trekking operator.",
          },
        ],
      },
    },
    seasonalAdvisory: {
      highAltitudeNote:
        "This route reaches above 4,500m: bring a -10°C to -20°C sleeping bag, 800-fill down jacket, thermal base layers, and high-altitude evacuation insurance.",
      moderateAltitudeNote:
        "Moderate alpine elevation: pack breathable moisture-wicking layers, warm fleece/insulated mid-layer for chilly mornings, and rain protection.",
      generalLayersNote:
        "Spring (Mar–May) brings blooming rhododendrons and warmer valley trails; Autumn (Sep–Nov) brings crisp post-monsoon visibility.",
    },
  },
};

const he: TripsCopy = {
  heroChips: {
    curated: "מסלולים נבחרים מבית הארחה לבית הארחה",
    usdLocked: "תמחור רשמי בדולר ארה״ב",
    hebrewEnglish: "תדריכים בעברית ובאנגלית",
  },
  filters: {
    regionLabel: "אזור",
    categoryLabel: "סוג טיול",
    difficultyLabel: "רמת קושי",
    elevationLabel: "גובה מרבי",
    seasonLabel: "עונה",
    durationLabel: "משך",
    budgetLabel: "תקציב (USD)",
    sortLabel: "מיון לפי",
    allLabel: "הכל",
    activeCountOne: "מסנן אחד פעיל",
    activeCountMany: "{count} מסננים פעילים",
    matchingCountOne: "מסלול אחד תואם",
    matchingCountMany: "{count} מסלולים תואמים",
    clearAll: "נקה את כל הסינונים",
    exactDaysSuffix: "ימים (מהחיפוש)",
    emptyTitle: "לא נמצאו מסלולים התואמים לסינון שנבחר",
    emptyDesc:
      "נסו להרחיב את סינון הגובה, העונה או התקציב — או צרו מסלול מותאם אישית עם הצוות שלנו בקטמנדו.",
    elevationOptions: [
      { value: "UNDER_4000", label: "עד 4,000 מ׳" },
      { value: "4000_5000", label: "4,000–5,000 מ׳" },
      { value: "ABOVE_5000", label: "מעל 5,000 מ׳" },
    ],
    seasonOptions: [
      { value: "SPRING", label: "אביב (מרץ–מאי)" },
      { value: "AUTUMN", label: "סתיו (ספט׳–נוב׳)" },
      { value: "WINTER", label: "חורף (דצמ׳–פבר׳)" },
    ],
    durationOptions: [
      { value: "SHORT", label: "קצר (עד 6 ימים)" },
      { value: "CLASSIC", label: "קלאסי (7–11 ימים)" },
      { value: "EXPEDITION", label: "ארוך (12+ ימים)" },
    ],
    budgetOptions: [
      { value: "UNDER_800", label: "עד $800" },
      { value: "800_1200", label: "$800–$1,200" },
      { value: "OVER_1200", label: "מעל $1,200" },
    ],
    sortOptions: [
      { value: "featured", label: "מומלצים ומשך" },
      { value: "price-asc", label: "מחיר: מהנמוך לגבוה" },
      { value: "price-desc", label: "מחיר: מהגבוה לנמוך" },
      { value: "duration-asc", label: "משך קצר ביותר" },
      { value: "altitude-desc", label: "גובה מרבי גבוה ביותר" },
    ],
    difficultyLabels: {
      EASY: "קל",
      MODERATE: "בינוני",
      CHALLENGING: "מאתגר",
      DEMANDING: "תובעני",
    },
  },
  compare: {
    add: "השוואה",
    added: "נוסף",
    trayLabel: "השוואה זו לצד זו",
    selectedCount: "{count}/3 נבחרו",
    compareNow: "השוואת מסלולים",
    hideMatrix: "סגירת ההשוואה",
    clear: "נקה",
    maxHint: "בחרו עד 3 מסלולים",
    matrixTitle: "השוואת טרקים זו לצד זו",
    matrixSubtitle:
      "השוו בין גובה מרבי, עונות מומלצות, מתכונת יציאה ומחיר בסיס רשמי בדולר.",
    rows: {
      region: "אזור",
      duration: "משך המסלול",
      elevation: "גובה מרבי",
      difficulty: "רמת קושי",
      seasons: "עונות מומלצות",
      routePoints: "התחלה ← סיום",
      bookingMode: "מתכונת הזמנה",
      deposit: "שיעור מקדמה",
      baseRate: "מחיר בסיס (USD)",
    },
    bookingModes: {
      HYBRID: "קבוצתי או פרטי",
      INSTANT: "יציאה מובטחת",
      ENQUIRY_ONLY: "בהתאמה אישית",
    },
    viewRoute: "צפייה במסלול",
    customizeRoute: "התאמה אישית",
  },
  readinessBand: {
    eyebrow: "תכנון מסע מותאם אישית",
    title: "מתלבטים בין מסלולים או תאריכים?",
    subtitle:
      "הגדירו גודל קבוצה, שירותי סבלות ותאריכים בבונה המסלולים, או עיינו קודם במדריכי האישורים והגובה.",
    builderCta: "פתיחת בונה המסלולים",
    enquiryCta: "שליחת בקשה אישית",
    guidesCta: "מדריכי נפאל ובטיחות",
  },
  detail: {
    overviewHeading: "סקירת המסלול",
    departuresHeading: "מועדי יציאה קבוצתית קרובים",
    noDeparturesText:
      "אין כרגע יציאות קבוצתיות מתוכננות למסלול זה. ניתן להזמין יציאה פרטית בתאריכים גמישים.",
    seatsLeft: "{left} מקומות פנויים מתוך {total}",
    seatsFull: "אין מקומות פנויים ביציאה זו",
    joinDeparture: "הצטרפו ליציאה",
    lodgingLabel: "לינה:",
    mealsLabel: "ארוחות:",
    sidebarRateLabel: "מחיר בסיס רשמי",
    licensedGuides: "מדריכי הרים מורשים בנפאל",
    flexibleChanges: "גמישות בהזזת תאריכים (עד 30 יום מראש)",
    policiesLink: "תנאי הזמנה, ביטול ופרטיות",
    altitudeSection: {
      eyebrow: "בטיחות גובה ופרופיל",
      title: "פרופיל גבהים יומי והתאקלמות",
      subtitle:
        "המחשת גובה השלבים המתוכננים לצד עקרונות ההתאקלמות והבטיחות בהימלאיה.",
      chartHeading: "גבהים מתוכננים לפי ימי המסלול (מטרים)",
      dayLabel: "יום",
      peakLabel: "שיא המסלול",
      noProfileNote:
        "פירוט הגבהים היומי נמסר במלואו בתדריך המסלול ובתוכנית ההצעה הרשמית.",
      acclimatizationRule: "לא ממשיכים לעלות כשמופיעים תסמינים מחמירים",
    },
    readinessGrid: {
      eyebrow: "היערכות לנפאל ולמטייל הישראלי",
      title: "אישורים, עונות, ציוד ולוגיסטיקת כשרות",
      subtitle:
        "מידע מעשי המבוסס על אזור המסלול, תקרת הגובה והעונות המומלצות.",
      permitsTitle: "אישורי שטח נדרשים",
      permitsNote:
        "אגרות האישורים הרשמיות נקבעות על ידי הרשויות בנפאל ומפורטות בהצעת המחיר הרשמית בדולר.",
      inclusionsMatchLabel: "כלול בפירוט המסלול",
      seasonalTitle: "עונות מומלצות ואריזה",
      seasonsLabel: "עונות מומלצות",
      packingLink: "לרשימת הציוד המלאה",
      israeliTitle: "לוגיסטיקה למטיילים ישראלים וכשרות",
      guidesLink: "למדריך הכשרות והשבת המלא",
    },
    permitsByDestination: {
      annapurna: {
        regionLabel: "מרחב שמורת האנאפורנה",
        permits: [
          {
            code: "ACAP",
            name: "אישור שמורת הטבע אנאפורנה",
            detail:
              "אישור כניסה חובה לשמורה הנבדק בתחנות הביקורת בבסיסהאר, דהרפני, מנאנג וגורפאני.",
          },
          {
            code: "TIMS",
            name: "כרטיס רישום מטיילים (TIMS)",
            detail:
              "רישום בטיחות רשמי המחבר בין פרטי המסלול לאיש הקשר לשעת חירום מול הרשויות בנפאל.",
          },
        ],
      },
      everest: {
        regionLabel: "מרחב חומבו וסגארמאטה",
        permits: [
          {
            code: "SNP",
            name: "אישור כניסה לפארק הלאומי סגארמאטה",
            detail:
              "נדרש בשער הפארק הלאומי במונג׳ו שמעל פאקדינג עבור כל מסלולי האוורסט וחומבו.",
          },
          {
            code: "KPLM / TIMS",
            name: "רישום מועצת חומבו וכרטיס בטיחות",
            detail:
              "רישום כניסה מקומי למועצת חומבו פאסנג להאמו המונפק בלוקלה/מונג׳ו לצד רישום הבטיחות.",
          },
        ],
      },
      langtang: {
        regionLabel: "מרחב הפארק הלאומי לנגטנג",
        permits: [
          {
            code: "LNP",
            name: "אישור כניסה לפארק הלאומי לנגטנג",
            detail:
              "נבדק בשערי הכניסה בדונצ׳ה וסיאברובסי לפני העלייה לעמק לנגטנג.",
          },
          {
            code: "TIMS",
            name: "כרטיס רישום מטיילים (TIMS)",
            detail:
              "כרטיס רישום בטיחות חובה המונפק דרך סוכנות טרקים מורשית בנפאל.",
          },
        ],
      },
    },
    seasonalAdvisory: {
      highAltitudeNote:
        "מסלול זה מגיע מעל 4,500 מ׳: יש להצטייד בשק שינה המתאים ל-10°C- עד 20°C-, מעיל פוך איכותי, שכבות תרמיות וביטוח חילוץ בגובה רב.",
      moderateAltitudeNote:
        "גובה אלפיני מתון: מומלץ להצטייד בשכבות מנדפות זיעה, פליז או מעיל בידוד קל לבקרים קרירים ומעיל גשם.",
      generalLayersNote:
        "האביב (מרץ–מאי) מביא פריחת רודודנדרון ומזג אוויר חמים יותר; הסתיו (ספט׳–נוב׳) מציע ראות צלולה לאחר המונסון.",
    },
  },
};

export function getTripsCopy(locale: Locale): TripsCopy {
  return locale === "he" ? he : en;
}
