import type { Locale } from "@/lib/i18n/config";
import type { GuidePortraitKey } from "@/features/home/home-images";

export type SeasonBarTone = "peak" | "good" | "fair" | "cold" | "avoid";

export interface RegionD8Profile {
  coordsLabel: string;
  districtLabel: string;
  parkTitle: string;
  parkSub: string;
  hubTitle: string;
  hubSub: string;
  guideRuleTitle: string;
  guideRuleSub: string;
  durationRange: string;
  durationSub: string;
  maxPointLabel: string;
  maxPointSub: string;
  mapEyebrow: string;
  mapTitle: string;
  mapCaption: string;
  mapStops: Array<{ name: string; elevation: string; highlight?: boolean }>;
  permitsEyebrow: string;
  permitsTitle: string;
  permitsBanner: string;
  permits: Array<{ title: string; detail: string; feeNote: string }>;
  honestyEyebrow: string;
  honestyTitle: string;
  honestySteps: Array<{ num: string; title: string; text: string }>;
  shabbatEyebrow: string;
  shabbatTitle: string;
  shabbatBody: string;
  shabbatNote: string;
  months: Array<{
    label: string;
    temp: string;
    pct: number;
    tone: SeasonBarTone;
  }>;
  guides: Array<{
    slug: string;
    name: string;
    specialty: string;
    languages: string;
    quote: string;
    portrait: GuidePortraitKey;
  }>;
}

export interface DestinationsCopy {
  explorer: {
    regionFilter: string;
    paceFilter: string;
    seasonFilter: string;
    allLabel: string;
    easyModerate: string;
    highAlpine: string;
    spring: string;
    autumn: string;
    winter: string;
    reset: string;
    emptyTitle: string;
    emptyDesc: string;
    unconfiguredTitle: string;
    unconfiguredDesc: string;
    compareLink: string;
    seasonPlannerLink: string;
  };
  detail: {
    seasonHeading: string;
    seasonSub: string;
    seasonPlannerCta: string;
    guidesEyebrow: string;
    guidesHeading: string;
    guidesSub: string;
    guidesCta: string;
    guidesPlaceholderBanner: string;
    guidesPlaceholderBadge: string;
    shabbatCta: string;
    safetyCta: string;
    illustrativeMapTag: string;
    monthLegend: {
      peak: string;
      good: string;
      cold: string;
      avoid: string;
    };
    regions: Record<"everest" | "annapurna" | "langtang", RegionD8Profile>;
  };
}

