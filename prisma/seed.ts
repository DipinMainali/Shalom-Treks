import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { parseServerEnv } from "../src/lib/env-schema";

const env = parseServerEnv();
const adapter = new PrismaBetterSqlite3({ url: env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.systemSetting.upsert({
    where: { key: "foundation.seeded" },
    update: {},
    create: { key: "foundation.seeded", value: "true" },
  });

  // Destinations
  const annapurna = await prisma.destination.upsert({
    where: { slug: "annapurna" },
    update: {},
    create: {
      slug: "annapurna",
      nameEn: "Annapurna Sanctuary & Circuit",
      nameHe: "אזור אנאפורנה והשמורה",
      descriptionEn:
        "Famous alpine valleys, rhododendron trails, and the legendary Thorong La pass beneath towering 8,000m peaks.",
      descriptionHe:
        "עמקים אלפיניים פראיים, יערות רודודנדרון ומעבר ת'ורונג לה האגדי מתחת לפסגות הענק של ההימלאיה.",
      heroImage: "/images/destinations/annapurna.jpg",
    },
  });

  const everest = await prisma.destination.upsert({
    where: { slug: "everest" },
    update: {},
    create: {
      slug: "everest",
      nameEn: "Everest & Khumbu Valley",
      nameHe: "אוורסט ועמק חומבו",
      descriptionEn:
        "The legendary home of Mt. Everest, ancient Sherpa villages, Tengboche Monastery, and high-altitude glacial panoramas.",
      descriptionHe:
        "ביתם של הר האוורסט, כפרי שרפה עתיקים, מנזר טנגבוצ'ה ונופי קרחונים עוצרי נשימה בגובה רב.",
      heroImage: "/images/destinations/everest.jpg",
    },
  });

  const langtang = await prisma.destination.upsert({
    where: { slug: "langtang" },
    update: {},
    create: {
      slug: "langtang",
      nameEn: "Langtang & Gosainkunda",
      nameHe: "עמק לאנגטנג ואגמי גוסאינקונדה",
      descriptionEn:
        "Serene glacial valleys, sacred high-altitude alpine lakes, and vibrant Tamang cultural villages near Kathmandu.",
      descriptionHe:
        "עמקים קרחוניים שלווים, אגמים אלפיניים קדושים ותרבות טמאנג מרתקת במרחק נסיעה קצר מקטמנדו.",
      heroImage: "/images/destinations/langtang.jpg",
    },
  });

  // Categories
  const classicCategory = await prisma.tripCategory.upsert({
    where: { slug: "classic-trekking" },
    update: {},
    create: {
      slug: "classic-trekking",
      nameEn: "Classic High Himalaya Treks",
      nameHe: "טרקים קלאסיים בהימלאיה הגבוהה",
      descriptionEn:
        "Signature lodge-to-lodge treks with comprehensive mountain guide support.",
      descriptionHe:
        "טרקים מובילים מבית הארחה לבית הארחה בליווי מדריכי הרים מוסמכים.",
    },
  });

  const shortCategory = await prisma.tripCategory.upsert({
    where: { slug: "short-scenic" },
    update: {},
    create: {
      slug: "short-scenic",
      nameEn: "Short & Scenic Escapes",
      nameHe: "טרקים קצרים ונופיים",
      descriptionEn:
        "Shorter itineraries offering spectacular Himalayan panoramas without extreme altitude.",
      descriptionHe:
        "מסלולים קצרים ונגישים עם תצפיות פנורמיות מרהיבות ללא גבהים קיצוניים.",
    },
  });

  // Trip 1: Annapurna Circuit
  const annapurnaCircuit = await prisma.trip.upsert({
    where: { slug: "annapurna-circuit" },
    update: {},
    create: {
      slug: "annapurna-circuit",
      titleEn: "Annapurna Circuit & Thorong La Pass",
      titleHe: "סובב אנאפורנה ומעבר ת'ורונג לה",
      summaryEn:
        "The quintessential Himalayan traverse spanning subtropical riverbanks to high Tibetan-influenced alpine plateaus.",
      summaryHe:
        "המסע הקלאסי המוביל מגאיות סובטרופיים ועד לרמות אלפיניות טיבטיות וחציית מעבר ההרים ת'ורונג לה בגובה 5,416 מטר.",
      descriptionEn:
        "The Annapurna Circuit is globally renowned as one of the finest treks in the world. Starting from lush greenery in Besisahar, the landscape transforms dramatically as you enter the rain shadow of the Himalayas in Manang, culminate at Thorong La Pass (5,416m), and descend into the sacred pilgrimage town of Muktinath.",
      descriptionHe:
        "סובב אנאפורנה הוא אחד ממסלולי הטרקים המובילים בעולם. היציאה מאזורים ירוקים וצמחיים מתחלפת בנופים מדבריים אלפיניים מרתקים באזור מנאנג, מגיעה לשיאה בחציית מעבר ת'ורונג לה (5,416 מטר) וירידה אל העיירה הקדושה מוקטינאת'.",
      durationDays: 14,
      difficulty: "CHALLENGING",
      maxAltitudeMeters: 5416,
      bestSeasons: "March - May, September - November",
      startingPoint: "Kathmandu / Besisahar",
      endingPoint: "Pokhara / Kathmandu",
      basePriceCents: 115000, // $1,150.00
      featured: true,
      destinationId: annapurna.id,
      categoryId: classicCategory.id,
      inclusionsEn:
        "Licensed mountain guide, ACAP and TIMS permits, teahouse accommodation throughout, all meals during trek, private land transport.",
      inclusionsHe:
        "מדריך הרים מוסמך, אישורי כניסה לשמורת אנאפורנה ו-TIMS, לינה בבתי הארחה, כל הארוחות במהלך הטרק, הסעות יבשתיות פרטיות.",
      exclusionsEn:
        "International flights, Nepal tourist visa, personal travel insurance, alcoholic beverages, personal trekking gear.",
      exclusionsHe:
        "טיסות בינלאומיות, אשרת כניסה לנפאל, ביטוח נסיעות אישי וחילוץ, משקאות חריפים, ציוד טרק אישי.",
    },
  });

  // Trip 2: Everest Base Camp
  const everestBaseCamp = await prisma.trip.upsert({
    where: { slug: "everest-base-camp" },
    update: {},
    create: {
      slug: "everest-base-camp",
      titleEn: "Everest Base Camp & Kala Patthar",
      titleHe: "אוורסט בייס קמפ ותצפית קאלה פטאר",
      summaryEn:
        "Stand face-to-face with the world's highest peak following the historic path through Namche Bazaar and the Khumbu Glacier.",
      summaryHe:
        "מסע מרגש אל מרגלות הפסגה הגבוהה בעולם, דרך בירת השרפה נמצ'ה בזאר, מנזר טנגבוצ'ה וקרחון חומבו.",
      descriptionEn:
        "Hike into the heart of the Khumbu region, fly into Lukla, wander through vibrant Sherpa trading centers, soak in monastery chants, and reach the historic Everest Base Camp (5,364m) before climbing Kala Patthar (5,545m) for the premier panoramic view of Mt. Everest.",
      descriptionHe:
        "טיסה אל לוקלה ויציאה למסע אל לב עמק חומבו. מפגש עם תרבות השרפה בנמצ'ה בזאר, ביקור במנזרים עוצרי נשימה, הגעה למחנה הבסיס של האוורסט וטיפוס לתצפית קאלה פטאר (5,545 מטר) מול נוף פסגת העולם.",
      durationDays: 12,
      difficulty: "CHALLENGING",
      maxAltitudeMeters: 5545,
      bestSeasons: "March - May, October - December",
      startingPoint: "Kathmandu / Lukla",
      endingPoint: "Lukla / Kathmandu",
      basePriceCents: 138000, // $1,380.00
      featured: true,
      destinationId: everest.id,
      categoryId: classicCategory.id,
      inclusionsEn:
        "Round-trip domestic flights (Kathmandu/Ramechhap - Lukla), Sagarmatha National Park entry, expert mountain guide, teahouse accommodation, 3 meals daily on trek.",
      inclusionsHe:
        "טיסות פנים הלוך ושוב ללוקלה, דמי כניסה לפארק הלאומי סגארמאתה, מדריך הרים מנוסה, לינה בבתי הארחה, 3 ארוחות ביום במסלול.",
      exclusionsEn:
        "International airfare, travel insurance with high altitude rescue cover, personal equipment, charging/Wi-Fi teahouse fees.",
      exclusionsHe:
        "טיסות בינלאומיות, ביטוח נסיעות אישי הכולל חילוץ בגובה רב, ציוד אישי, דמי טעינה ואינטרנט בבתי הארחה.",
    },
  });

  // Trip 3: Poon Hill Sunrise
  const poonHill = await prisma.trip.upsert({
    where: { slug: "poon-hill-sunrise" },
    update: {},
    create: {
      slug: "poon-hill-sunrise",
      titleEn: "Ghorepani Poon Hill Panorama",
      titleHe: "טרק פון היל וזריחה מעל האנאפורנה",
      summaryEn:
        "A brisk, photogenic Himalayan gateway trek offering sweeping dawn views of Dhaulagiri and the Annapurna massif.",
      summaryHe:
        "מסלול קצר וציורי המתאים למטיילים רבים, עם אחת מנקודות הזריחה היפות בעולם אל מול רכס הדאולגירי והאנאפורנה.",
      descriptionEn:
        "Poon Hill (3,210m) is one of Nepal's most celebrated dawn viewpoints. The trail winds through rhododendron and oak woodlands, ascending stone stairways to Ghorepani before crowning the horizon with sunrise over Dhaulagiri and Annapurna South.",
      descriptionHe:
        "פון היל (3,210 מטר) הוא מוקד הזריחה המפורסם ביותר בנפאל. הטרק עובר ביערות עבותים, שבילי מדרגות אבן מסורתיים וכפרים גורונגיים מסבירי פנים, ומספק תצפית מוזהבת של זריחה על הפסגות המושלגות.",
      durationDays: 5,
      difficulty: "MODERATE",
      maxAltitudeMeters: 3210,
      bestSeasons: "September - May",
      startingPoint: "Pokhara / Nayapul",
      endingPoint: "Pokhara",
      basePriceCents: 49000, // $490.00
      featured: true,
      destinationId: annapurna.id,
      categoryId: shortCategory.id,
      inclusionsEn:
        "Guide, ACAP permit, lodge accommodation, private transfers to/from Pokhara, all meals during trek.",
      inclusionsHe:
        "מדריך מוסמך, אישורי שמורה, לינה בבתי הארחה, הסעות פרטיות מפוקהרה וחזרה, כל הארוחות במסלול.",
      exclusionsEn: "Tips, drinks, hot water purchases, hotel stay in Pokhara.",
      exclusionsHe: "טיפים, שתייה, מים חמים בתשלום, שהות במלון בפוקהרה.",
    },
  });

  // Trip 4: Langtang Valley
  const langtangValley = await prisma.trip.upsert({
    where: { slug: "langtang-valley" },
    update: {},
    create: {
      slug: "langtang-valley",
      titleEn: "Langtang Valley & Kyanjin Ri",
      titleHe: "עמק לאנגטנג ותצפית קיאנג'ין רי",
      summaryEn:
        "Close to Kathmandu yet steeped in remote Himalayan beauty, yak pastures, and a climb up Kyanjin Ri (4,773m).",
      summaryHe:
        "עמק ציורי קרוב לקטמנדו המשלב מרעה יאקים, גבינות שוויצריות מסורתיות וטיפוס לתצפית קיאנג'ין רי (4,773 מטר).",
      descriptionEn:
        "The Valley of Glaciers takes you into Tamang culture, Langtang Lirung vistas, and pristine alpine forests. Savor local yak cheese in Kyanjin Gompa and summit Kyanjin Ri for panoramic icefall views.",
      descriptionHe:
        "עמק הקרחונים מפגיש אתכם עם נופי לאנגטנג לירונג, כפרי טמאנג מסבירי פנים וטבע פראי. בקיאנג'ין גומפה תוכלו לטעום גבינת יאק מקומית ולעלות לתצפית קיאנג'ין רי מול קרחונים נופלים.",
      durationDays: 8,
      difficulty: "MODERATE",
      maxAltitudeMeters: 4773,
      bestSeasons: "March - May, September - November",
      startingPoint: "Kathmandu / Syabrubesi",
      endingPoint: "Syabrubesi / Kathmandu",
      basePriceCents: 78000, // $780.00
      featured: false,
      destinationId: langtang.id,
      categoryId: classicCategory.id,
      inclusionsEn:
        "Langtang National Park permit, TIMS card, guide, teahouse lodging, private transport to trailhead.",
      inclusionsHe:
        "אישורי כניסה לפארק לאנגטנג ו-TIMS, מדריך, לינה בבתי הארחה, הסעה פרטית לתחילת המסלול.",
      exclusionsEn: "Personal insurance, gear rentals, snacks, tips.",
      exclusionsHe: "ביטוח אישי, השכרת ציוד, נשנושים וטיפים.",
    },
  });

  // Seed sample itinerary days for Annapurna Circuit
  const circuitDays = [
    {
      dayNumber: 1,
      titleEn: "Drive from Kathmandu to Besisahar & Dharapani",
      titleHe: "נסיעה מקטמנדו לבסיסהאר ודהרפני",
      descriptionEn:
        "Scenic overland drive along the Trishuli and Marshyangdi rivers into the gateway of the circuit.",
      descriptionHe:
        "נסיעה ציורית לאורך נהרות טרישולי ומרשיאנגדי אל שער הכניסה לסובב.",
      altitudeMeters: 1860,
      accommodation: "Teahouse",
      meals: "Lunch, Dinner",
    },
    {
      dayNumber: 2,
      titleEn: "Trek Dharapani to Chame",
      titleHe: "טרק מדהרפני לצ'אמה",
      descriptionEn:
        "Climbing through pine and fir forests with initial dramatic views of Annapurna II.",
      descriptionHe:
        "עלייה דרך יערות אורנים וארזים עם תצפיות ראשונות על פסגת אנאפורנה II.",
      altitudeMeters: 2670,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 3,
      titleEn: "Trek Chame to Pisang",
      titleHe: "טרק מצ'אמה לפיסאנג",
      descriptionEn:
        "Passing the soaring curved face of Paungda Danda rock into the arid upper valley.",
      descriptionHe:
        "מעבר דרך מצוק הסלע המפורסם פאונגדה דנדה וכניסה לאזור הררי פתוח.",
      altitudeMeters: 3200,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 4,
      titleEn: "Trek Upper Pisang to Manang",
      titleHe: "טרק מפיסאנג עליון למנאנג",
      descriptionEn:
        "High scenic trail via Ghyaru offering stupendous views of Annapurna III, IV, and Gangapurna.",
      descriptionHe:
        "מסלול עליון מרשים דרך גיארו עם תצפיות עוצרות נשימה על אנאפורנה III וגנגפורנה.",
      altitudeMeters: 3540,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 5,
      titleEn: "Acclimatization Day in Manang",
      titleHe: "יום התאקלמות לגובה במנאנג",
      descriptionEn:
        "Hike to Praken Gompa or Gangapurna Glacier lake to aid high altitude adaptation.",
      descriptionHe:
        "טיול התאקלמות קצר למנזר פראקן או לאגם הקרחוני גנגפורנה לשמירה על בריאות הגובה.",
      altitudeMeters: 3540,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 6,
      titleEn: "Trek Manang to Yak Kharka",
      titleHe: "טרק ממנאנג ליאק חארקה",
      descriptionEn:
        "Gradual ascent out of the tree line into alpine pastures where blue sheep graze.",
      descriptionHe:
        "עלייה מתונה מעל קו העצים אל שדות מרעה פתוחים שבהם רועים כבשי בר כחולים.",
      altitudeMeters: 4050,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 7,
      titleEn: "Trek Yak Kharka to Thorong Phedi / High Camp",
      titleHe: "טרק מיאק חארקה לת'ורונג פדי / היי קמפ",
      descriptionEn:
        "Final preparations at the base of the pass with early evening rest before pass day.",
      descriptionHe:
        "הכנות אחרונות לרגלי המעבר ומנוחה מוקדמת לקראת יום חציית הפאס.",
      altitudeMeters: 4850,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 8,
      titleEn: "Cross Thorong La Pass (5,416m) to Muktinath",
      titleHe: "חציית מעבר ת'ורונג לה (5,416 מטר) וירידה למוקטינאת'",
      descriptionEn:
        "Pre-dawn departure to cross the high pass, celebrating at the prayer flags and descending to Muktinath.",
      descriptionHe:
        "יציאה מוקדמת לפני עלות השחר, חציית הפאס בין דגלי תפילה צבעוניים וירידה אל העיירה מוקטינאת'.",
      altitudeMeters: 5416,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
  ];

  for (const day of circuitDays) {
    await prisma.itineraryDay.upsert({
      where: {
        tripId_dayNumber: {
          tripId: annapurnaCircuit.id,
          dayNumber: day.dayNumber,
        },
      },
      update: {},
      create: {
        tripId: annapurnaCircuit.id,
        ...day,
      },
    });
  }

  // Seed sample itinerary days for Everest Base Camp
  const ebcDays = [
    {
      dayNumber: 1,
      titleEn: "Flight from Kathmandu to Lukla & Trek to Phakding",
      titleHe: "טיסה מקטמנדו ללוקלה וטרק לפאקדינג",
      descriptionEn:
        "Thrilling flight to Lukla (2,840m) followed by gentle walk along Dudh Koshi river.",
      descriptionHe:
        "טיסה חווייתית ללוקלה (2,840 מטר) והליכה נעימה לאורך נהר הדוד קושי.",
      altitudeMeters: 2610,
      accommodation: "Teahouse",
      meals: "Lunch, Dinner",
    },
    {
      dayNumber: 2,
      titleEn: "Trek Phakding to Namche Bazaar",
      titleHe: "טרק מפאקדינג לנמצ'ה בזאר",
      descriptionEn:
        "Crossing suspension bridges and ascending the Hillary bridge up to the Sherpa capital.",
      descriptionHe:
        "חציית גשרים תלויים ועלייה מרהיבה על גשר הילרי אל בירת השרפה נמצ'ה בזאר.",
      altitudeMeters: 3440,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 3,
      titleEn: "Acclimatization Day at Namche Bazaar",
      titleHe: "יום התאקלמות בנמצ'ה בזאר ותצפית אוורסט",
      descriptionEn:
        "Hike up to the Everest View Hotel for first glimpse of Everest, Lhotse, and Ama Dablam.",
      descriptionHe:
        "עלייה למלון אוורסט ויו לתצפית ראשונה ומרהיבה על פסגות האוורסט, להוטסה ואמא דבלאם.",
      altitudeMeters: 3880,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 4,
      titleEn: "Trek Namche to Tengboche Monastery",
      titleHe: "טרק מנמצ'ה למנזר טנגבוצ'ה",
      descriptionEn:
        "Trail descending to Phunki Tenga and climbing to the spiritual center of the Khumbu region.",
      descriptionHe:
        "הליכה ביערות רודודנדרון ועלייה אל המנזר הבודהיסטי הנודע טנגבוצ'ה מול רקע אמא דבלאם.",
      altitudeMeters: 3860,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 5,
      titleEn: "Trek Tengboche to Dingboche",
      titleHe: "טרק מטנגבוצ'ה לדינגבוצ'ה",
      descriptionEn:
        "Leaving rhododendrons behind to enter open alpine terrain with stone-walled fields.",
      descriptionHe:
        "יציאה ממרחב היערות אל שדות מרעה פתוחים ומבני אבן עתיקים בדינגבוצ'ה.",
      altitudeMeters: 4410,
      accommodation: "Teahouse",
      meals: "Breakfast, Lunch, Dinner",
    },
    {
      dayNumber: 6,
      titleEn: "Reach Everest Base Camp (5,364m)",
      titleHe: "הגעה למחנה הבסיס של האוורסט (5,364 מטר)",
      descriptionEn:
        "Trek along Khumbu Glacier to Gorakshep and continue onto the iconic base camp moraine.",
      descriptionHe:
        "הליכה לאורך קרחון חומבו לגורקשפ והמשך אל אבני המחנה המפורסמות של האוורסט.",
      altitudeMeters: 5364,
      accommodation: "Teahouse (Gorakshep)",
      meals: "Breakfast, Lunch, Dinner",
    },
  ];

  for (const day of ebcDays) {
    await prisma.itineraryDay.upsert({
      where: {
        tripId_dayNumber: {
          tripId: everestBaseCamp.id,
          dayNumber: day.dayNumber,
        },
      },
      update: {},
      create: {
        tripId: everestBaseCamp.id,
        ...day,
      },
    });
  }

  // Add-ons for customization & pricing
  const addons = [
    {
      slug: "private-porter",
      nameEn: "Dedicated Personal Porter (18kg max)",
      nameHe: "סבל אישי ייעודי (עד 18 ק״ג)",
      descriptionEn:
        "Professional local porter to carry your main backpack between teahouses.",
      descriptionHe:
        "סבל מקומי מוסמך ואדיב שיישא את תיק הגב העיקרי שלכם בין נקודות הלינה.",
      priceCents: 2500, // $25 / day
      pricingType: "PER_DAY",
      category: "SERVICE",
    },
    {
      slug: "private-jeep-upgrade",
      nameEn: "Private 4WD Land Cruiser Upgrade",
      nameHe: "שדרוג לג'יפ 4x4 פרטי ומרווח",
      descriptionEn:
        "Skip local shared microbuses with dedicated door-to-trailhead private transport.",
      descriptionHe:
        "נסיעה פרטית, נוחה ומהירה ישירות לתחילת המסלול ללא צורך בתחבורה ציבורית.",
      priceCents: 18000, // $180 / group
      pricingType: "PER_GROUP",
      category: "TRANSPORT",
    },
    {
      slug: "single-room-supplement",
      nameEn: "Single Room Private Lodging Supplement",
      nameHe: "תוספת חדר יחיד פרטי בבתי הארחה",
      descriptionEn:
        "Guarantee your own private room wherever teahouse facilities permit.",
      descriptionHe:
        "הבטחת חדר פרטי ונפרד לאורך המסלול בכל המקומות שבהם התנאים מאפשרים.",
      priceCents: 3500, // $35 / day
      pricingType: "PER_DAY",
      category: "LODGING",
    },
    {
      slug: "helicopter-ebc-return",
      nameEn: "Helicopter Flight Return from Gorakshep to Lukla",
      nameHe: "טיסת מסוק חזרה מגורקשפ ללוקלה",
      descriptionEn:
        "Fly back directly after reaching Everest Base Camp, saving 3 days of descent trek.",
      descriptionHe:
        "טיסה פנורמית מרהיבה במסוק ממרומי האוורסט ישירות ללוקלה וחיסכון של 3 ימי ירידה.",
      priceCents: 85000, // $850 / person
      pricingType: "PER_PERSON",
      category: "TRANSPORT",
    },
    {
      slug: "alpine-down-gear-kit",
      nameEn: "Heavy-Duty Alpine Down Jacket & Sleeping Bag Kit",
      nameHe: "ערכת השכרת מעיל פוך אלפיני ושק שינה חם",
      descriptionEn:
        "Clean, freshly sanitized -20°C sleeping bag and 800-fill down jacket for the trek.",
      descriptionHe:
        "שק שינה איכותי ונקי המותאם ל-20- מעלות ומעיל פוך מקצועי לנפאל.",
      priceCents: 4000, // $40 / person
      pricingType: "PER_PERSON",
      category: "GEAR",
    },
    {
      slug: "teahouse-comfort-pass",
      nameEn: "Teahouse Comfort Pass (Hot Showers & Wi-Fi)",
      nameHe: "כרטיס נוחות: מקלחות חמות ואינטרנט חופשי",
      descriptionEn:
        "All hot gas showers, solar showers, and teahouse Wi-Fi tokens included with no extra hassle.",
      descriptionHe:
        "כל המקלחות החמות וקופוני הגלישה בבתי הארחה מכוסים מראש לכל אורך הטרק.",
      priceCents: 7000, // $70 / person
      pricingType: "PER_PERSON",
      category: "SERVICE",
    },
  ];

  for (const addon of addons) {
    await prisma.tripAddon.upsert({
      where: { slug: addon.slug },
      update: {},
      create: addon,
    });
  }

  // Seed sample synthetic Customer, Enquiry, and Quote
  const customerAvi = await prisma.customer.upsert({
    where: { id: "cust-avi-001" },
    update: {},
    create: {
      id: "cust-avi-001",
      name: "Avi Cohen",
      email: "avi.cohen@example.com",
      phone: "+972 50 123 4567",
      country: "Israel",
    },
  });

  await prisma.customer.upsert({
    where: { id: "cust-noa-002" },
    update: {},
    create: {
      id: "cust-noa-002",
      name: "Noa Levi",
      email: "noa.levi@example.com",
      phone: "+972 54 987 6543",
      country: "Israel",
    },
  });

  const sampleEnquiry = await prisma.enquiry.upsert({
    where: { reference: "ENQ-ANN-001" },
    update: {},
    create: {
      reference: "ENQ-ANN-001",
      customerId: customerAvi.id,
      tripId: annapurnaCircuit.id,
      tripTitle: "Annapurna Circuit & Thorong La Pass",
      travelersCount: 3,
      flexibleDates: true,
      customDurationDays: 14,
      selectedAddonSlugs: JSON.stringify([
        "private-porter",
        "private-jeep-upgrade",
      ]),
      message:
        "We are 3 friends looking for Hebrew briefing in Kathmandu and a dedicated porter.",
      status: "QUOTED",
      source: "TRIP_BUILDER",
    },
  });

  const validUntil = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

  const quote1 = await prisma.quote.upsert({
    where: { reference: "ST-ANN-789" },
    update: {},
    create: {
      reference: "ST-ANN-789",
      version: 1,
      customerId: customerAvi.id,
      enquiryId: sampleEnquiry.id,
      tripId: annapurnaCircuit.id,
      tripTitle: "Annapurna Circuit & Thorong La Pass",
      currency: "USD",
      travelersCount: 3,
      durationDays: 14,
      baseSubtotalCents: 345000, // $1,150 * 3 = $3,450
      addonsSubtotalCents: 123000, // Porter ($25*14*3=$1050) + Jeep ($180) = $1,230
      grossSubtotalCents: 468000,
      discountPercent: 5,
      discountAmountCents: 17250, // 5% of base
      customAdjustmentCents: 0,
      netTotalCents: 450750, // $4,507.50
      perPersonCents: 150250,
      status: "ISSUED",
      terms:
        "Guaranteed locked pricing valid for 14 days. 20% deposit confirms mountain permit issuance.",
      notes: "Includes Hebrew arrival briefing at Kathmandu office.",
      validUntil,
    },
  });

  // Seed Quote 1 line items
  const quote1Items = [
    {
      label: "Annapurna Circuit & Thorong La Pass (14 days)",
      type: "BASE_TRIP",
      quantity: 3,
      unitPriceCents: 115000,
      totalPriceCents: 345000,
    },
    {
      label: "Dedicated Personal Porter (14 days)",
      type: "ADDON",
      quantity: 42,
      unitPriceCents: 2500,
      totalPriceCents: 105000,
    },
    {
      label: "Private 4WD Land Cruiser Upgrade",
      type: "ADDON",
      quantity: 1,
      unitPriceCents: 18000,
      totalPriceCents: 18000,
    },
  ];

  const existingLineItemsCount = await prisma.quoteLineItem.count({
    where: { quoteId: quote1.id },
  });
  if (existingLineItemsCount === 0) {
    for (const item of quote1Items) {
      await prisma.quoteLineItem.create({
        data: {
          quoteId: quote1.id,
          ...item,
        },
      });
    }
  }

  // Seed Sample Confirmed Booking
  const sampleBooking = await prisma.booking.upsert({
    where: { reference: "BK-ANN-2026-001" },
    update: {},
    create: {
      reference: "BK-ANN-2026-001",
      customerId: customerAvi.id,
      tripId: annapurnaCircuit.id,
      tripTitle: "Annapurna Circuit & Thorong La Pass",
      currency: "USD",
      travelersCount: 3,
      departureDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // In 30 days
      totalAmountCents: 450750, // $4,507.50
      depositAmountCents: 90150, // 20% = $901.50
      paidAmountCents: 90150,
      balanceDueCents: 360600, // $3,606.00
      status: "CONFIRMED",
      paymentOption: "DEPOSIT_ONLY",
      specialRequests:
        "Kosher-style vegetarian food during high camp teahouses.",
      emergencyContact: JSON.stringify({
        name: "Sarah Cohen",
        relationship: "Spouse",
        phone: "+972 50 999 8877",
      }),
      passportDetails: JSON.stringify({
        passportNumber: "IL-98765432",
        expiryDate: "2031-05-15",
        nationality: "Israel",
      }),
      confirmedAt: new Date(),
    },
  });

  await prisma.paymentRecord.upsert({
    where: { reference: "PAY-ANN-001" },
    update: {},
    create: {
      reference: "PAY-ANN-001",
      bookingId: sampleBooking.id,
      amountCents: 90150,
      currency: "USD",
      status: "COMPLETED",
      provider: "SANDBOX",
      providerTransactionId: "txn_sandbox_dep_90150",
      idempotencyKey: "idem_bk_ann_2026_001_deposit",
      paymentMethod: "CREDIT_CARD",
      notes: "20% initial mountain permit deposit verified in sandbox mode.",
      completedAt: new Date(),
    },
  });

  // Seed Synthetic Analytics Events
  const eventsToSeed = [
    {
      eventName: "TRIP_VIEW",
      tripSlug: "annapurna-circuit",
      locale: "en",
      sessionId: "sess-01",
    },
    {
      eventName: "TRIP_VIEW",
      tripSlug: "annapurna-circuit",
      locale: "he",
      sessionId: "sess-02",
    },
    {
      eventName: "TRIP_VIEW",
      tripSlug: "everest-base-camp",
      locale: "he",
      sessionId: "sess-03",
    },
    {
      eventName: "TRIP_VIEW",
      tripSlug: "langtang-valley",
      locale: "en",
      sessionId: "sess-04",
    },
    {
      eventName: "TRIP_VIEW",
      tripSlug: "poon-hill-sunrise",
      locale: "he",
      sessionId: "sess-05",
    },
    {
      eventName: "BUILDER_STEP",
      tripSlug: "annapurna-circuit",
      locale: "he",
      sessionId: "sess-02",
    },
    {
      eventName: "BUILDER_STEP",
      tripSlug: "everest-base-camp",
      locale: "en",
      sessionId: "sess-06",
    },
    {
      eventName: "ENQUIRY_SUBMITTED",
      tripSlug: "annapurna-circuit",
      locale: "en",
      sessionId: "sess-01",
    },
    {
      eventName: "QUOTE_REQUESTED",
      tripSlug: "annapurna-circuit",
      locale: "he",
      valueCents: 450750,
      sessionId: "sess-02",
    },
    {
      eventName: "QUOTE_ACCEPTED",
      tripSlug: "annapurna-circuit",
      locale: "he",
      valueCents: 450750,
      sessionId: "sess-02",
    },
    {
      eventName: "BOOKING_CONFIRMED",
      tripSlug: "annapurna-circuit",
      locale: "he",
      valueCents: 90150,
      sessionId: "sess-02",
    },
  ];

  const existingEventsCount = await prisma.analyticsEvent.count();
  if (existingEventsCount === 0) {
    for (const evt of eventsToSeed) {
      await prisma.analyticsEvent.create({ data: evt });
    }
  }

  // Seed Upcoming Group Departures (idempotent by explicit IDs)
  const departuresToSeed = [
    {
      id: "dep-annapurna-2027-03",
      tripId: annapurnaCircuit.id,
      startDate: new Date("2027-03-18T00:00:00.000Z"),
      endDate: new Date("2027-03-31T00:00:00.000Z"),
      maxCapacity: 12,
      bookedSeats: 4,
      priceOverrideCents: null,
      status: "OPEN",
      notes: "Spring Rhododendron Group — Hebrew & English briefing in Kathmandu",
    },
    {
      id: "dep-ebc-2027-04",
      tripId: everestBaseCamp.id,
      startDate: new Date("2027-04-06T00:00:00.000Z"),
      endDate: new Date("2027-04-17T00:00:00.000Z"),
      maxCapacity: 10,
      bookedSeats: 7,
      priceOverrideCents: null,
      status: "LIMITED",
      notes: "Clear Spring Window — Lukla flights pre-reserved",
    },
    {
      id: "dep-poonhill-2027-04",
      tripId: poonHill.id,
      startDate: new Date("2027-04-22T00:00:00.000Z"),
      endDate: new Date("2027-04-26T00:00:00.000Z"),
      maxCapacity: 14,
      bookedSeats: 3,
      priceOverrideCents: 46000,
      status: "OPEN",
      notes: "Passover Spring Escape — Early bird group rate",
    },
    {
      id: "dep-langtang-2027-10",
      tripId: langtangValley.id,
      startDate: new Date("2027-10-12T00:00:00.000Z"),
      endDate: new Date("2027-10-19T00:00:00.000Z"),
      maxCapacity: 12,
      bookedSeats: 2,
      priceOverrideCents: null,
      status: "OPEN",
      notes: "Peak Autumn Skies — Small group departure",
    },
  ];

  for (const dep of departuresToSeed) {
    await prisma.departure.upsert({
      where: { id: dep.id },
      update: {},
      create: dep,
    });
  }

  // Seed Default Configurable Pricing Rules
  const pricingRulesToSeed = [
    {
      id: "rule-group-2-3",
      name: "Small Group Discount (2-3 Travelers)",
      description: "5% base discount for parties of 2 to 3 trekkers",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 5,
      minTravelers: 2,
      maxTravelers: 3,
      priority: 10,
      stackable: false,
      isActive: true,
    },
    {
      id: "rule-group-4-7",
      name: "Medium Group Discount (4-7 Travelers)",
      description: "10% base discount for parties of 4 to 7 trekkers",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 10,
      minTravelers: 4,
      maxTravelers: 7,
      priority: 10,
      stackable: false,
      isActive: true,
    },
    {
      id: "rule-group-8-plus",
      name: "Large Group Discount (8+ Travelers)",
      description: "15% base discount for parties of 8 or more trekkers",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 15,
      minTravelers: 8,
      maxTravelers: 50,
      priority: 10,
      stackable: false,
      isActive: true,
    },
    {
      id: "rule-peak-autumn-2027",
      name: "Peak Autumn Season Surcharge (Oct-Nov 2027)",
      description: "10% peak trekking season surcharge on base route",
      ruleType: "SEASONAL_SURCHARGE",
      calcMethod: "PERCENTAGE",
      value: 10,
      startDate: new Date("2027-10-01T00:00:00.000Z"),
      endDate: new Date("2027-11-30T23:59:59.000Z"),
      priority: 20,
      stackable: true,
      isActive: true,
    },
    {
      id: "rule-local-resident",
      name: "Local Traveler Discount",
      description: "15% discount for eligible Nepal residents",
      ruleType: "LOCAL_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 15,
      priority: 30,
      stackable: false,
      isActive: true,
    },
    {
      id: "rule-promo-shalom5",
      name: "SHALOM5 Welcome Code",
      description: "5% promotional discount with code SHALOM5",
      ruleType: "PROMO_CODE",
      calcMethod: "PERCENTAGE",
      value: 5,
      code: "SHALOM5",
      priority: 40,
      stackable: false,
      isActive: true,
    },
  ];

  for (const rule of pricingRulesToSeed) {
    await prisma.pricingRule.upsert({
      where: { id: rule.id },
      update: {},
      create: rule,
    });
  }

  // Seed Default Bilingual SEO Metadata Records
  const seoSeedRecords = [
    {
      routeKey: "home",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "Shalom Treks | Nepal Trekking & Custom Himalayan Journeys",
      metaTitleHe: "שלום טרקס | טרקים בנפאל ומסעות הימלאיה בהתאמה אישית",
      metaDescriptionEn:
        "Plan classic or custom Nepal treks in English and Hebrew with transparent USD pricing, vetted mountain guides, and Kathmandu-based logistics.",
      metaDescriptionHe:
        "תכננו טרק קלאסי או מותאם אישית בנפאל בעברית ובאנגלית עם תמחור שקוף בדולר, מדריכי הרים מוסמכים ותמיכה מלאה מקטמנדו.",
      ogImageUrl: "/himalayan-trekking-panorama.png",
      keywords: "nepal trekking, himalaya tours, everest base camp, annapurna circuit, shalom treks",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Shalom Treks",
          url: "https://shalomtreks.com",
          areaServed: "Nepal",
          availableLanguage: ["English", "Hebrew"],
        },
        null,
        2,
      ),
    },
    {
      routeKey: "trips",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "All Nepal Treks & Himalayan Routes | Shalom Treks",
      metaTitleHe: "כל הטרקים ומסלולי ההימלאיה בנפאל | שלום טרקס",
      metaDescriptionEn:
        "Browse, filter, and compare curated lodge-to-lodge Himalayan treks across Annapurna, Everest Khumbu, and Langtang with clear altitude and duration info.",
      metaDescriptionHe:
        "חפשו, סננו והשוו מסלולי טרק מובילים באנאפורנה, אוורסט ולאנגטנג עם פירוט מלא של גובה, משך ודרגת קושי.",
      ogImageUrl: "/images/3d/himalayan-peak-diorama.png",
      keywords: "nepal treks list, compare treks, annapurna, everest, langtang",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: null,
    },
    {
      routeKey: "destinations",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "Himalayan Trekking Regions & Destinations | Shalom Treks",
      metaTitleHe: "אזורי הטרקים והיעדים בהימלאיה | שלום טרקס",
      metaDescriptionEn:
        "Discover Nepal's premier mountain corridors: Annapurna Sanctuary, Everest Khumbu Valley, and Langtang glacial valleys with permit and season guides.",
      metaDescriptionHe:
        "הכירו את אזורי הטיול המרכזיים בנפאל: שמורת אנאפורנה, עמק חומבו אוורסט ועמק הקרחונים לאנגטנג כולל עונות ואישורים.",
      ogImageUrl: "/himalayan-trekking-panorama.png",
      keywords: "annapurna region, everest khumbu, langtang valley, nepal destinations",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: null,
    },
    {
      routeKey: "guides",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "Nepal Travel Guides, Permits & Altitude Safety | Shalom Treks",
      metaTitleHe: "מדריכי נפאל, אישורים ובטיחות בגובה | שלום טרקס",
      metaDescriptionEn:
        "Essential Nepal trekking preparation covering TIMS and conservation permits, acclimatization pacing, packing lists, and kosher logistics.",
      metaDescriptionHe:
        "כל מה שצריך לדעת לפני טרק בנפאל: אישורי TIMS ושמורות, התאקלמות לגובה, רשימת ציוד וכשרות במסלולים.",
      ogImageUrl: "/images/3d/trek-pack-gear.png",
      keywords: "nepal permits, altitude safety, tims card, trekking packing list",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: null,
    },
    {
      routeKey: "trip-builder",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "Custom Trip Builder & Live Pricing | Shalom Treks",
      metaTitleHe: "בונה טיול מותאם אישית ותמחור חי | שלום טרקס",
      metaDescriptionEn:
        "Build your custom Nepal trekking itinerary, pick departures, select group size and comfort add-ons, and receive authoritative itemized USD pricing.",
      metaDescriptionHe:
        "הרכיבו מסלול טרק מותאם אישית בנפאל, בחרו תאריך יציאה, גודל קבוצה ותוספות נוחות וקבלו הצעת מחיר מפורטת ושקופה.",
      ogImageUrl: "/images/3d/expedition-compass.png",
      keywords: "custom trek builder, nepal trip planner, trekking quote",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: null,
    },
    {
      routeKey: "portal",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "Track Your Quote or Booking Status | Shalom Treks Portal",
      metaTitleHe: "מעקב אחר הצעת מחיר והזמנה | פורטל שלום טרקס",
      metaDescriptionEn:
        "Securely look up your Shalom Treks quotation or booking timeline using your reference code and email address from anywhere in the world.",
      metaDescriptionHe:
        "בדקו בצורה מאובטחת את סטטוס הצעת המחיר או ההזמנה שלכם באמצעות מספר אסמכתא וכתובת אימייל.",
      ogImageUrl: "/images/3d/alpine-portal-pass.png",
      keywords: "booking lookup, quote status, shalom treks portal",
      robotsIndex: false,
      robotsFollow: true,
      structuredDataJson: null,
    },
    {
      routeKey: "trip:everest-base-camp",
      entityType: "TRIP",
      entitySlug: "everest-base-camp",
      metaTitleEn: "Everest Base Camp & Kala Patthar (12 Days) | Shalom Treks",
      metaTitleHe: "אוורסט בייס קמפ וקאלה פטאר (12 ימים) | שלום טרקס",
      metaDescriptionEn:
        "Trek through Namche Bazaar and Tengboche Monastery to Everest Base Camp (5,364m) and Kala Patthar (5,545m) with licensed Khumbu guides.",
      metaDescriptionHe:
        "טרק קלאסי דרך נמצ'ה בזאר ומנזר טנגבוצ'ה למחנה הבסיס של האוורסט (5,364 מ') ותצפית קאלה פטאר (5,545 מ').",
      ogImageUrl: "/images/3d/himalayan-peak-diorama.png",
      keywords: "everest base camp trek, kala patthar, khumbu valley trek",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: "Everest Base Camp & Kala Patthar",
          touristType: "Trekking",
          provider: { "@type": "TravelAgency", name: "Shalom Treks" },
        },
        null,
        2,
      ),
    },
    {
      routeKey: "trip:annapurna-circuit",
      entityType: "TRIP",
      entitySlug: "annapurna-circuit",
      metaTitleEn: "Annapurna Circuit & Thorong La Pass (14 Days) | Shalom Treks",
      metaTitleHe: "סובב אנאפורנה ומעבר ת'ורונג לה (14 ימים) | שלום טרקס",
      metaDescriptionEn:
        "Experience Nepal's iconic 14-day lodge-to-lodge traverse across Manang and Thorong La Pass (5,416m) down to sacred Muktinath.",
      metaDescriptionHe:
        "מסע 14 ימים מרהיב דרך עמק מנאנג וחציית מעבר ת'ורונג לה בגובה 5,416 מטר עד לעיירה הקדושה מוקטינאת'.",
      ogImageUrl: "/himalayan-trekking-panorama.png",
      keywords: "annapurna circuit, thorong la pass, nepal 14 day trek",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: null,
    },
  ];

  for (const seo of seoSeedRecords) {
    await prisma.seoMetadata.upsert({
      where: { routeKey: seo.routeKey },
      update: {},
      create: seo,
    });
  }
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
