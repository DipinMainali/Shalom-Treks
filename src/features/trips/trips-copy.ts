import type { Locale } from "@/lib/i18n/config";
import type {
  BudgetBand,
  DurationBand,
  ElevationBand,
  SeasonBand,
  TripSortOption,
} from "./trip-discovery";

export type CulturalFitKey =
  | "kosher"
  | "shabbat"
  | "hebrewGuide"
  | "noFlights"
  | "womenOnly";

export interface TripsCopy {
  heroChips: {
    curated: string;
    usdLocked: string;
    hebrewEnglish: string;
  };
  summaryBar: {
    regionsLabel: string;
    regionsDefault: string;
    seasonLabel: string;
    seasonDefault: string;
    culturalLabel: string;
    culturalDefault: string;
    budgetLabel: string;
    budgetDefault: string;
    shownCount: string; // "{shown} of {total} treks shown"
    viewList: string;
    viewMap: string;
  };
  filters: {
    regionLabel: string;
    categoryLabel: string;
    difficultyLabel: string;
    elevationLabel: string;
    seasonLabel: string;
    durationLabel: string;
    budgetLabel: string;
    culturalLabel: string;
    proposedBadge: string;
    culturalOptions: Array<{
      key: CulturalFitKey;
      label: string;
    }>;
    passoverCallout: {
      eyebrow: string;
      title: string;
      text: string;
      cta: string;
    };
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
    womenOnlyEmptyTitle: string;
    womenOnlyEmptyDesc: string;
    womenOnlyEnquiryCta: string;
    kosherActiveBanner: string;
    kosherActiveLink: string;
    elevationOptions: Array<{ value: ElevationBand; label: string }>;
    seasonOptions: Array<{ value: SeasonBand; label: string }>;
    durationOptions: Array<{ value: DurationBand; label: string }>;
    budgetOptions: Array<{ value: BudgetBand; label: string }>;
    sortOptions: Array<{ value: TripSortOption; label: string }>;
    difficultyLabels: Record<string, string>;
  };
  map: {
    title: string;
    eyebrow: string;
    resetZoom: string;
    topoLabel: string;
    legendTitle: string;
    legendSelected: string;
    legendHovered: string;
    legendRoute: string;
    legendHub: string;
    selectedBadge: string;
    elevationLabel: string;
    allInLabel: string;
    viewDayByDay: string;
    customizeBtn: string;
    trackerTeaser: string;
    trackerBadge: string;
    emptyMapHint: string;
  };
  compare: {
    add: string;
    added: string;
    trayLabel: string;
    selectedCount: string;
    compareNow: string;
    openComparePage: string;
    hideMatrix: string;
    clear: string;
    maxHint: string;
    emptySlot: string;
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
    quizCta: string;
    readinessCta: string;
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
    depositBoxLabel: string;
    depositBoxNote: string;
    licensedGuides: string;
    flexibleChanges: string;
    policiesLink: string;
    jumpBar: {
      overview: string;
      selfCheck: string;
      altitude: string;
      itinerary: string;
      receipt: string;
      guide: string;
      fears: string;
      teahouses: string;
      israeli: string;
      reviews: string;
    };
    selfCheck: {
      eyebrow: string;
      title: string;
      lead: string;
      readinessCta: string;
      goodFitTitle: string;
      goodFitBadge: string;
      altFitTitle: string;
      altFitBadgeHigh: string;
      altFitBadgeLow: string;
      highPoints: string[];
      lowPoints: string[];
      altHighPoints: string[];
      altLowPoints: string[];
      compareLink: string;
    };
    receipt: {
      eyebrow: string;
      title: string;
      subtitle: string;
      sampleNotice: string;
      includedGroup: string;
      optionalGroup: string;
      guideLine: string;
      porterLine: string;
      permitsLine: string;
      lodgingMealsLine: string;
      safetyLine: string;
      privateRoomLine: string;
      tipsLine: string;
      totalLabel: string;
      totalSub: string;
      honestPricingLink: string;
    };
    guideCard: {
      eyebrow: string;
      title: string;
      sampleBadge: string;
      placeholderNote: string;
      cta: string;
      yearsLabel: string;
      languagesLabel: string;
      firstAidLabel: string;
      licenceLabel: string;
    };
    fearsFaq: {
      eyebrow: string;
      title: string;
      items: Array<{ q: string; a: string }>;
    };
    teahouses: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tiers: Array<{
        badge: string;
        title: string;
        summary: string;
        specs: Array<{ k: string; v: string }>;
      }>;
    };
    israeliTrail: {
      eyebrow: string;
      title: string;
      subtitle: string;
      shabbatTitle: string;
      kosherTitle: string;
      kosherDisclaimer: string;
      kosherTiers: Array<{ tier: string; detail: string }>;
      chabadTitle: string;
      chabadDisclaimer: string;
      chabadLink: string;
      builderNote: string;
    };
    reviewsPreview: {
      eyebrow: string;
      title: string;
      sampleBadge: string;
      cta: string;
      items: Array<{
        quote: string;
        name: string;
        meta: string;
        initials: string;
      }>;
    };
    mobileSticky: {
      fromLabel: string;
      customizeCta: string;
    };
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
  summaryBar: {
    regionsLabel: "Regions",
    regionsDefault: "All Nepal corridors",
    seasonLabel: "Season",
    seasonDefault: "Spring · Autumn · Winter",
    culturalLabel: "Cultural Fit",
    culturalDefault: "Standard or Israeli-ready",
    budgetLabel: "USD Rate",
    budgetDefault: "All budgets",
    shownCount: "{shown} of {total} treks shown",
    viewList: "List",
    viewMap: "Map split",
  },
  filters: {
    regionLabel: "Region",
    categoryLabel: "Trip Type",
    difficultyLabel: "Difficulty",
    elevationLabel: "Max Elevation",
    seasonLabel: "Season",
    durationLabel: "Duration",
    budgetLabel: "USD Budget",
    culturalLabel: "Cultural & Pacing Fit",
    proposedBadge: "Proposed",
    culturalOptions: [
      { key: "kosher", label: "Kosher prep notes" },
      { key: "shabbat", label: "Shabbat-friendly pacing" },
      { key: "hebrewGuide", label: "Hebrew briefing / guide" },
      { key: "noFlights", label: "No domestic flights" },
      { key: "womenOnly", label: "Women-only departures" },
    ],
    passoverCallout: {
      eyebrow: "Passover & Sukkot Windows · R-C1",
      title: "Planning around Jewish holidays or Shabbat on the trail?",
      text: "Private or small-group schedules can place acclimatization rest days in Namche (3,440 m), Manang (3,540 m), or Kyanjin Gompa (3,870 m) over Shabbat — with honest 3-tier kosher guidance.",
      cta: "Read Kosher & Shabbat Guide",
    },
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
      "Try widening your elevation, season, cultural fit, or budget criteria — or design a custom route with our Kathmandu team.",
    womenOnlyEmptyTitle: "Women-only departures are currently a Proposed offering",
    womenOnlyEmptyDesc:
      "No fixed women-only group departures are published yet. Send a custom enquiry to arrange a private or small-group women-only departure with female guide leadership (subject to availability).",
    womenOnlyEnquiryCta: "Enquire for Women-Only Departure",
    kosherActiveBanner:
      "Kosher filter active: showing lodge-to-lodge routes (6+ days) with vegetarian dal bhat & sealed dry-pack planning. Teahouses have shared kitchens with NO rabbinical certification.",
    kosherActiveLink: "Read 3-tier Kosher Guide",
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
  map: {
    eyebrow: "Schematic Trail Topography",
    title: "Himalayan Corridors",
    resetZoom: "Reset view",
    topoLabel: "Topo schematic",
    legendTitle: "Map Key",
    legendSelected: "Selected route",
    legendHovered: "Hovered route",
    legendRoute: "Trail / flight link",
    legendHub: "City hub",
    selectedBadge: "Selected corridor",
    elevationLabel: "Max elevation",
    allInLabel: "Authoritative USD",
    viewDayByDay: "Day-by-day",
    customizeBtn: "Customize",
    trackerTeaser: "Evening SpO₂ & check-in map share",
    trackerBadge: "Proposed",
    emptyMapHint: "Click any pin on the map to preview a matching trek.",
  },
  compare: {
    add: "Compare",
    added: "Added",
    trayLabel: "Side-by-Side Comparison",
    selectedCount: "{count}/3 selected",
    compareNow: "Quick Matrix",
    openComparePage: "Full Compare Page",
    hideMatrix: "Close Comparison",
    clear: "Clear",
    maxHint: "Select up to 3 routes",
    emptySlot: "+ Add another trek (max 3)",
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
      "Take our 2-minute readiness check, answer the 7-question trek matcher, or customize your itinerary in the Trip Builder.",
    builderCta: "Open Trip Builder",
    enquiryCta: "Send Custom Enquiry",
    guidesCta: "Read Nepal Guides",
    quizCta: "Find My Trek Quiz",
    readinessCta: "Readiness Check",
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
    depositBoxLabel: "Reserve with deposit",
    depositBoxNote:
      "Remaining balance due prior to departure · USD locked 14 days once quoted.",
    licensedGuides: "Government Licensed Himalayan Guides",
    flexibleChanges: "Flexible Date Changes (up to 30 days prior)",
    policiesLink: "Booking, Cancellation & Privacy Policies",
    jumpBar: {
      overview: "Overview",
      selfCheck: "Self-check",
      altitude: "Altitude",
      itinerary: "Itinerary",
      receipt: "Price receipt",
      guide: "Your guide",
      fears: "Fears FAQ",
      teahouses: "Teahouses",
      israeli: "Israeli & Kosher",
      reviews: "Reviews",
    },
    selfCheck: {
      eyebrow: "Honest Self-Check",
      title: "Is this trek right for you?",
      lead: "There is no technical rope climbing on teahouse routes — what challenges trekkers is consecutive walking days, thin air, and cold mountain mornings. Check both columns honestly.",
      readinessCta: "Take 2-min readiness check",
      goodFitTitle: "Good fit if you…",
      goodFitBadge: "Strong match",
      altFitTitle: "Consider a gentler alternative if…",
      altFitBadgeHigh: "Try ≤ 4,200 m",
      altFitBadgeLow: "Step up option",
      highPoints: [
        "Can walk 5–6 hours uphill on stone steps carrying a 6–8 kg daypack.",
        "Will respect built-in acclimatization days without rushing ahead.",
        "Can train 3–4× weekly (stairs, incline walks, cardio) for 6–8 weeks pre-flight.",
        "Are comfortable with simple teahouse heating and shared high-mountain plumbing.",
      ],
      lowPoints: [
        "Can comfortably walk 3–5 hours a day on rolling forest and ridge trails.",
        "Prefer sleeping in warmer valleys with steady oxygen levels.",
        "Want lush mountain scenery and cultural villages without extreme altitude.",
        "Appreciate shorter schedules (5–9 days) with minimal cold-weather gear.",
      ],
      altHighPoints: [
        "You prefer sleeping below 4,200 m to minimize altitude-sickness risk.",
        "Tight international flights make weather-dependent mountain hops stressful.",
        "You have 10 days or fewer and want a gentler acclimatization curve.",
      ],
      altLowPoints: [
        "You want to push above 5,000 m for high glacial moraines or mountain passes.",
        "You already have multi-day high-altitude trekking experience.",
        "You have 12–16 days available for extended acclimatization stops.",
      ],
      compareLink: "Compare routes side by side",
    },
    receipt: {
      eyebrow: "Honest Price Receipt",
      title: "Illustrative Cost Allocation",
      subtitle:
        "See how your authoritative USD base rate translates into real trail logistics before requesting a formal quote snapshot.",
      sampleNotice: "Illustrative allocation · final itemized snapshot issued in Trip Builder",
      includedGroup: "Core expedition components",
      optionalGroup: "Optional choices in Trip Builder",
      guideLine: "Licensed lead guide & mountain coordination",
      porterLine: "Porter support allocation (regulated load cap)",
      permitsLine: "National park / conservation & e-TIMS permits",
      lodgingMealsLine: "Trail teahouse lodging & trek meals",
      safetyLine: "Daily SpO₂ checks · first-aid · ops check-ins",
      privateRoomLine: "Private lodge room / comfort upgrade",
      tipsLine: "Suggested team tips (guidance only, paid direct)",
      totalLabel: "Authoritative USD Base Rate",
      totalSub: "Locked 14 days once quoted · ILS/NPR reference only",
      honestPricingLink: "See full Honest Pricing breakdown",
    },
    guideCard: {
      eyebrow: "Real Faces, Not Logos",
      title: "Meet Your Trail Lead",
      sampleBadge: "Illustrative Profile",
      placeholderNote:
        "Guide name, portrait & licence placeholders are illustrative until your assigned staff profile is confirmed.",
      cta: "View full guide profile",
      yearsLabel: "Seasons",
      languagesLabel: "Languages",
      firstAidLabel: "Safety Focus",
      licenceLabel: "Licence Ref.",
    },
    fearsFaq: {
      eyebrow: "P1 · Anxiety Reducer",
      title: "The Honest Fears FAQ",
      items: [
        {
          q: "What if I get altitude sickness mid-trek?",
          a: "Your guide measures SpO₂ and Lake Louise symptoms every evening above 3,000 m. We never ascend with worsening symptoms — we rest, hydrate, or descend immediately.",
        },
        {
          q: "Are teahouses freezing or unclean?",
          a: "Dining halls are warmed by a central stove in the evening; bedrooms are unheated and simple. With a -10°C sleeping bag and thermal layers, nights are cozy.",
        },
        {
          q: "What happens if weather delays flights or roads?",
          a: "High-mountain routes build in buffer guidance and our Kathmandu operations desk coordinates rebooking or overland rerouting promptly.",
        },
        {
          q: "Will I hold back the group if I walk slowly?",
          a: "Private trips move strictly at your pace. Small groups follow 'bistari, bistari' (slowly, steadily) with an assistant guide when needed.",
        },
        {
          q: "Are there surprise fees once I land in Nepal?",
          a: "No. Permits, guide wages, and included logistics are locked in USD on your formal ST-... quote snapshot.",
        },
        {
          q: "Can I keep kosher or observe Shabbat on this trail?",
          a: "We coordinate realistic vegetarian teahouse meals, sealed dry packs, and Friday-Saturday rest stops in key hubs — see the honest expectations below.",
        },
      ],
    },
    teahouses: {
      eyebrow: "Trail Accommodation",
      title: "Teahouse Comfort Levels",
      subtitle:
        "Understand what standard mountain lodges look like and what upgrades are realistic along this corridor.",
      tiers: [
        {
          badge: "Standard (Included)",
          title: "Classic Mountain Teahouse",
          summary:
            "Family-run wooden/stone lodge with twin beds, warm dining room stove, and hearty freshly cooked meals.",
          specs: [
            { k: "Bathroom", v: "Shared hall (en-suite at lower stops)" },
            { k: "Charging & Wi-Fi", v: "Small lodge fee (solar above 4,000 m)" },
            { k: "Warmth", v: "Stove in dining hall · bring -10°C bag" },
          ],
        },
        {
          badge: "Builder Add-on",
          title: "Teahouse Comfort Upgrade",
          summary:
            "Prioritizes rooms with attached bathrooms at lower elevations and warmer lodge rooms where infrastructure exists.",
          specs: [
            { k: "Bathroom", v: "Private attached where available" },
            { k: "Hot Shower", v: "Prioritized gas/solar shower stops" },
            { k: "Availability", v: "Lower & mid-valley villages" },
          ],
        },
        {
          badge: "Custom Enquiry",
          title: "Boutique / Luxury Lodges",
          summary:
            "Available along select Annapurna & lower Khumbu stops (up to Namche/Lukla) with heated dining and thicker bedding.",
          specs: [
            { k: "Coverage", v: "Select lower corridors only" },
            { k: "Above 4,200 m", v: "Standard mountain lodges only" },
            { k: "Booking", v: "Arranged via Custom Enquiry" },
          ],
        },
      ],
    },
    israeliTrail: {
      eyebrow: "R-C1 · Israeli & Kosher Trail Logistics",
      title: "Shabbat Stops & Realistic Kosher Planning",
      subtitle:
        "Practical preparation for Israeli and observant travelers along this specific corridor.",
      shabbatTitle: "Recommended Shabbat Stop",
      kosherTitle: "Realistic 3-Tier Kosher Meal Guide",
      kosherDisclaimer:
        "Full honesty: Mountain teahouses have shared kitchens with NO rabbinical certification (no hechsher, no eruv, and no Shabbat hotplates/timers on solar power).",
      kosherTiers: [
        {
          tier: "1. Fresh Vegetarian Teahouse",
          detail:
            "Dal bhat (lentils, rice, vegetables), plain boiled potatoes, plain boiled eggs, oats, and herbal tea cooked to order.",
        },
        {
          tier: "2. Sealed Trail Provisions",
          detail:
            "Pack tuna cans, crackers, energy bars, instant soup, and personal utensils from home or Kathmandu in your porter duffle.",
        },
        {
          tier: "3. Strict / Passover Advance Prep",
          detail:
            "Coordinate dedicated sealed cookware, compact stove rules (where permitted by park regulations), and pre-trek Kathmandu shopping.",
        },
      ],
      chabadTitle: "Chabad Kathmandu & Pokhara Proximity",
      chabadDisclaimer:
        "Factual geographic note only: Shalom Treks has NO official affiliation or sponsorship with Chabad. Confirm addresses, meal registrations, and holiday hours directly [to verify].",
      chabadLink: "Open full Kosher & Shabbat Hub in Guides",
      builderNote:
        "Add a Hebrew briefing or Shabbat pacing note directly inside the Trip Builder.",
    },
    reviewsPreview: {
      eyebrow: "Sample Traveler Perspectives",
      title: "What Trekkers Say About This Corridor",
      sampleBadge: "Sample · Illustrative",
      cta: "Open Verified Reviews Hub",
      items: [
        {
          quote:
            "Sample: 'The acclimatization pace and evening SpO₂ check made all the difference above 4,000 meters.'",
          name: "Dana L. (Sample)",
          meta: "First trek · Haifa",
          initials: "DL",
        },
        {
          quote:
            "Sample: 'Everything was priced transparently in USD with zero hidden permit or flight surprises.'",
          name: "David & Ruth (Sample)",
          meta: "Ages 50+ · Jerusalem",
          initials: "DR",
        },
        {
          quote:
            "Sample: 'Friday early arrival and a calm Shabbat rest day fit naturally into the route.'",
          name: "Noa B. (Sample)",
          meta: "Post-army group · Tel Aviv",
          initials: "NB",
        },
      ],
    },
    mobileSticky: {
      fromLabel: "From",
      customizeCta: "Customize",
    },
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
      packingLink: "View interactive packing checklist",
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
            code: "KPLM",
            name: "Khumbu Pasang Lhamu Rural Municipality Permit",
            detail:
              "Local Khumbu municipal permit replacing TIMS in Everest, issued at Lukla/Monjo.",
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
  summaryBar: {
    regionsLabel: "אזורים",
    regionsDefault: "כל אזורי נפאל",
    seasonLabel: "עונה",
    seasonDefault: "אביב · סתיו · חורף",
    culturalLabel: "התאמה תרבותית",
    culturalDefault: "רגיל או מותאם לישראלים",
    budgetLabel: "טווח מחיר",
    budgetDefault: "כל התקציבים",
    shownCount: "מוצגים {shown} מתוך {total} טרקים",
    viewList: "רשימה",
    viewMap: "מפה ורשימה",
  },
  filters: {
    regionLabel: "אזור",
    categoryLabel: "סוג טיול",
    difficultyLabel: "רמת קושי",
    elevationLabel: "גובה מרבי",
    seasonLabel: "עונה",
    durationLabel: "משך",
    budgetLabel: "תקציב (USD)",
    culturalLabel: "התאמה תרבותית וקצב",
    proposedBadge: "מוצע",
    culturalOptions: [
      { key: "kosher", label: "היערכות לכשרות" },
      { key: "shabbat", label: "קצב מותאם לשבת" },
      { key: "hebrewGuide", label: "תדריך / מדריך בעברית" },
      { key: "noFlights", label: "ללא טיסות פנים" },
      { key: "womenOnly", label: "קבוצות נשים בלבד" },
    ],
    passoverCallout: {
      eyebrow: "עונות פסח וסוכות · R-C1",
      title: "מתכננים טרק סביב חגי תשרי, פסח או שבת בשטח?",
      text: "במסלולים פרטיים או קבוצתיים ניתן למקם את ימי ההתאקלמות בנמצ׳ה (3,440 מ׳), מאנאנג (3,540 מ׳) או קיאנג׳ין גומפה (3,870 מ׳) בשבת — עם מדריך כשרות מציאותי ב-3 רמות.",
      cta: "למדריך השבת והכשרות",
    },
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
      "נסו להרחיב את סינון הגובה, העונה, ההתאמה התרבותית או התקציב — או צרו מסלול מותאם אישית עם הצוות שלנו בקטמנדו.",
    womenOnlyEmptyTitle: "יציאות לנשים בלבד הן כרגע הצעה מתוכננת (Proposed)",
    womenOnlyEmptyDesc:
      "טרם פורסמו יציאות קבוצתיות קבועות לנשים בלבד. ניתן לשלוח פנייה אישית לתיאום מסלול פרטי או קבוצה קטנה בהובלת מדריכה אישה (בכפוף לזמינות).",
    womenOnlyEnquiryCta: "פנייה ליציאת נשים בלבד",
    kosherActiveBanner:
      "סינון כשרות פעיל: מוצגים מסלולי לודג׳ים (6+ ימים) עם תיאום דאל באט צמחוני ואריזות יבשות סגורות. בבתי התה המטבחים משותפים וללא השגחה רבנית.",
    kosherActiveLink: "למדריך הכשרות ב-3 רמות",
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
  map: {
    eyebrow: "טופוגרפיית שבילים סכמטית",
    title: "מרחבי ההימלאיה",
    resetZoom: "איפוס מבט",
    topoLabel: "מפה סכמטית",
    legendTitle: "מקרא מפה",
    legendSelected: "מסלול נבחר",
    legendHovered: "מסלול מסומן",
    legendRoute: "חיבור שביל / טיסה",
    legendHub: "מוקד עירוני",
    selectedBadge: "אזור נבחר",
    elevationLabel: "גובה מרבי",
    allInLabel: "מחיר רשמי בדולר",
    viewDayByDay: "פירוט יומי",
    customizeBtn: "התאמה אישית",
    trackerTeaser: "שיתוף SpO₂ ומיקום ערב על המפה",
    trackerBadge: "מוצע",
    emptyMapHint: "לחצו על כל סיכה במפה לצפייה מקדימה במסלול.",
  },
  compare: {
    add: "השוואה",
    added: "נוסף",
    trayLabel: "השוואה זו לצד זו",
    selectedCount: "{count}/3 נבחרו",
    compareNow: "מטריצה מהירה",
    openComparePage: "עמוד ההשוואה המלא",
    hideMatrix: "סגירת ההשוואה",
    clear: "נקה",
    maxHint: "בחרו עד 3 מסלולים",
    emptySlot: "+ הוסיפו טרק שלישי (עד 3)",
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
      "השלימו בדיקת מוכנות של 2 דקות, ענו על שאלון התאמת הטרק או עצבו מסלול משלכם בבונה הטיולים.",
    builderCta: "פתיחת בונה המסלולים",
    enquiryCta: "שליחת בקשה אישית",
    guidesCta: "מדריכי נפאל ובטיחות",
    quizCta: "שאלון התאמת טרק",
    readinessCta: "בדיקת מוכנות",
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
    depositBoxLabel: "שריון במקדמה",
    depositBoxNote:
      "יתרה לתשלום לפני היציאה · המחיר בדולר נעול ל-14 יום מרגע הצעה.",
    licensedGuides: "מדריכי הרים מורשים בנפאל",
    flexibleChanges: "גמישות בהזזת תאריכים (עד 30 יום מראש)",
    policiesLink: "תנאי הזמנה, ביטול ופרטיות",
    jumpBar: {
      overview: "סקירה",
      selfCheck: "התאמה אישית",
      altitude: "פרופיל גובה",
      itinerary: "מסלול יומי",
      receipt: "פירוט מחיר",
      guide: "המדריך",
      fears: "חששות נפוצים",
      teahouses: "בתי תה",
      israeli: "שבת וכשרות",
      reviews: "חוות דעת",
    },
    selfCheck: {
      eyebrow: "בדיקה כנה מראש",
      title: "האם המסלול הזה מתאים לכם?",
      lead: "בטרקי בתי התה אין טיפוס טכני בחבלים — האתגר הוא ימי הליכה רצופים, אוויר דליל ובקרים קרים. קראו את שתי העמודות בכנות.",
      readinessCta: "לבדיקת מוכנות של 2 דקות",
      goodFitTitle: "מתאים לכם אם אתם…",
      goodFitBadge: "התאמה טובה",
      altFitTitle: "שקלו חלופה מתונה יותר אם…",
      altFitBadgeHigh: "עד 4,200 מ׳",
      altFitBadgeLow: "שדרוג גובה",
      highPoints: [
        "מסוגלים ללכת 5–6 שעות בעלייה על מדרגות אבן עם תרמיל יום של 6–8 ק״ג.",
        "מוכנים לכבד ימי התאקלמות מובנים בלי לרוץ קדימה.",
        "יכולים להתאמן 3–4 פעמים בשבוע (מדרגות, הליכות שיפוע) 6–8 שבועות לפני הטיסה.",
        "מסתדרים בנוחות עם חימום בסיסי בחדר האוכל ותנאי שטח הרריים.",
      ],
      lowPoints: [
        "הולכים בנוחות 3–5 שעות ביום בשבילי יער ורכסים מתונים.",
        "מעדיפים לינה בעמקים חמימים יותר עם רמת חמצן יציבה.",
        "מחפשים נופי פסגות וכפרים אותנטיים ללא גובה קיצוני.",
        "רוצים לוח זמנים קצר יותר (5–9 ימים) עם ציוד קל יחסית.",
      ],
      altHighPoints: [
        "אתם מעדיפים לישון מתחת ל-4,200 מ׳ כדי להפחית סיכון לגובה.",
        "לו״ז טיסות צפוף מקשה עליכם להוסיף ימי גיבוי למזג אוויר.",
        "יש לכם 10 ימים או פחות ואתם רוצים עקומת גובה מתונה יותר.",
      ],
      altLowPoints: [
        "אתם רוצים לטפס מעל 5,000 מ׳ לנופי קרחונים ומעברי הרים גבוהים.",
        "יש לכם כבר ניסיון בטרקים רב-יומיים בגובה.",
        "יש לכם 12–16 ימים פנויים לימי התאקלמות נוספים.",
      ],
      compareLink: "השוו מסלולים זה לצד זה",
    },
    receipt: {
      eyebrow: "קבלת מחיר שקופה",
      title: "חלוקת עלויות להמחשה",
      subtitle:
        "ראו כיצד מחיר הבסיס בדולר מתחלק ללוגיסטיקת השטח עוד לפני הפקת הצעת המחיר הרשמית.",
      sampleNotice: "חלוקה להמחשה · פירוט רשמי נעול מונפק בבונה הטיולים",
      includedGroup: "מרכיבי ליבה במסלול",
      optionalGroup: "בחירות נוספות בבונה הטיולים",
      guideLine: "מדריך מוביל מורשה ותיאום שטח",
      porterLine: "שירות סבלות (תקרת משקל מפוקחת)",
      permitsLine: "אישורי שמורה / פארק ורישום e-TIMS",
      lodgingMealsLine: "לינה בבתי תה וארוחות על השביל",
      safetyLine: "בדיקות SpO₂ יומיות · ערכת עזרה ראשונה · קשר תפעולי",
      privateRoomLine: "שדרוג לחדר פרטי / נוחות",
      tipsLine: "טיפ מומלץ לצוות (הערכה בלבד, משולם ישירות)",
      totalLabel: "מחיר בסיס רשמי בדולר",
      totalSub: "נעול ל-14 יום מרגע הצעה · שקל/רופי להמחשה בלבד",
      honestPricingLink: "לפירוט המלא בעמוד התמחור השקוף",
    },
    guideCard: {
      eyebrow: "פנים אמיתיות, לא לוגו",
      title: "הכירו את מוביל המסלול",
      sampleBadge: "פרופיל להמחשה",
      placeholderNote:
        "שם המדריך, התמונה ומספרי הרישיון הם להמחשה עד לאישור שיבוץ הצוות בפועל.",
      cta: "לפרופיל המדריך המלא",
      yearsLabel: "עונות",
      languagesLabel: "שפות",
      firstAidLabel: "בטיחות",
      licenceLabel: "רישיון",
    },
    fearsFaq: {
      eyebrow: "P1 · הפחתת חששות",
      title: "שאלות שכולם חוששים לשאול",
      items: [
        {
          q: "מה קורה אם ארגיש מחלת גבהים באמצע הטרק?",
          a: "המדריך בודק סטורציה (SpO₂) ומדד Lake Louise בכל ערב מעל 3,000 מ׳. לא עולים כשיש תסמינים מחמירים — עוצרים, נחים או יורדים מיד.",
        },
        {
          q: "האם בתי התה קפואים או לא נקיים?",
          a: "חדר האוכל מחומם בערב בתנור מרכזי; חדרי השינה פשוטים וללא חימום. עם שק שינה ל-10°C- ושכבות תרמיות הלינה נעימה.",
        },
        {
          q: "מה קורה אם מזג האוויר מעכב טיסות או דרכים?",
          a: "מסלולי ההרים הגבוהים כוללים המלצת ימי גיבוי וצוות קטמנדו מתאם שינויי טיסה או חלופה יבשתית.",
        },
        {
          q: "האם אעכב את הקבוצה אם אלך לאט?",
          a: "בטיול פרטי הקצב הוא שלכם בלבד. בקבוצות הולכים בקצב רגוע ('ביסטרי, ביסטרי') עם ליווי עוזר מדריך בעת הצורך.",
        },
        {
          q: "יש חיובים מפתיעים כשמגיעים לנפאל?",
          a: "לא. האישורים, שכר הצוות וההסעות הכלולות נעולים בדולר בהצעת ה-ST-... הרשמית.",
        },
        {
          q: "אפשר לשמור כשרות או שבת במסלול הזה?",
          a: "אנו מתאמים מנות צמחוניות פשוטות, מוצרים סגורים וימי מנוחה בשבת בנקודות מתאימות — ראו את התיאום הריאלי בהמשך.",
        },
      ],
    },
    teahouses: {
      eyebrow: "לינה על השביל",
      title: "רמות נוחות בבתי התה",
      subtitle:
        "מה מציעים בתי התה הרגילים בהימלאיה ואילו שדרוגים זמינים בפועל באזור זה.",
      tiers: [
        {
          badge: "סטנדרט (כלול)",
          title: "בית תה הררי מסורתי",
          summary:
            "אכסניית עץ ואבן משפחתית עם חדרי זוגות, תנור חם בחדר האוכל וארוחות טריות המבושלות במקום.",
          specs: [
            { k: "שירותים", v: "משותפים במסדרון (פרטיים בתחנות נמוכות)" },
            { k: "טעינה ואינטרנט", v: "בתשלום סמלי (סולארי מעל 4,000 מ׳)" },
            { k: "חימום", v: "בחדר האוכל · נדרש שק שינה ל-10°C-" },
          ],
        },
        {
          badge: "תוספת בבונה",
          title: "שדרוג נוחות בבתי תה",
          summary:
            "עדיפות לחדרים עם שירותים צמודים בתחנות הנמוכות וחדרים משודרגים היכן שהתשתית מאפשרת.",
          specs: [
            { k: "שירותים", v: "צמודים היכן שקיימים" },
            { k: "מקלחת חמה", v: "עדיפות בתחנות עם גז/סולאר" },
            { k: "זמינות", v: "בעיקר בעמקים הנמוכים והבינוניים" },
          ],
        },
        {
          badge: "פנייה מותאמת",
          title: "לודג׳ים בוטיק / פרימיום",
          summary:
            "זמינים בחלק מאזורי אנאפורנה וח׳ומבו הנמוכה (עד נמצ׳ה/לוקלה) עם חימום משופר ומצעים עבים.",
          specs: [
            { k: "כיסוי", v: "תחנות נבחרות באזור הנמוך בלבד" },
            { k: "מעל 4,200 מ׳", v: "לינה בבתי תה הרריים רגילים בלבד" },
            { k: "הזמנה", v: "בתיאום דרך טופס פנייה אישית" },
          ],
        },
      ],
    },
    israeliTrail: {
      eyebrow: "R-C1 · לוגיסטיקה למטייל הישראלי",
      title: "תחנות שבת והיערכות כשרות מציאותית",
      subtitle:
        "תכנון כן ומעשי למטיילים ישראלים ושומרי מסורת לאורך המסלול הזה.",
      shabbatTitle: "תחנת שבת מומלצת במסלול",
      kosherTitle: "מדריך כשרות מציאותי ב-3 רמות",
      kosherDisclaimer:
        "שקיפות מלאה: בבתי התה המטבחים משותפים ואין השגחה רבנית או תעודת כשרות (ללא עירוב וללא פלטות/שעוני שבת בחשמל סולארי).",
      kosherTiers: [
        {
          tier: "1. מנות צמחוניות טריות בבית התה",
          detail:
            "דאל באט (עדשים, אורז וירקות), תפוחי אדמה מבושלים, ביצים קשות, שיבולת שועל ותה ג׳ינג׳ר לפי הזמנה.",
        },
        {
          tier: "2. השלמות סגורות בתיק הדאפל",
          detail:
            "שימורי טונה, קרקרים, חטיפי אנרגיה, מנות חמות וכלים אישיים מהארץ או מקטמנדו בתוך תיק הסבל.",
        },
        {
          tier: "3. הקפדה מחמירה / פסח",
          detail:
            "תיאום כלים סגורים מראש, כללי גזייה אישית (היכן שמותר בפארק) והצטיידות מרוכזת בקטמנדו.",
        },
      ],
      chabadTitle: "קרבה לבית חב״ד בקטמנדו ובפוקרה",
      chabadDisclaimer:
        "מידע מיקומי בלבד: ל-Shalom Treks אין שיוך רשמי או חסות מול בית חב״ד. יש לבדוק ישירות מולם כתובת, הרשמה לארוחות וזמני חגים [לאימות].",
      chabadLink: "למדריך השבת והכשרות המלא",
      builderNote:
        "ניתן לבחור תדריך בעברית ולהוסיף בקשת שבת ישירות בבונה הטיולים.",
    },
    reviewsPreview: {
      eyebrow: "חוות דעת לדוגמה",
      title: "מבט מטיילים על האזור (דוגמה)",
      sampleBadge: "דוגמה להמחשה",
      cta: "למרכז הביקורות והמדיניות",
      items: [
        {
          quote:
            "דוגמה: 'קצב ההתאקלמות ובדיקת ה-SpO₂ בערבים עשו את כל ההבדל מעל גובה 4,000 מ׳.'",
          name: "דנה ל. (דוגמה)",
          meta: "טרק ראשון · חיפה",
          initials: "דל",
        },
        {
          quote:
            "דוגמה: 'הכל תומחר בשקיפות בדולר בלי הפתעות על אישורים או טיסות פנים.'",
          name: "דוד ורות (דוגמה)",
          meta: "בני 50+ · ירושלים",
          initials: "דר",
        },
        {
          quote:
            "דוגמה: 'הגעה מוקדמת בשישי ויום מנוחה בשבת השתלבו בצורה טבעית במסלול.'",
          name: "נועה ב. (דוגמה)",
          meta: "אחרי צבא · תל אביב",
          initials: "נב",
        },
      ],
    },
    mobileSticky: {
      fromLabel: "החל מ-",
      customizeCta: "התאמה אישית",
    },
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
      packingLink: "לרשימת הציוד האינטראקטיבית",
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
            code: "KPLM",
            name: "אישור מועצת חומבו פאסנג להאמו",
            detail:
              "אישור כניסה מקומי המחליף את ה-TIMS באזור האוורסט ומונפק בלוקלה/מונג׳ו.",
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