const en: DestinationsCopy = {
  explorer: {
    regionFilter: "Region",
    paceFilter: "Trail Pace",
    seasonFilter: "Season",
    allLabel: "All",
    easyModerate: "Easy / Moderate",
    highAlpine: "High Alpine",
    spring: "Spring",
    autumn: "Autumn",
    winter: "Winter",
    reset: "Reset",
    emptyTitle: "No regions match your current filters.",
    emptyDesc: "Reset filters to view all Himalayan corridors.",
    unconfiguredTitle:
      "Live Himalayan corridors load when connected to the catalog data source",
    unconfiguredDesc:
      "No published destination records are configured in this runtime environment yet. Explore our season planner or send a custom enquiry.",
    compareLink: "Compare Treks",
    seasonPlannerLink: "12-Month Season Planner",
  },
  detail: {
    seasonHeading: "When to trek — 12-month rhythm",
    seasonSub:
      "Bar height reflects indicative trail and visibility conditions; temperatures show daytime highs at mid-valley elevation.",
    seasonPlannerCta: "Open full 12-month planner",
    guidesEyebrow: "Regional Specialists",
    guidesHeading: "Guides who know this corridor by heart",
    guidesSub:
      "Meet your assigned guide on video before paying a deposit. Zero anonymous hand-offs.",
    guidesCta: "Meet all guides",
    guidesPlaceholderBanner:
      "Guide names, portraits & licence references are illustrative placeholders until verified staff profiles are supplied.",
    guidesPlaceholderBadge: "Placeholder",
    shabbatCta: "Read full Kosher & Shabbat Guide",
    safetyCta: "Altitude & Safety Center",
    illustrativeMapTag: "Schematic planning map · not for field navigation",
    monthLegend: {
      peak: "Peak window",
      good: "Good",
      cold: "Cold / Winter",
      avoid: "Monsoon / Rain",
    },
    regions: {
      everest: {
        coordsLabel: "27°59'N · 86°55'E",
        districtLabel: "Solukhumbu District",
        parkTitle: "Sagarmatha NP",
        parkSub: "UNESCO World Heritage",
        hubTitle: "Namche Bazaar",
        hubSub: "Hub · 3,440 m",
        guideRuleTitle: "Guide mandatory",
        guideRuleSub: "Licensed agency · 2023",
        durationRange: "8–18 days",
        durationSub: "Lukla flight corridors",
        maxPointLabel: "5,644 m",
        maxPointSub: "Kala Patthar ridge",
        mapEyebrow: "Trail Topography · Schematic",
        mapTitle: "Follow the Khumbu Valleys",
        mapCaption: "Dudh Koshi → Namche → Dingboche → Lobuche → EBC / Gokyo",
        mapStops: [
          { name: "Lukla", elevation: "2,860 m" },
          { name: "Namche Bazaar", elevation: "3,440 m", highlight: true },
          { name: "Tengboche", elevation: "3,867 m" },
          { name: "Dingboche", elevation: "4,410 m", highlight: true },
          { name: "Lobuche", elevation: "4,940 m" },
          { name: "EBC / Kala Patthar", elevation: "5,364–5,644 m", highlight: true },
        ],
        permitsEyebrow: "Region Permits Explained",
        permitsTitle: "Two local permits. No TIMS card.",
        permitsBanner:
          "e-TIMS is NOT used in Khumbu. Everest uses a local Khumbu rural municipality permit alongside Sagarmatha National Park entry.",
        permits: [
          {
            title: "1. Sagarmatha National Park Entry Permit",
            detail:
              "Issued at Kathmandu (NTB) or the Monjo gate above Phakding. Bring passport copy and photos.",
            feeNote: "Approx. NPR 3,000 + VAT [confirm current fee]",
          },
          {
            title: "2. Khumbu Pasang Lhamu Rural Municipality Permit",
            detail:
              "Local municipality fee replacing TIMS in the Everest corridor, issued on arrival at Lukla or Monjo.",
            feeNote: "Approx. NPR 2,000–3,000 [confirm current fee]",
          },
        ],
        honestyEyebrow: "Altitude & Flying Into Lukla",
        honestyTitle: "Honest logistics before you book flights.",
        honestySteps: [
          {
            num: "01",
            title: "Build +1 to +2 weather buffer days",
            text: "Tenzing-Hillary Airport (2,860 m) sits in a narrow mountain valley where clouds pause flights regularly. Never book an international flight the morning after your planned Lukla return.",
          },
          {
            num: "02",
            title: "Peak-season Ramechhap (Manthali) diversion",
            text: "In busy Oct–Nov and Mar–May, civil aviation shifts many Lukla flights to Ramechhap (~4–5 hr pre-dawn drive from Kathmandu).",
          },
          {
            num: "03",
            title: "Mandatory acclimatization above 3,000 m",
            text: "Two built-in rest days (Namche & Dingboche) plus evening SpO₂ and Lake Louise scoring — descend if symptoms worsen.",
          },
        ],
        shabbatEyebrow: "Shabbat & Kosher Pacing · R-C1",
        shabbatTitle: "Spending a calm Shabbat in Namche Bazaar (3,440 m)",
        shabbatBody:
          "Because Namche already includes a mandatory acclimatization rest day, private or Shabbat-paced groups can schedule Friday afternoon arrival through Saturday there with zero lost trail days. Mountain teahouses have shared kitchens with no rabbinical certification; we coordinate simple vegetarian meals and sealed dry goods.",
        shabbatNote:
          "DoT / TAAN licence ref: [to supply] · Chabad Kathmandu proximity: [to verify]",
        months: [
          { label: "Jan", temp: "+2°", pct: 36, tone: "cold" },
          { label: "Feb", temp: "+4°", pct: 42, tone: "cold" },
          { label: "Mar", temp: "+8°", pct: 76, tone: "good" },
          { label: "Apr", temp: "+11°", pct: 96, tone: "peak" },
          { label: "May", temp: "+14°", pct: 72, tone: "good" },
          { label: "Jun", temp: "+15°", pct: 28, tone: "avoid" },
          { label: "Jul", temp: "+15°", pct: 18, tone: "avoid" },
          { label: "Aug", temp: "+14°", pct: 20, tone: "avoid" },
          { label: "Sep", temp: "+13°", pct: 56, tone: "fair" },
          { label: "Oct", temp: "+12°", pct: 100, tone: "peak" },
          { label: "Nov", temp: "+7°", pct: 92, tone: "peak" },
          { label: "Dec", temp: "+4°", pct: 40, tone: "cold" },
        ],
        guides: [
          {
            slug: "pemba-s",
            name: "Pemba S.",
            specialty: "14 seasons · Everest",
            languages: "EN · NE · HE basics",
            quote:
              "Namche isn't a stopover — it's where your lungs start trusting the Himalaya.",
            portrait: "pemba",
          },
          {
            slug: "ang-d",
            name: "Ang D.",
            specialty: "17 seasons · High Passes",
            languages: "Fluent HE · EN · NE",
            quote:
              "Slow mornings and honest SpO₂ checks beat bravado every single day on Cho La.",
            portrait: "ang",
          },
          {
            slug: "dawa-l",
            name: "Dawa L.",
            specialty: "10 seasons · Heritage",
            languages: "EN · NE",
            quote:
              "Knowing the monastery stories and bakery owners turns a hard walk into a home.",
            portrait: "dawa",
          },
        ],
      },
      annapurna: {
        coordsLabel: "28°35'N · 83°49'E",
        districtLabel: "Kaski & Manang",
        parkTitle: "Annapurna CA",
        parkSub: "Largest conservation area",
        hubTitle: "Pokhara & Manang",
        hubSub: "822 m → 3,540 m",
        guideRuleTitle: "Guide mandatory",
        guideRuleSub: "ACAP + e-TIMS required",
        durationRange: "4–16 days",
        durationSub: "Overland road & jeep",
        maxPointLabel: "5,416 m",
        maxPointSub: "Thorong La Pass",
        mapEyebrow: "Trail Topography · Schematic",
        mapTitle: "Follow the Annapurna Sanctuary & Circuit",
        mapCaption: "Pokhara → Nayapul / Besisahar → Chomrong / Manang → ABC / Thorong La",
        mapStops: [
          { name: "Pokhara", elevation: "822 m" },
          { name: "Poon Hill", elevation: "3,210 m" },
          { name: "Chomrong / Manang", elevation: "2,170 / 3,540 m", highlight: true },
          { name: "Annapurna BC", elevation: "4,130 m", highlight: true },
          { name: "Thorong La Pass", elevation: "5,416 m", highlight: true },
        ],
        permitsEyebrow: "Region Permits Explained",
        permitsTitle: "ACAP Conservation + e-TIMS Card",
        permitsBanner:
          "Annapurna treks require both the Annapurna Conservation Area Permit (ACAP) and a registered e-TIMS safety card via a licensed agency.",
        permits: [
          {
            title: "1. Annapurna Conservation Area Permit (ACAP)",
            detail:
              "Checked at Besisahar, Dharapani, Manang, and Ghorepani checkpoints; issued in Kathmandu or Pokhara.",
            feeNote: "Approx. NPR 3,000 [confirm current fee]",
          },
          {
            title: "2. Trekkers' Information Management System (e-TIMS)",
            detail:
              "Mandatory trekker safety registration linked to your licensed guide and emergency contact.",
            feeNote: "Approx. NPR 2,000 [confirm current fee]",
          },
        ],
        honestyEyebrow: "Overland Access & Elevation Honesty",
        honestyTitle: "No mountain flight delays — diverse altitude options.",
        honestySteps: [
          {
            num: "01",
            title: "Zero domestic flight dependency",
            text: "Reaching Pokhara and the trailheads by road or 25-minute Kathmandu–Pokhara flight eliminates Lukla-style weather cancellations.",
          },
          {
            num: "02",
            title: "Choose your ceiling: 3,210 m to 5,416 m",
            text: "Poon Hill (3,210 m) and ABC (4,130 m) stay well below 4,500 m for first-timers; the Circuit crosses Thorong La at 5,416 m.",
          },
          {
            num: "03",
            title: "Natural hot springs & Pokhara lakeside recovery",
            text: "Jhinu Danda hot springs and Lakeside Pokhara offer comfortable recovery straight off the trail.",
          },
        ],
        shabbatEyebrow: "Shabbat & Kosher Pacing · R-C1",
        shabbatTitle: "Calm Shabbat in Manang (3,540 m) or Chomrong",
        shabbatBody:
          "On the Annapurna Circuit, Manang's mandatory acclimatization stop pairs naturally with Shabbat. On shorter ABC routes, Chomrong or Pokhara Lakeside offer comfortable Shabbat stops with proximity to Chabad Pokhara [to verify]. Shared teahouse kitchens have no rabbinical certification.",
        shabbatNote:
          "Chabad Pokhara proximity: [Check directly] · No official affiliation.",
        months: [
          { label: "Jan", temp: "+7°", pct: 48, tone: "cold" },
          { label: "Feb", temp: "+9°", pct: 56, tone: "fair" },
          { label: "Mar", temp: "+13°", pct: 82, tone: "good" },
          { label: "Apr", temp: "+16°", pct: 96, tone: "peak" },
          { label: "May", temp: "+18°", pct: 74, tone: "good" },
          { label: "Jun", temp: "+19°", pct: 26, tone: "avoid" },
          { label: "Jul", temp: "+19°", pct: 18, tone: "avoid" },
          { label: "Aug", temp: "+18°", pct: 20, tone: "avoid" },
          { label: "Sep", temp: "+17°", pct: 58, tone: "fair" },
          { label: "Oct", temp: "+16°", pct: 100, tone: "peak" },
          { label: "Nov", temp: "+11°", pct: 92, tone: "peak" },
          { label: "Dec", temp: "+8°", pct: 54, tone: "cold" },
        ],
        guides: [
          {
            slug: "sita-g",
            name: "Sita G.",
            specialty: "9 seasons · Annapurna",
            languages: "EN · NE · HE basics",
            quote:
              "Pacing the stone stairs to Sanctuary slowly lets everyone enjoy the amphitheater.",
            portrait: "sita",
          },
          {
            slug: "bikash-r",
            name: "Bikash R.",
            specialty: "12 seasons · Thorong La",
            languages: "EN · NE",
            quote:
              "Respecting Manang rest days turns Thorong La from a slog into a clear sunrise.",
            portrait: "bikash",
          },
          {
            slug: "ang-d",
            name: "Ang D.",
            specialty: "17 seasons · High Passes",
            languages: "Fluent HE · EN · NE",
            quote:
              "Clear expectations on teahouse comfort keep groups relaxed from day one.",
            portrait: "ang",
          },
        ],
      },
      langtang: {
        coordsLabel: "28°12'N · 85°33'E",
        districtLabel: "Rasuwa District",
        parkTitle: "Langtang NP",
        parkSub: "Nearest Himalayan park",
        hubTitle: "Kyanjin Gompa",
        hubSub: "Alpine base · 3,870 m",
        guideRuleTitle: "Guide mandatory",
        guideRuleSub: "LNP + e-TIMS required",
        durationRange: "7–11 days",
        durationSub: "Overland jeep from KTM",
        maxPointLabel: "4,984 m",
        maxPointSub: "Tserko Ri day hike",
        mapEyebrow: "Trail Topography · Schematic",
        mapTitle: "Follow the Langtang Glacial Valley",
        mapCaption: "Kathmandu → Syabrubesi → Lama Hotel → Langtang Village → Kyanjin Gompa",
        mapStops: [
          { name: "Kathmandu", elevation: "1,400 m" },
          { name: "Syabrubesi", elevation: "1,550 m" },
          { name: "Lama Hotel", elevation: "2,470 m" },
          { name: "Kyanjin Gompa", elevation: "3,870 m", highlight: true },
          { name: "Kyanjin Ri / Tserko Ri", elevation: "4,773–4,984 m", highlight: true },
        ],
        permitsEyebrow: "Region Permits Explained",
        permitsTitle: "Langtang National Park + e-TIMS",
        permitsBanner:
          "Langtang requires the Langtang National Park Entry Permit (checked at Dhunche/Syabrubesi) and an agency-issued e-TIMS card.",
        permits: [
          {
            title: "1. Langtang National Park Entry Permit",
            detail:
              "Checked at Dhunche and Syabrubesi entry gates before walking along the Langtang Khola.",
            feeNote: "Approx. NPR 3,000 + VAT [confirm current fee]",
          },
          {
            title: "2. Trekkers' Information Management System (e-TIMS)",
            detail:
              "Mandatory registration processed by a licensed Nepal trekking operator.",
            feeNote: "Approx. NPR 2,000 [confirm current fee]",
          },
        ],
        honestyEyebrow: "Overland Convenience & Quiet Trails",
        honestyTitle: "No domestic flights. Big peaks within 8–10 days.",
        honestySteps: [
          {
            num: "01",
            title: "Direct overland jeep from Kathmandu",
            text: "A 6–7 hour scenic drive north reaches Syabrubesi without relying on mountain flights.",
          },
          {
            num: "02",
            title: "Quieter trails & Tamang heritage",
            text: "Far fewer crowds than Everest or Annapurna, with yak-cheese stops and glacier panoramas right from Kyanjin.",
          },
          {
            num: "03",
            title: "Sleep at 3,870 m, hike high to 4,773 m",
            text: "Sleeping at Kyanjin Gompa (3,870 m) while ascending Kyanjin Ri by day follows classic 'climb high, sleep moderate' safety.",
          },
        ],
        shabbatEyebrow: "Shabbat & Kosher Pacing · R-C1",
        shabbatTitle: "Quiet Shabbat in Kyanjin Gompa (3,870 m)",
        shabbatBody:
          "Kyanjin Gompa sits directly beneath Langtang Lirung with two-night stays built into most itineraries — making it an effortless Shabbat stop with zero wasted days. Fresh vegetarian dal bhat, potatoes, and boiled eggs are standard; sealed kosher snacks travel in your duffle.",
        shabbatNote:
          "Shared teahouse kitchens have no rabbinical certification.",
        months: [
          { label: "Jan", temp: "+5°", pct: 45, tone: "cold" },
          { label: "Feb", temp: "+7°", pct: 55, tone: "fair" },
          { label: "Mar", temp: "+11°", pct: 80, tone: "good" },
          { label: "Apr", temp: "+14°", pct: 95, tone: "peak" },
          { label: "May", temp: "+16°", pct: 74, tone: "good" },
          { label: "Jun", temp: "+17°", pct: 26, tone: "avoid" },
          { label: "Jul", temp: "+17°", pct: 18, tone: "avoid" },
          { label: "Aug", temp: "+16°", pct: 20, tone: "avoid" },
          { label: "Sep", temp: "+15°", pct: 60, tone: "fair" },
          { label: "Oct", temp: "+14°", pct: 100, tone: "peak" },
          { label: "Nov", temp: "+9°", pct: 90, tone: "peak" },
          { label: "Dec", temp: "+6°", pct: 52, tone: "cold" },
        ],
        guides: [
          {
            slug: "ram-t",
            name: "Ram T.",
            specialty: "8 seasons · Langtang",
            languages: "EN · NE · Tamang",
            quote:
              "Langtang gives you glacier views and local village warmth without flight stress.",
            portrait: "ram",
          },
          {
            slug: "sita-g",
            name: "Sita G.",
            specialty: "9 seasons · Valley Trails",
            languages: "EN · NE · HE basics",
            quote:
              "Taking two calm nights in Kyanjin makes Kyanjin Ri sunrise feel effortless.",
            portrait: "sita",
          },
          {
            slug: "dawa-l",
            name: "Dawa L.",
            specialty: "10 seasons · Heritage",
            languages: "EN · NE",
            quote:
              "Every valley along the Langtang Khola tells a story of resilience.",
            portrait: "dawa",
          },
        ],
      },
    },
  },
};

const he: DestinationsCopy = {
  explorer: {
    regionFilter: "אזור",
    paceFilter: "רמת מאמץ",
    seasonFilter: "עונה מומלצת",
    allLabel: "הכל",
    easyModerate: "קל / בינוני",
    highAlpine: "מאתגר / גבוה",
    spring: "אביב",
    autumn: "סתיו",
    winter: "חורף",
    reset: "איפוס",
    emptyTitle: "לא נמצאו אזורים התואמים לסינון הנוכחי.",
    emptyDesc: "אפסו את הסינון כדי לצפות בכל אזורי ההימלאיה.",
    unconfiguredTitle: "האזורים נטענים בעת חיבור למקור נתוני המסלולים",
    unconfiguredDesc:
      "לא הוגדרו יעדים פעילים בסביבת הרצה זו כרגע. ניתן להיעזר במתכנן העונות או לשלוח פנייה אישית.",
    compareLink: "השוואת טרקים",
    seasonPlannerLink: "מתכנן עונות שנתי",
  },
  detail: {
    seasonHeading: "מתי לצאת — קצב 12 החודשים",
    seasonSub:
      "גובה העמודות משקף תנאי שביל וראות ממוצעים; הטמפרטורות מציינות שיא יום בגובה בינוני.",
    seasonPlannerCta: "למתכנן 12 החודשים המלא",
    guidesEyebrow: "מומחי האזור",
    guidesHeading: "מדריכים שמכירים כל עיקול בעמק",
    guidesSub:
      "פגשו את המדריך שלכם בשיחת וידאו לפני תשלום מקדמה. אפס העברות אנונימיות.",
    guidesCta: "לכל המדריכים",
    guidesPlaceholderBanner:
      "שמות המדריכים, התמונות ומספרי הרישיון הם להמחשה עד לאספקת פרופילי צוות מאומתים.",
    guidesPlaceholderBadge: "להמחשה",
    shabbatCta: "למדריך השבת והכשרות המלא",
    safetyCta: "מרכז הבטיחות והגובה",
    illustrativeMapTag: "מפה סכמטית לתכנון · אינה מיועדת לניווט שטח",
    monthLegend: {
      peak: "שיא עונה",
      good: "תנאים טובים",
      cold: "קר / חורף",
      avoid: "מונסון / גשום",
    },
    regions: {
      everest: {
        coordsLabel: "27°59'N · 86°55'E",
        districtLabel: "מחוז סולוחומבו",
        parkTitle: "פארק סגארמאטה",
        parkSub: "אתר מורשת עולמית",
        hubTitle: "נמצ׳ה בזאר",
        hubSub: "מוקד מרכזי · 3,440 מ׳",
        guideRuleTitle: "מדריך חובה",
        guideRuleSub: "סוכנות מורשית · 2023",
        durationRange: "8–18 ימים",
        durationSub: "גישה בטיסה ללוקלה",
        maxPointLabel: "5,644 מ׳",
        maxPointSub: "תצפית קאלה פאתאר",
        mapEyebrow: "טופוגרפיה אזורית · סכמטי",
        mapTitle: "נתיבי עמקי הח׳ומבו",
        mapCaption: "דוד קושי ← נמצ׳ה ← דינגבוצ׳ה ← לובוצ׳ה ← EBC / גוקיו",
        mapStops: [
          { name: "לוקלה", elevation: "2,860 m" },
          { name: "נמצ׳ה בזאר", elevation: "3,440 m", highlight: true },
          { name: "טנגבוצ׳ה", elevation: "3,867 m" },
          { name: "דינגבוצ׳ה", elevation: "4,410 m", highlight: true },
          { name: "לובוצ׳ה", elevation: "4,940 m" },
          { name: "EBC / קאלה פאתאר", elevation: "5,364–5,644 m", highlight: true },
        ],
        permitsEyebrow: "אישורי השטח באזור",
        permitsTitle: "שני אישורים מקומיים. ללא כרטיס TIMS.",
        permitsBanner:
          "במרחב ח׳ומבו לא משתמשים ב-e-TIMS. האזור פועל עם אישור מועצה מקומית בנוסף לכניסה לפארק הלאומי סגארמאטה.",
        permits: [
          {
            title: "1. אישור כניסה לפארק הלאומי סגארמאטה",
            detail:
              "מונפק בקטמנדו (NTB) או בשער הכניסה במונג׳ו מעל פאקדינג. נדרש עותק דרכון ותמונות.",
            feeNote: "כ-3,000 NPR + מע״מ [יש לאמת תעריף עדכני]",
          },
          {
            title: "2. אישור מועצה אזורית ח׳ומבו פאסנג להאמו",
            detail:
              "אגרה מקומית המחליפה את ה-TIMS באזור האוורסט, ומונפקת בהגעה ללוקלה או מונג׳ו.",
            feeNote: "כ-2,000–3,000 NPR [יש לאמת תעריף עדכני]",
          },
        ],
        honestyEyebrow: "גובה וטיסה ללוקלה",
        honestyTitle: "שקיפות מלאה לפני שסוגרים טיסות.",
        honestySteps: [
          {
            num: "01",
            title: "בנו +1 עד +2 ימי גיבוי למזג אוויר",
            text: "שדה התעופה בלוקלה (2,860 מ׳) שוכן בעמק צר שעננות עוצרת בו טיסות תכופות. אל תקבעו טיסה בינלאומית מיד בבוקר שאחרי החזרה.",
          },
          {
            num: "02",
            title: "הסטה לרמצ׳אפ (מנטהלי) בעונות השיא",
            text: "באוקטובר–נובמבר ובמרץ–מאי מרבית טיסות לוקלה יוצאות מרמצ׳אפ — נסיעה של כ-4–5 שעות לפנות בוקר מקטמנדו.",
          },
          {
            num: "03",
            title: "התאקלמות מובנית מעל 3,000 מ׳",
            text: "שני ימי מנוחה מובנים (נמצ׳ה ודינגבוצ׳ה) ובדיקת SpO₂ ומדד Lake Louise כל ערב — ירידה מידית אם התסמינים מחמירים.",
          },
        ],
        shabbatEyebrow: "שבת וכשרות בשביל · R-C1",
        shabbatTitle: "שבת שקטה בנמצ׳ה בזאר (3,440 מ׳)",
        shabbatBody:
          "מכיוון שבנמצ׳ה יש ממילא יום התאקלמות חובה, קבוצות ומטיילים שומרי שבת יכולים לתזמן הגעה בשישי מוקדם ומנוחת שבת שם בלי לאבד ימי הליכה. בבתי התה המטבחים משותפים ואין השגחת כשרות; אנו מתאמים מנות צמחוניות פשוטות וציוד יבש סגור.",
        shabbatNote:
          "רישיון DoT / TAAN: [להשלמה] · מרחק מבית חב״ד בקטמנדו: [לאימות]",
        months: [
          { label: "ינו", temp: "+2°", pct: 36, tone: "cold" },
          { label: "פבר", temp: "+4°", pct: 42, tone: "cold" },
          { label: "מרץ", temp: "+8°", pct: 76, tone: "good" },
          { label: "אפר", temp: "+11°", pct: 96, tone: "peak" },
          { label: "מאי", temp: "+14°", pct: 72, tone: "good" },
          { label: "יונ", temp: "+15°", pct: 28, tone: "avoid" },
          { label: "יול", temp: "+15°", pct: 18, tone: "avoid" },
          { label: "אוג", temp: "+14°", pct: 20, tone: "avoid" },
          { label: "ספט", temp: "+13°", pct: 56, tone: "fair" },
          { label: "אוק", temp: "+12°", pct: 100, tone: "peak" },
          { label: "נוב", temp: "+7°", pct: 92, tone: "peak" },
          { label: "דצמ", temp: "+4°", pct: 40, tone: "cold" },
        ],
        guides: [
          {
            slug: "pemba-s",
            name: "פמבה ס.",
            specialty: "14 עונות · אוורסט",
            languages: "אנגלית · נפאלית · עברית בסיסית",
            quote:
              "נמצ׳ה היא לא רק תחנת מעבר — שם הריאות מתחילות לסמוך על ההימלאיה.",
            portrait: "pemba",
          },
          {
            slug: "ang-d",
            name: "אנג ד.",
            specialty: "17 עונות · מעברים גבוהים",
            languages: "עברית שוטפת · אנגלית · נפאלית",
            quote:
              "בקרים רגועים ובדיקת SpO₂ כנה מנצחים כל יום את הניסיון למהר.",
            portrait: "ang",
          },
          {
            slug: "dawa-l",
            name: "דאווה ל.",
            specialty: "10 עונות · מורשת שרפה",
            languages: "אנגלית · נפאלית",
            quote:
              "ההיכרות עם המנזרים ובעלי בתי התה הופכת שביל מאתגר לבית.",
            portrait: "dawa",
          },
        ],
      },
      annapurna: {
        coordsLabel: "28°35'N · 83°49'E",
        districtLabel: "קאסקי ומנאנג",
        parkTitle: "שמורת אנאפורנה",
        parkSub: "אזור השימור הגדול בנפאל",
        hubTitle: "פוקרה ומנאנג",
        hubSub: "822 מ׳ ← 3,540 מ׳",
        guideRuleTitle: "מדריך חובה",
        guideRuleSub: "נדרש ACAP + e-TIMS",
        durationRange: "4–16 ימים",
        durationSub: "גישה יבשתית ברכב / ג׳יפ",
        maxPointLabel: "5,416 מ׳",
        maxPointSub: "מעבר ת׳ורונג לה",
        mapEyebrow: "טופוגרפיה אזורית · סכמטי",
        mapTitle: "מסלולי סובב אנאפורנה והבייס קמפ",
        mapCaption: "פוקרה ← נאיאפול / בסיסהאר ← צ׳ומרונג / מנאנג ← ABC / ת׳ורונג לה",
        mapStops: [
          { name: "פוקרה", elevation: "822 m" },
          { name: "פון היל", elevation: "3,210 m" },
          { name: "צ׳ומרונג / מנאנג", elevation: "2,170 / 3,540 m", highlight: true },
          { name: "אנאפורנה BC", elevation: "4,130 m", highlight: true },
          { name: "מעבר ת׳ורונג לה", elevation: "5,416 m", highlight: true },
        ],
        permitsEyebrow: "אישורי השטח באזור",
        permitsTitle: "אישור שמורת ACAP + כרטיס e-TIMS",
        permitsBanner:
          "טרקים באנאפורנה מחייבים הן את אישור שמורת הטבע ACAP והן רישום בטיחות e-TIMS דרך סוכנות מורשית.",
        permits: [
          {
            title: "1. אישור שמורת הטבע אנאפורנה (ACAP)",
            detail:
              "נבדק בתחנות הביקורת בבסיסהאר, דהרפני, מנאנג וגורפאני; מונפק בקטמנדו או בפוקרה.",
            feeNote: "כ-3,000 NPR [יש לאמת תעריף עדכני]",
          },
          {
            title: "2. כרטיס רישום מטיילים (e-TIMS)",
            detail:
              "רישום בטיחות חובה המקושר למדריך המורשה ולאיש הקשר שלכם לשעת חירום.",
            feeNote: "כ-2,000 NPR [יש לאמת תעריף עדכני]",
          },
        ],
        honestyEyebrow: "נגישות יבשתית ומנעד גבהים",
        honestyTitle: "ללא תלות בעיכובי טיסות הרים — מגוון רחב של גבהים.",
        honestySteps: [
          {
            num: "01",
            title: "גישה יבשתית נוחה מפוקרה",
            text: "ההגעה לשביל ברכב או בטיסה קצרה לפוקרה מבטלת את אי-הוודאות של טיסות לוקלה.",
          },
          {
            num: "02",
            title: "בחרו את תקרת הגובה: 3,210 עד 5,416 מ׳",
            text: "פון היל (3,210 מ׳) ו-ABC (4,130 מ׳) נשארים מתחת ל-4,500 מ׳ למתחילים; הסובב חוצה את ת׳ורונג לה בגובה 5,416 מ׳.",
          },
          {
            num: "03",
            title: "מעיינות חמים והתאוששות ליד האגם",
            text: "מעיינות ג׳ינו דאנדה ואזור לייקסייד בפוקרה מציעים התאוששות נוחה בסיום.",
          },
        ],
        shabbatEyebrow: "שבת וכשרות בשביל · R-C1",
        shabbatTitle: "מנוחת שבת במנאנג (3,540 מ׳) או בצ׳ומרונג",
        shabbatBody:
          "בסובב אנאפורנה יום ההתאקלמות במנאנג משתלב באופן טבעי עם שבת. במסלולי ABC קצרים יותר, צ׳ומרונג או פוקרה מאפשרים עצירה רגועה בסמוך לאזור בית חב״ד פוקרה [לאימות ישירות]. במטבחי בתי התה אין כשרות רשמית.",
        shabbatNote:
          "קרבה לבית חב״ד פוקרה: [לבדוק ישירות] · ללא שיוך רשמי.",
        months: [
          { label: "ינו", temp: "+7°", pct: 48, tone: "cold" },
          { label: "פבר", temp: "+9°", pct: 56, tone: "fair" },
          { label: "מרץ", temp: "+13°", pct: 82, tone: "good" },
          { label: "אפר", temp: "+16°", pct: 96, tone: "peak" },
          { label: "מאי", temp: "+18°", pct: 74, tone: "good" },
          { label: "יונ", temp: "+19°", pct: 26, tone: "avoid" },
          { label: "יול", temp: "+19°", pct: 18, tone: "avoid" },
          { label: "אוג", temp: "+18°", pct: 20, tone: "avoid" },
          { label: "ספט", temp: "+17°", pct: 58, tone: "fair" },
          { label: "אוק", temp: "+16°", pct: 100, tone: "peak" },
          { label: "נוב", temp: "+11°", pct: 92, tone: "peak" },
          { label: "דצמ", temp: "+8°", pct: 54, tone: "cold" },
        ],
        guides: [
          {
            slug: "sita-g",
            name: "סיטה ג.",
            specialty: "9 עונות · אנאפורנה",
            languages: "אנגלית · נפאלית · עברית בסיסית",
            quote:
              "עלייה בקצב רגוע במדרגות האבן מאפשרת לכל הקבוצה ליהנות מהאמפיתיאטרון ההררי.",
            portrait: "sita",
          },
          {
            slug: "bikash-r",
            name: "ביקאש ר.",
            specialty: "12 עונות · ת׳ורונג לה",
            languages: "אנגלית · נפאלית",
            quote:
              "כיבוד ימי המנוחה במנאנג הופך את מעבר ת׳ורונג לה לבוקר זריחה צלול.",
            portrait: "bikash",
          },
          {
            slug: "ang-d",
            name: "אנג ד.",
            specialty: "17 עונות · מעברים גבוהים",
            languages: "עברית שוטפת · אנגלית · נפאלית",
            quote:
              "תיאום ציפיות ברור על בתי התה שומר על קבוצה רגועה מהיום הראשון.",
            portrait: "ang",
          },
        ],
      },
      langtang: {
        coordsLabel: "28°12'N · 85°33'E",
        districtLabel: "מחוז ראסווה",
        parkTitle: "פארק לנגטנג",
        parkSub: "הפארק הקרוב לקטמנדו",
        hubTitle: "קיאנג׳ין גומפה",
        hubSub: "בסיס אלפיני · 3,870 מ׳",
        guideRuleTitle: "מדריך חובה",
        guideRuleSub: "נדרש LNP + e-TIMS",
        durationRange: "7–11 ימים",
        durationSub: "ג׳יפ יבשתי מקטמנדו",
        maxPointLabel: "4,984 מ׳",
        maxPointSub: "תצפית צ׳רקו רי",
        mapEyebrow: "טופוגרפיה אזורית · סכמטי",
        mapTitle: "לאורך עמק הקרחונים של לנגטנג",
        mapCaption: "קטמנדו ← סיאברובסי ← לאמה הוטל ← כפר לנגטנג ← קיאנג׳ין גומפה",
        mapStops: [
          { name: "קטמנדו", elevation: "1,400 m" },
          { name: "סיאברובסי", elevation: "1,550 m" },
          { name: "לאמה הוטל", elevation: "2,470 m" },
          { name: "קיאנג׳ין גומפה", elevation: "3,870 m", highlight: true },
          { name: "קיאנג׳ין רי / צ׳רקו רי", elevation: "4,773–4,984 m", highlight: true },
        ],
        permitsEyebrow: "אישורי השטח באזור",
        permitsTitle: "פארק לאומי לנגטנג + e-TIMS",
        permitsBanner:
          "באזור לנגטנג נדרש אישור כניסה לפארק הלאומי (בדיקה בדונצ׳ה/סיאברובסי) וכרטיס e-TIMS דרך סוכנות מורשית.",
        permits: [
          {
            title: "1. אישור כניסה לפארק הלאומי לנגטנג",
            detail:
              "נבדק בשערי הכניסה בדונצ׳ה ובסיאברובסי לפני העלייה לאורך נהר הלנגטנג.",
            feeNote: "כ-3,000 NPR + מע״מ [יש לאמת תעריף עדכני]",
          },
          {
            title: "2. כרטיס רישום מטיילים (e-TIMS)",
            detail: "רישום חובה המונפק דרך סוכנות טרקים מורשית בנפאל.",
            feeNote: "כ-2,000 NPR [יש לאמת תעריף עדכני]",
          },
        ],
        honestyEyebrow: "נוחות יבשתית ושבילים שקטים",
        honestyTitle: "ללא טיסות פנים. פסגות דרמטיות ב-8–10 ימים.",
        honestySteps: [
          {
            num: "01",
            title: "נסיעה ישירה מקטמנדו בג׳יפ",
            text: "נסיעה של כ-6–7 שעות צפונה מביאה אתכם לסיאברובסי ללא תלות בטיסות פנים.",
          },
          {
            num: "02",
            title: "פחות עומס ומורשת טמאנג",
            text: "שבילים רגועים משמעותית מאוורסט או אנאפורנה, עם גבינות יאק ותצפיות קרחונים מקיאנג׳ין.",
          },
          {
            num: "03",
            title: "לינה ב-3,870 מ׳, תצפית יומית ל-4,773 מ׳",
            text: "שינה בקיאנג׳ין גומפה ועלייה יומית לקיאנג׳ין רי מיישמות בצורה נקייה את עקרון העלייה הבטוחה.",
          },
        ],
        shabbatEyebrow: "שבת וכשרות בשביל · R-C1",
        shabbatTitle: "שבת שלווה בקיאנג׳ין גומפה (3,870 מ׳)",
        shabbatBody:
          "קיאנג׳ין גומפה שוכנת למרגלות לנגטנג לירונג וכוללת לרוב שני לילות — מה שהופך אותה לתחנת שבת טבעית ושקטה. דאל באט צמחוני טרי, תפוחי אדמה וביצים קשות זמינים בכל לודג׳; מוצרים סגורים עוברים בתיק הסבל.",
        shabbatNote: "במטבחי בתי התה אין השגחת כשרות או תעודה רבנית.",
        months: [
          { label: "ינו", temp: "+5°", pct: 45, tone: "cold" },
          { label: "פבר", temp: "+7°", pct: 55, tone: "fair" },
          { label: "מרץ", temp: "+11°", pct: 80, tone: "good" },
          { label: "אפר", temp: "+14°", pct: 95, tone: "peak" },
          { label: "מאי", temp: "+16°", pct: 74, tone: "good" },
          { label: "יונ", temp: "+17°", pct: 26, tone: "avoid" },
          { label: "יול", temp: "+17°", pct: 18, tone: "avoid" },
          { label: "אוג", temp: "+16°", pct: 20, tone: "avoid" },
          { label: "ספט", temp: "+15°", pct: 60, tone: "fair" },
          { label: "אוק", temp: "+14°", pct: 100, tone: "peak" },
          { label: "נוב", temp: "+9°", pct: 90, tone: "peak" },
          { label: "דצמ", temp: "+6°", pct: 52, tone: "cold" },
        ],
        guides: [
          {
            slug: "ram-t",
            name: "ראם ט.",
            specialty: "8 עונות · לנגטנג",
            languages: "אנגלית · נפאלית · טמאנג",
            quote:
              "לנגטנג נותן נופי קרחונים ואירוח מקומי חם בלי לחץ של טיסות פנים.",
            portrait: "ram",
          },
          {
            slug: "sita-g",
            name: "סיטה ג.",
            specialty: "9 עונות · שבילי עמקים",
            languages: "אנגלית · נפאלית · עברית בסיסית",
            quote:
              "שני לילות רגועים בקיאנג׳ין הופכים את הזריחה בקיאנג׳ין רי לחוויה קלילה.",
            portrait: "sita",
          },
          {
            slug: "dawa-l",
            name: "דאווה ל.",
            specialty: "10 עונות · מורשת",
            languages: "אנגלית · נפאלית",
            quote:
              "כל כפר לאורך עמק הלנגטנג מספר סיפור של חוסן וקהילה.",
            portrait: "dawa",
          },
        ],
      },
    },
  },
};

export function getDestinationsCopy(locale: Locale): DestinationsCopy {
  return locale === "he" ? he : en;
}
