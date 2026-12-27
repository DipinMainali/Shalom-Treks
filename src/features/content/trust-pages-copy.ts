import type { Locale } from "@/lib/i18n/config";

export interface TrustPagesCopy {
  badges: {
    proposed: string;
    openDecision: string;
    illustrative: string;
    sample: string;
    placeholder: string;
    toSupply: string;
    partnerToSupply: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    titleEm: string;
    subtitle: string;
    ctaCheck: string;
    ctaOffice: string;
    glanceEyebrow: string;
    glanceBadge: string;
    glanceRows: Array<{
      title: string;
      subtitle: string;
      placeholder: string;
    }>;
    glanceFoot: string;
    jumpLinks: Array<{ id: string; num: string; label: string }>;
    verifyShortcutLabel: string;
    licences: {
      eyebrow: string;
      title: string;
      subtitle: string;
      statusTitle: string;
      statusDesc: string;
      cards: Array<{
        tag: string;
        title: string;
        issuerLabel: string;
        issuer: string;
        noLabel: string;
        noVal: string;
        dateLabel: string;
        dateVal: string;
        footNote: string;
        scanNote: string;
      }>;
      assocEyebrow: string;
      assocTitle: string;
      assocFlag: string;
      assocItems: Array<{
        name: string;
        sub: string;
        val: string;
      }>;
      assocExtraTitle: string;
      assocExtraDesc: string;
    };
    office: {
      eyebrow: string;
      title: string;
      subtitle: string;
      photoMainBadge: string;
      photoMainCaption: string;
      photoMainAlt: string;
      photoSub1Title: string;
      photoSub1Desc: string;
      photoSub1Alt: string;
      photoSub2Title: string;
      photoSub2Desc: string;
      photoSub2Alt: string;
      mapTitle: string;
      mapStreet: string;
      mapLandmark: string;
      mapAriaLabel: string;
      navAriaLabel: string;
      logoSlotLabel: string;
      finalCtaAlt: string;
      deskTitle: string;
      deskStatus: string;
      deskAddressPrefix: string;
      deskAddressPlaceholder: string;
      deskAddressSuffix: string;
      hours: Array<{ day: string; time: string; highlight?: boolean }>;
      btnVisit: string;
      btnImpact: string;
    };
    people: {
      eyebrow: string;
      title: string;
      subtitle: string;
      meetAllCta: string;
      members: Array<{
        badge: string;
        name: string;
        role: string;
        bio: string;
        langs: string;
        portraitKey: "bikash" | "yael" | "dawa" | "pemba";
      }>;
      disclaimer: string;
    };
    deposit: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ step: string; title: string; text: string }>;
      openDecisionTitle: string;
      openDecisionText: string;
      openDecisionOwner: string;
      openDecisionBlocks: string;
      cancelTitle: string;
      cancelRows: Array<{ label: string; value: string }>;
    };
    insurance: {
      eyebrow: string;
      title: string;
      subtitle: string;
      disclaimerPrefix: string;
      disclaimerPlaceholder: string;
      ctaSafety: string;
      cardTitle: string;
      cardBadge: string;
      rows: Array<{ title: string; desc: string; badge: string; required: boolean }>;
    };
    complaints: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ num: string; title: string; desc: string; badge: string }>;
      slaFlag: string;
      statsNote: string;
    };
    timeline: {
      eyebrow: string;
      title: string;
      note: string;
      items: Array<{ date: string; title: string; desc: string; state: "done" | "now" | "next" }>;
    };
    verify: {
      eyebrow: string;
      title: string;
      subtitle: string;
      progressLabel: string;
      progressCountLabel: string;
      progressHint: string;
      checks: Array<{ title: string; desc: string; domainLabel: string }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      btnWhatsApp: string;
      btnImpact: string;
    };
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    callDesk: {
      eyebrow: string;
      title: string;
      subtitle: string;
      slotTitle: string;
      tzLabel: string;
      slots: Array<{ id: string; day: string; time: string }>;
      selectedConfirm: string;
      whatsappTitle: string;
      whatsappDesc: string;
      whatsappBtn: string;
      deskHours: string;
    };
    hq: {
      title: string;
      locationLabel: string;
      locationAddress: string;
      emailLabel: string;
      opsLineLabel: string;
      opsLinePlaceholder: string;
      hoursLabel: string;
      hoursValue: string;
      zoomTitle: string;
      zoomDesc: string;
    };
  };
  policies: {
    shabbatCard: {
      id: string;
      title: string;
      text: string;
      points: string[];
    };
    depositDecision: {
      eyebrow: string;
      title: string;
      text: string;
      scheduleTitle: string;
      rows: Array<{ label: string; value: string }>;
      rulesLinkLabel: string;
    };
  };
  safety: {
    metaTitle: string;
    metaDescription: string;
    navAriaLabel: string;
    chartAriaLabel: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    chipText: string;
    rulesTitle: string;
    rulesBadge: string;
    rulesStats: Array<{ value: string; label: string }>;
    dutyLineLabel: string;
    jumpLinks: Array<{ id: string; num: string; label: string }>;
    ams: {
      eyebrow: string;
      title: string;
      subtitle: string;
      disclaimerBadge: string;
      tiers: Array<{
        tone: "mild" | "mod" | "sev";
        level: string;
        title: string;
        badge: string;
        context: string;
        symptomsHeading: string;
        symptoms: string[];
        subgroups?: Array<{ title: string; items: string[] }>;
        actionTitle: string;
        actionDesc: string;
        rule: string;
      }>;
    };
    chart: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cardTitle: string;
      cardSub: string;
      cardBadge: string;
      note: string;
      legend: Array<{ label: string; kind: "line" | "dash" | "rest" | "buffer" }>;
      rules: Array<{ num: string; title: string; text: string; ember?: boolean }>;
      highPointsTitle: string;
      highPoints: Array<{ label: string; alt: string }>;
    };
    spo2: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ num: string; title: string; text: string; proposed?: boolean }>;
      logTitle: string;
      logSub: string;
      logBadge: string;
      columns: string[];
      rows: Array<{
        day: string;
        alt: string;
        spo2: string;
        pulse: string;
        lls: string;
        decision: string;
        tone: "ok" | "pend" | "warn";
      }>;
      footnote: string;
    };
    rescue: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ num: string; title: string; text: string; backup: string; isFinal?: boolean; placeholder?: boolean; proposed?: boolean }>;
      turnLabel: string;
      weatherRuleTitle: string;
      weatherRuleText: string;
      weatherRuleBadge: string;
    };
    kitInsurance: {
      eyebrow: string;
      title: string;
      subtitle: string;
      kitTitle: string;
      kitSub: string;
      kitBadge: string;
      kitRows: Array<{ title: string; desc: string; badge: string; tone: "ok" | "pend" }>;
      medDisclaimerTitle: string;
      medDisclaimerText: string;
      insTitle: string;
      insPartnerLabel: string;
      insBadge: string;
      insChecks: Array<{ id: string; title: string; desc: string; defaultChecked: boolean }>;
      insFooterNote: string;
    };
    luklaSolo: {
      luklaEyebrow: string;
      luklaTitle: string;
      luklaSub: string;
      luklaSteps: Array<{ title: string; text: string }>;
      luklaTip: string;
      soloEyebrow: string;
      soloTitle: string;
      soloSub: string;
      soloItems: Array<{ title: string; text: string; proposed?: boolean }>;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      items: Array<{ tag: string; q: string; a: string; proposedRef?: boolean }>;
      ctaTitle: string;
      ctaSub: string;
      ctaWa: string;
      ctaGuides: string;
    };
  };
  reviews: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    extTitle: string;
    extPlatforms: string[];
    summaryTitle: string;
    summaryBadge: string;
    summaryBig: string;
    summaryCount: string;
    summaryBreakdown: string;
    jump3Star: string;
    distRows: Array<{ stars: string; pctWidth: number; count: string; pctText: string; cool?: boolean }>;
    filterPersonaLabel: string;
    filterTopicLabel: string;
    sortLabel: string;
    resetLabel: string;
    personas: Array<{ id: string; label: string; count: number }>;
    topics: Array<{ id: string; label: string }>;
    sortOptions: Array<{ id: string; label: string }>;
    sectionEyebrow: string;
    sectionTitle: string;
    sampleFlag: string;
    showingPrefix: string;
    emptyTitle: string;
    emptyDesc: string;
    ratingAriaTemplate: string;
    ctaBannerAlt: string;
    helpfulLabel: string;
    guidePrefix: string;
    items: Array<{
      id: string;
      initials: string;
      avatarTone: "dawn" | "rhodo" | "blue" | "glacier";
      author: string;
      locationDate: string;
      rating: number;
      verifiedRef: string;
      personas: string[];
      topics: string[];
      quote: string;
      body: string;
      guideName: string;
      guideKey: "pemba" | "sita" | "ang" | "ram";
      helpfulCount: number;
      replyAuthor: string;
      replyTime: string;
      replyText: string;
      proposedFeatureNote?: string;
    }>;
    spotlight: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      ratingText: string;
      refBadge: string;
      tags: string[];
      headline: string;
      body1: string;
      body2: string;
      author: string;
      authorMeta: string;
      guideLabel: string;
      replyAuthor: string;
      replyRole: string;
      replyTime: string;
      replyIntro: string;
      changesHeading: string;
      changes: Array<{ title: string; desc: string }>;
      shippedBadge: string;
      statsCards: Array<{ label: string; value: string; badge: string; isProposed?: boolean }>;
    };
    topicScores: {
      eyebrow: string;
      title: string;
      subtitle: string;
      chips: string[];
      rows: Array<{ label: string; sub?: string; score: string; pct: number; ember?: boolean }>;
    };
    verifyPolicy: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ step: string; title: string; desc: string }>;
      bannerText: string;
      bannerFlag: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      btnGuides: string;
      btnCreds: string;
    };
  };
  honestPricing: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    heroCtaLedger: string;
    heroCtaBuilder: string;
    heroCardTitle: string;
    heroCardBadge: string;
    heroMinis: Array<{ label: string; value: string; sub: string }>;
    heroNote: string;
    breakdownEyebrow: string;
    breakdownTitle: string;
    daySplitBefore: string;
    daySplitAfter: string;
    tabsAriaLabel: string;
    donutAriaTemplate: string;
    ctaBannerAlt: string;
    accountedLabel: string;
    allInLabel: string;
    summaryGroupsLabel: string[];
    routes: Array<{
      id: "ebc" | "abc" | "langtang";
      chipLabel: string;
      ledgerTitle: string;
      ledgerSub: string;
      refCode: string;
      totalUsd: number;
      days: number;
      depositUsd: number;
      tipGuideUsd: string;
      trailPct: string;
      opsPct: string;
      marginPct: string;
      items: Array<{
        title: string;
        desc: string;
        amountUsd: number;
        pct: number;
        color: string;
      }>;
      footNote: string;
    }>;
    porterBand: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tiles: Array<{ title: string; desc: string; placeholder?: string }>;
      cardEyebrow: string;
      cardAuditFlag: string;
      cardAmount: string;
      cardSub: string;
      cardRows: Array<{ label: string; value: string; placeholder?: boolean }>;
      cardFoot: string;
    };
    comparison: {
      eyebrow: string;
      title: string;
      subtitle: string;
      colItem: string;
      colLow: string;
      colUs: string;
      rows: Array<{ item: string; low: string; lowKind: "x" | "note"; us: string; usKind: "ok" | "note" }>;
      footTitle: string;
      footSub: string;
      footLowVal: string;
      footLowSub: string;
      footUsVal: string;
      footUsSub: string;
      excludedTitle: string;
      excludedBadge: string;
      excludedItems: string[];
    };
    tipping: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: Array<{ role: string; rate: string; unit: string; desc: string; approx: string }>;
      note: string;
      badge: string;
    };
    lockFx: {
      lockEyebrow: string;
      lockRef: string;
      lockTitle: string;
      lockText: string;
      lockBadges: string[];
      lockProposed: string;
      fxEyebrow: string;
      fxBadge: string;
      fxTitle: string;
      fxText: string;
      fxAuthLabel: string;
      fxAuthSub: string;
      fxAuthVal: string;
      fxIlsLabel: string;
      fxIlsSub: string;
      fxIlsPlaceholder: string;
    };
    schedule: {
      eyebrow: string;
      title: string;
      subtitleNote: string;
      plans: Array<{
        id: string;
        badge: string;
        title: string;
        desc: string;
        steps: Array<{ label: string; amount: string }>;
        totalLabel: string;
        totalVal: string;
      }>;
    };
    cta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      btnBuilder: string;
      btnRules: string;
    };
  };
  rules: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaBannerAlt: string;
    ctaPermits: string;
    ctaChecklist: string;
    summaryTitle: string;
    summaryBadge: string;
    summaryItems: Array<{ num: string; title: string; text: string }>;
    mandatory: {
      eyebrow: string;
      badge: string;
      title: string;
      body: string;
      tiles: Array<{ title: string; text: string }>;
      cardEyebrow: string;
      cardBadge: string;
      cardSub: string;
      cardTitle: string;
      cardFieldLabel: string;
      cardPlaceholder: string;
      cardFoot: string;
      cardCta: string;
    };
    permitsTable: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      headers: string[];
      rows: Array<{
        region: string;
        routes: string;
        permits: string;
        timsBadge: string;
        timsTone: "ok" | "pend";
        timsNote: string;
        fees: string;
        feesNote: string;
        minGroup: string;
        minNote: string;
        restricted?: boolean;
      }>;
      footLeft: string;
      footPlaceholder: string;
      footRightBadge: string;
    };
    etims: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: Array<{ num: string; title: string; text: string }>;
    };
    peaks: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      headers: string[];
      rows: Array<{
        category: string;
        peaks: string;
        deposit: string;
        authority: string;
        note: string;
        ember?: boolean;
      }>;
      footnote: string;
    };
    checklist: {
      eyebrow: string;
      title: string;
      subtitle: string;
      progressLabel: string;
      progressCountLabel: string;
      progressHint: string;
      items: Array<{
        id: string;
        title: string;
        desc: string;
        badge: string;
        tone: "ok" | "warn" | "pend";
        defaultDone: boolean;
      }>;
    };
    timeline: {
      eyebrow: string;
      title: string;
      note: string;
      items: Array<{ year: string; title: string; desc: string; isNow?: boolean }>;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cta: string;
      items: Array<{ q: string; a: string }>;
    };
    ctaBanner: {
      eyebrow: string;
      title: string;
      subtitle: string;
      btnTrips: string;
      btnContact: string;
    };
  };
  impact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    chips: string[];
    glanceTitle: string;
    glanceBadge: string;
    glanceRows: Array<{ label: string; value: string; kind: "mono" | "warn" | "proposed" | "placeholder" }>;
    standards: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      cards: Array<{
        num: string;
        title: string;
        desc: string;
        kind: "weight" | "wage" | "insurance" | "gear" | "dining";
        badges?: string[];
      }>;
      weightLegendOur: string;
      weightMax: string;
      weightLegendBad: string;
      weightBadVal: string;
      wageLabel: string;
      wageTransparencyLabel: string;
      wageTransparencyVal: string;
      insPartnerLabel: string;
      insPolicyLabel: string;
      auditEyebrow: string;
      auditTitle: string;
      auditDesc: string;
      auditRows: Array<{ label: string; value: string; placeholder?: boolean }>;
    };
    kpis: {
      eyebrow: string;
      title: string;
      badge: string;
      bannerTitle: string;
      bannerText: string;
      bannerPlaceholder: string;
      cards: Array<{ label: string; value: string; sub: string; tag?: "illustrative" | "placeholder" }>;
      scopeTitle: string;
      scopeText: string;
      scopeReviewerLabel: string;
      scopeReviewerPlaceholder: string;
    };
    lnt: {
      photoEyebrow: string;
      photoTitle: string;
      photoSub: string;
      photoAlt: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      pledges: Array<{ title: string; text: string }>;
      swaps: Array<{ step: string; title: string; desc: string }>;
    };
    community: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: Array<{ code: string; title: string; desc: string; partnerLabel: string; statusLabel: string }>;
    };
    links: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pricingBadge: string;
      pricingMonoTag: string;
      pricingTitle: string;
      pricingDesc: string;
      pricingSampleLabel: string;
      pricingSampleVal: string;
      pricingCta: string;
      credBadge: string;
      credMonoTag: string;
      credTitle: string;
      credDesc: string;
      credCta: string;
    };
  };
  guidesDir: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stats: Array<{ value: string; label: string }>;
    statsNote: string;
    disclaimerText: string;
    disclaimerBadge: string;
    filterRegion: string;
    filterLang: string;
    filterExp: string;
    filterCert: string;
    allRegions: string;
    allLangs: string;
    allCerts: string;
    expAll: string;
    expFemale: string;
    exp5Plus: string;
    exp10Plus: string;
    showingTemplate: string;
    emptyTitle: string;
    emptyDesc: string;
    resetBtn: string;
    heroAltPemba: string;
    heroAltSita: string;
    heroAltTrail: string;
    impactBannerAlt: string;
    sortLabel: string;
    sortOptions: Array<{ id: "exp" | "treks" | "alt"; label: string }>;
    yearsShort: string;
    treksLedLabel: string;
    maxAltLabel: string;
    expLabel: string;
    licenceIdLabel: string;
    viewProfileBtn: string;
    callBtn: string;
    hireEyebrow: string;
    hireTitle: string;
    hireSub: string;
    hireBadge: string;
    hireSteps: Array<{ step: string; title: string; desc: string }>;
    impactEyebrow: string;
    impactTitle: string;
    impactDesc: string;
    impactChips: string[];
    impactCta: string;
    impactPricingCta: string;
    profile: {
      backLink: string;
      illustrativeBadge: string;
      licencePlaceholder: string;
      reviewsSampleNote: string;
      videoAlt: string;
      videoPlayAria: string;
      statsYears: string;
      statsTreks: string;
      statsMaxAlt: string;
      statsRegions: string;
      philosophyEyebrow: string;
      videoEyebrow: string;
      videoBadge: string;
      videoAudio: string;
      certsEyebrow: string;
      certsTitle: string;
      certsPlaceholder: string;
      certsHeaders: string[];
      certsFoot: string;
      departuresEyebrow: string;
      departuresTitle: string;
      departuresSub: string;
      departuresSeatNote: string;
      departuresBtn: string;
      reviewsEyebrow: string;
      reviewsTitle: string;
      reviewsAll: string;
      reviewsFirst: string;
      reviewsIsraeli: string;
      reviewsSolo: string;
      sidebarReply: string;
      sidebarNotice: string;
      sidebarSlotLabel: string;
      sidebarHoldBtn: string;
      sidebarWaBtn: string;
      sidebarChecks: string[];
      sidebarOtherRegion: string;
      sidebarAllGuides: string;
      slots: Array<{ id: string; day: string; time: string }>;
    };
  };
}

const en: TrustPagesCopy = {
  badges: {
    proposed: "Proposed",
    openDecision: "Open decision",
    illustrative: "Illustrative",
    sample: "Sample",
    placeholder: "Placeholder",
    toSupply: "[to supply]",
    partnerToSupply: "[Partner to supply]",
  },
  about: {
    metaTitle: "Trust, Credentials & Heritage | Shalom Treks",
    metaDescription:
      "Verify Shalom Treks registration placeholders, Thamel office details, deposit protection status, rescue insurance rules, and complaints SLA.",
    eyebrow: "Trust & Credentials",
    title: "Don't take our word for it.",
    titleEm: "Check us.",
    subtitle:
      "Since 2023 every foreign trekker in most Nepal national parks needs a licensed guide booked through a registered agency. Here is every licence slot, named person, and process rule with verification links.",
    ctaCheck: "Start the 6-step check",
    ctaOffice: "Visit our Thamel office",
    glanceEyebrow: "At a glance",
    glanceBadge: "6 records",
    glanceRows: [
      {
        title: "Dept. of Tourism trekking licence",
        subtitle: "Government of Nepal",
        placeholder: "[No. to supply]",
      },
      {
        title: "Company registration (OCR)",
        subtitle: "Office of Company Registrar",
        placeholder: "[Reg. to supply]",
      },
      {
        title: "PAN / VAT registration",
        subtitle: "Inland Revenue Department",
        placeholder: "[PAN to supply]",
      },
      {
        title: "Association memberships",
        subtitle: "TAAN, NMA, NTB (if held)",
        placeholder: "[to supply]",
      },
    ],
    glanceFoot:
      "Official registration numbers appear here only once original certificates are verified and uploaded by compliance.",
    jumpLinks: [
      { id: "licences", num: "01", label: "Licences" },
      { id: "office", num: "02", label: "Office" },
      { id: "people", num: "03", label: "People" },
      { id: "deposit", num: "04", label: "Your deposit" },
      { id: "insurance", num: "05", label: "Insurance" },
      { id: "complaints", num: "06", label: "Complaints" },
      { id: "timeline", num: "07", label: "Timeline" },
    ],
    verifyShortcutLabel: "Verify us yourself",
    licences: {
      eyebrow: "01 · Licences & registration",
      title: "The paperwork a legal Nepal agency must hold.",
      subtitle:
        "Every record shows who issued it and where you can verify it independently. Values stay marked [to supply] until original documents are published.",
      statusTitle: "Awaiting documents",
      statusDesc:
        "Values remain explicit placeholders until verified certificates are supplied by the Kathmandu compliance desk.",
      cards: [
        {
          tag: "Mandatory · trekking agency",
          title: "Trekking Agency Licence",
          issuerLabel: "Issued by",
          issuer: "Department of Tourism, Nepal",
          noLabel: "Licence no.",
          noVal: "[to supply]",
          dateLabel: "Valid until",
          dateVal: "[to supply]",
          footNote: "Authorizes guide & e-TIMS issuance",
          scanNote: "Scan pending",
        },
        {
          tag: "Mandatory · company",
          title: "Company Registration Certificate",
          issuerLabel: "Issued by",
          issuer: "Office of Company Registrar",
          noLabel: "Reg. no.",
          noVal: "[to supply]",
          dateLabel: "Registered",
          dateVal: "[to supply]",
          footNote: "Legal entity behind your booking",
          scanNote: "Scan pending",
        },
        {
          tag: "Mandatory · tax",
          title: "PAN / VAT Registration",
          issuerLabel: "Issued by",
          issuer: "Inland Revenue Department",
          noLabel: "PAN",
          noVal: "[to supply]",
          dateLabel: "Shown on",
          dateVal: "Every invoice & receipt",
          footNote: "Proof of legal Nepali tax invoicing",
          scanNote: "Scan pending",
        },
      ],
      assocEyebrow: "Association memberships",
      assocTitle: "Who we answer to, beyond the government",
      assocFlag: "Listed only once confirmed",
      assocItems: [
        {
          name: "Trekking Agencies' Association of Nepal",
          sub: "TAAN · member no.",
          val: "[to supply]",
        },
        {
          name: "Nepal Mountaineering Association",
          sub: "NMA · for peak permits",
          val: "[to supply]",
        },
        {
          name: "Nepal Tourism Board listing",
          sub: "NTB · registration",
          val: "[to supply]",
        },
      ],
      assocExtraTitle: "Other memberships",
      assocExtraDesc: "Added only with a verifiable directory reference.",
    },
    office: {
      eyebrow: "02 · A real door in Thamel",
      title: "Come in, sit down, have masala tea.",
      subtitle:
        "A WhatsApp number is not an office. Meet your guide, check cold-weather rental gear, and review your route map in person in Thamel before heading to the trailhead.",
      photoMainBadge: "Kathmandu · our home city",
      photoMainCaption: "Pre-trek briefing desk & gear check in Thamel",
      photoMainAlt: "Kathmandu valley and Thamel trail briefing view",
      photoSub1Title: "Trail briefings",
      photoSub1Desc: "Acclimatisation & map review",
      photoSub1Alt: "Pre-trek route briefing and acclimatisation map review",
      photoSub2Title: "Gear room",
      photoSub2Desc: "Down jackets & sleeping bags to inspect",
      photoSub2Alt: "Cold-weather trekking gear inspection",
      mapTitle: "Shalom Treks Desk",
      mapStreet: "Thamel Marg",
      mapLandmark: "Garden of Dreams",
      mapAriaLabel: "Schematic street map of the Thamel office area in Kathmandu",
      navAriaLabel: "Trust & credentials sections",
      logoSlotLabel: "Logo slot",
      finalCtaAlt: "Himalayan peaks at sunrise",
      deskTitle: "Thamel office",
      deskStatus: "Sun–Fri Desk",
      deskAddressPrefix: "Street address ",
      deskAddressPlaceholder: "[to supply]",
      deskAddressSuffix: ", Thamel, Kathmandu 44600, Nepal",
      hours: [
        { day: "Sun – Thu", time: "09:00 – 19:00" },
        { day: "Friday", time: "09:00 – 15:00", highlight: true },
        { day: "Saturday", time: "By appointment" },
        { day: "WhatsApp desk", time: "07:00 – 23:00 NPT" },
      ],
      btnVisit: "Contact Kathmandu Desk",
      btnImpact: "Read Porter Welfare & Impact",
    },
    people: {
      eyebrow: "03 · The people accountable",
      title: "Named humans, not a logo.",
      subtitle:
        "You know who leads your briefing, who checks your rescue insurance, and who walks with you from day one.",
      meetAllCta: "Meet the guides directory",
      members: [
        {
          badge: "Founder",
          name: "Bikash R.",
          role: "Managing director · licence lead",
          bio: "Oversees contracts, trailhead porter standards, and 400+ teahouse nights across Nepal.",
          langs: "EN · नेपाली",
          portraitKey: "bikash",
        },
        {
          badge: "Operations",
          name: "Anita M.",
          role: "Head of operations & rescue desk",
          bio: "Coordinates emergency communication protocols and pre-trek policy checks.",
          langs: "EN · नेपाली · हिन्दी",
          portraitKey: "yael",
        },
        {
          badge: "Israel desk",
          name: "Yonatan K.",
          role: "Hebrew planner · Israel / KTM",
          bio: "Coordinates Hebrew Zoom briefings, kosher food planning, and Chabad proximity notes.",
          langs: "עברית · EN",
          portraitKey: "dawa",
        },
        {
          badge: "Lead guide",
          name: "Pemba S.",
          role: "Chief guide · team trainer",
          bio: "14 seasons in Khumbu leading acclimatisation protocols and guide refresher training.",
          langs: "EN · Sherpa · HE basics",
          portraitKey: "pemba",
        },
      ],
      disclaimer:
        "Names, roles, and portraits above are illustrative placeholders until verified staff profiles are supplied with consent.",
    },
    deposit: {
      eyebrow: "04 · Payment protection",
      title: "Where your deposit sits while you wait.",
      subtitle:
        "Paying a 20% deposit ahead of travel requires clarity. Here is the intended path of your funds and what remains an open operating decision.",
      steps: [
        {
          step: "STEP 1 · DAY 0",
          title: "You pay a 20% deposit",
          text: "Authoritative USD snapshot locked for 14 days with transparent itemized receipt.",
        },
        {
          step: "STEP 2 · UNTIL T-45",
          title: "Protection mechanism",
          text: "Segregated client handling mechanism is currently an [OPEN DECISION] prior to live gateway activation.",
        },
        {
          step: "STEP 3 · T-45",
          title: "Committed for permits & flights",
          text: "Domestic flight seats, TIMS/conservation permits, and lodge reservations allocated.",
        },
        {
          step: "IF WE CANCEL",
          title: "100% back or free rebook",
          text: "If an operational cancellation occurs on our side, full deposit refund or free date shift applies.",
        },
      ],
      openDecisionTitle: "OPEN DECISION · Deposit Protection Mechanism",
      openDecisionText:
        "Finance and operations must finalize before live payment launch whether deposits sit in (a) a segregated client bank account, (b) third-party escrow, or (c) payment-gateway hold until T-45. Until signed off, online checkout operates strictly in explicit SANDBOX verification mode.",
      openDecisionOwner: "Owner: Finance & Ops",
      openDecisionBlocks: "Blocks live payment copy",
      cancelTitle: "If you cancel · draft schedule",
      cancelRows: [
        { label: "More than 60 days out", value: "Deposit back, minus card fees" },
        { label: "59 – 30 days", value: "50% of deposit back" },
        { label: "Under 30 days", value: "Credit for 18 months" },
        { label: "Issued permits / flights", value: "At cost, if refundable" },
      ],
    },
    insurance: {
      eyebrow: "05 · Insurance we require",
      title: "The policy that gets you off the mountain.",
      subtitle:
        "Standard travel policies frequently stop at 3,000 m. We verify your high-altitude rescue cover before you fly to Lukla or set out on the trail.",
      disclaimerPrefix: "We do not sell insurance. Recommended partner slot remains open until contracted:",
      disclaimerPlaceholder: "[Partner to supply]",
      ctaSafety: "Full insurance checklist in Safety Center",
      cardTitle: "Minimum cover, every traveller",
      cardBadge: "Checked at T-21",
      rows: [
        {
          title: "Trekking up to route max altitude",
          desc: "e.g. 5,644 m for Kala Patthar — cover up to 6,000 m recommended",
          badge: "Required",
          required: true,
        },
        {
          title: "Helicopter evacuation & mountain rescue",
          desc: "Must be explicitly named in your policy wording",
          badge: "Required",
          required: true,
        },
        {
          title: "Emergency medical & hospital care",
          desc: "Kathmandu hospitals require insurer guarantee on admission",
          badge: "Required",
          required: true,
        },
        {
          title: "Medical repatriation",
          desc: "Escorted flight home if medically necessary",
          badge: "Required",
          required: true,
        },
        {
          title: "Trip delay & Lukla flight buffer",
          desc: "Mountain weather delays of 1–3 days are common",
          badge: "Recommended",
          required: false,
        },
      ],
    },
    complaints: {
      eyebrow: "06 · If we get it wrong",
      title: "A complaints process with clear deadlines.",
      subtitle:
        "Putting response targets in writing keeps everyone accountable — both on the trail and after you fly home.",
      steps: [
        {
          num: "1",
          title: "Tell your guide or desk",
          desc: "Your guide escalates trail issues the same evening, or message Kathmandu Ops directly.",
          badge: "Ack. within 24 h",
        },
        {
          num: "2",
          title: "Named case owner",
          desc: "You receive a tracked reference and one operations lead responsible until resolution.",
          badge: "Owner within 48 h",
        },
        {
          num: "3",
          title: "Written response",
          desc: "Clear explanation of what happened, corrective action, and any agreed adjustment.",
          badge: "Within 10 working days",
        },
        {
          num: "4",
          title: "External escalation",
          desc: "Escalate to the Nepal Tourism Board tourist complaint desk or Dept. of Tourism with our full file.",
          badge: "External route",
        },
      ],
      slaFlag: "Proposed SLAs · pending ops sign-off",
      statsNote: "Annual complaint resolution counts publish once live audited season data is collected.",
    },
    timeline: {
      eyebrow: "07 · Transparency timeline",
      title: "What we've published, and what's next.",
      note: "Milestones marked Proposed require operating confirmation",
      items: [
        {
          date: "[Year to supply]",
          title: "Thamel operations established",
          desc: "Local office & registration documents slot above",
          state: "done",
        },
        {
          date: "APR 2023",
          title: "National guide mandate",
          desc: "Aligned all park treks with licensed-guide rules",
          state: "done",
        },
        {
          date: "2026",
          title: "Itemized USD quote locks",
          desc: "14-day locked snapshots without hidden add-ons",
          state: "done",
        },
        {
          date: "DEC 2026",
          title: "Trust & Safety Hub",
          desc: "Open placeholders, rules, safety & honest pricing",
          state: "now",
        },
        {
          date: "NEXT",
          title: "Annual impact & porter report",
          desc: "Audited wage & bottle ledger · Proposed",
          state: "next",
        },
      ],
    },
    verify: {
      eyebrow: "Verify us yourself · 6 checks",
      title: "Ten minutes now saves a ruined trip.",
      subtitle:
        "Use this browser checklist on us — and on every agency you compare. Ticks stay local in your browser.",
      progressLabel: "Your verification progress",
      progressCountLabel: "checks",
      progressHint: "Saved locally in this session only. Nothing is transmitted.",
      checks: [
        {
          title: "Look up the trekking licence number",
          desc: "Confirm the DoT agency name matches the legal entity on your invoice.",
          domainLabel: "Dept. of Tourism",
        },
        {
          title: "Check the company registration",
          desc: "Search the Office of Company Registrar by registration number once supplied.",
          domainLabel: "OCR Nepal",
        },
        {
          title: "Confirm association directory listing",
          desc: "Verify TAAN or NMA membership directly on the association roster.",
          domainLabel: "TAAN / NMA",
        },
        {
          title: "Check the physical Thamel office",
          desc: "Confirm a real briefing room and street address in Kathmandu.",
          domainLabel: "Thamel Desk",
        },
        {
          title: "Meet your guide on a 15-min call",
          desc: "Ask to see their guide licence card on camera before final balance.",
          domainLabel: "Meet Guides",
        },
        {
          title: "Read mixed reviews & ops replies",
          desc: "Check 3-star weather delay stories and how the team responds.",
          domainLabel: "Reviews Hub",
        },
      ],
    },
    finalCta: {
      eyebrow: "Still have a doubt?",
      title: "Ask the awkward question. We'll answer it.",
      subtitle:
        "Ask about licences, deposit handling, Lukla weather buffers, or kosher logistics directly in English or Hebrew.",
      btnWhatsApp: "Chat with Kathmandu Desk",
      btnImpact: "Porter Welfare & Impact",
    },
  },
  contact: {
    metaTitle: "Contact & Kathmandu Briefing Desk | Shalom Treks",
    metaDescription:
      "Speak with a human planner in English or Hebrew via WhatsApp, email, or schedule a 15-minute briefing with our Thamel, Kathmandu desk.",
    eyebrow: "Not ready to book? Good.",
    title: "Talk to a human planner in Kathmandu",
    subtitle:
      "No pushy sales scripts. Ask honest questions about seasons, altitude, kosher food, Lukla delays, or budget planning in Hebrew or English.",
    callDesk: {
      eyebrow: "15-min call preview",
      title: "Pick an illustrative intro call slot",
      subtitle:
        "Live calendar sync is under review; select a time preference below or jump straight to WhatsApp.",
      slotTitle: "Illustrative call windows (IST / NPT)",
      tzLabel: "Illustrative",
      slots: [
        { id: "slot-1", day: "Sun / Tue", time: "10:00 IST · 13:45 NPT" },
        { id: "slot-2", day: "Mon / Wed", time: "17:30 IST · 21:15 NPT" },
        { id: "slot-3", day: "Thu", time: "12:00 IST · 15:45 NPT" },
        { id: "slot-4", day: "Fri", time: "09:30 IST · 13:15 NPT" },
      ],
      selectedConfirm: "Selected slot preference ready to mention in your WhatsApp or Enquiry note:",
      whatsappTitle: "Direct WhatsApp Chat",
      whatsappDesc:
        "Reach our Kathmandu operations desk directly for quick route questions, Hebrew pre-trek Zoom scheduling, or group availability.",
      whatsappBtn: "Open WhatsApp Chat",
      deskHours: "Desk hours: Sunday–Friday, 08:00–20:00 NPT (WhatsApp 07:00–23:00)",
    },
    hq: {
      title: "Kathmandu Headquarters",
      locationLabel: "Office Location",
      locationAddress: "Street address [to supply], Thamel (near Garden of Dreams), Kathmandu 44600, Nepal",
      emailLabel: "Email Enquiries",
      opsLineLabel: "Operations & Emergency Line",
      opsLinePlaceholder: "[to supply]",
      hoursLabel: "Office Hours",
      hoursValue: "Sun – Fri: 08:00 AM – 08:00 PM NPT (active-trek duty line confirmed at booking)",
      zoomTitle: "Hebrew Pre-Trek Zoom & Thamel Briefing",
      zoomDesc:
        "Israeli travelers can schedule a 30-minute Hebrew Zoom call before flying to review fitness, rescue insurance (>5,000 m), Shabbat pacing, and what to rent in Thamel.",
    },
  },
  policies: {
    shabbatCard: {
      id: "shabbat-kosher",
      title: "Teahouse Shabbat & Kosher Limits",
      text: "Mountain lodges operate shared kitchens with NO rabbinical certification, NO eruv, and mostly solar-only electricity (especially in winter) with NO Shabbat hotplates or timers. We help schedule rest days around Shabbat and plan dry/vegetarian food honestly.",
      points: [
        "No rabbinical supervision or separate kosher kitchens in teahouses",
        "No eruv, hotplates, or Shabbat timers at mountain lodges",
      ],
    },
    depositDecision: {
      eyebrow: "Transparent Terms",
      title: "Deposit Protection & Draft Cancellation Schedule",
      text: "How advance client deposits are segregated before T-45 (bank client account vs. escrow vs. provider hold) remains an [OPEN DECISION] prior to live payment launch. Online checkout currently operates strictly in SANDBOX mode.",
      scheduleTitle: "Draft Cancellation Schedule",
      rows: [
        { label: "More than 60 days before trek", value: "Deposit refund minus card fees" },
        { label: "59 – 30 days before trek", value: "50% of deposit refunded" },
        { label: "Under 30 days before trek", value: "18-month trek credit" },
        { label: "Issued permits / Lukla tickets", value: "At cost if non-refundable" },
      ],
      rulesLinkLabel: "Read Full Nepal Trekking Rules",
    },
  },
  safety: {
    metaTitle: "Altitude & Safety Center | Shalom Treks",
    metaDescription:
      "Open safety handbook: 3-tier AMS symptoms ladder, 300–500 m sleeping gain chart, SpO2 routine, 7-step rescue chain, insurance checklist, and Lukla weather protocol.",
    navAriaLabel: "Safety center sections",
    chartAriaLabel: "Everest Base Camp 14-day elevation and acclimatisation sleeping profile",
    eyebrow: "Open Safety Resource · No Email Wall",
    title: "Altitude is predictable. Panic isn't a plan.",
    subtitle:
      "Exact acclimatisation rules, our 3-tier AMS escalation ladder, daily oximeter checks, rescue coordination, and Lukla flight backups — published openly before you ever message us.",
    chipText: "Ops safety review",
    rulesTitle: "Standard Operating Rules",
    rulesBadge: "All treks > 3,000 m",
    rulesStats: [
      { value: "300–500 m", label: "Max daily sleeping gain above 3,000 m" },
      { value: "1,000 m", label: "Rest & acclimatisation day interval" },
      { value: "2× daily", label: "SpO₂ & Lake Louise check-in" },
      { value: "6,000 m", label: "Recommended insurance altitude ceiling" },
    ],
    dutyLineLabel: "24/7 Duty Ops Line",
    jumpLinks: [
      { id: "ams-ladder", num: "01", label: "AMS Ladder" },
      { id: "golden-rule", num: "02", label: "Golden Rule Chart" },
      { id: "spo2-routine", num: "03", label: "SpO₂ Routine" },
      { id: "rescue-chain", num: "04", label: "Rescue Chain" },
      { id: "insurance", num: "05", label: "Kit & Insurance" },
      { id: "lukla-solo", num: "06", label: "Lukla & Solo Safety" },
      { id: "safety-faq", num: "07", label: "FAQ" },
    ],
    ams: {
      eyebrow: "01 · Acute Mountain Sickness (AMS)",
      title: "The AMS Symptoms Ladder. No guessing when it counts.",
      subtitle:
        "Naming symptoms early removes fear and keeps decisions calm. Every guide carries a laminated copy of this exact three-tier escalation card.",
      disclaimerBadge: "Awareness reference only — not a medical diagnosis",
      tiers: [
        {
          tone: "mild",
          level: "Tier 1 · Mild AMS",
          title: "Mild discomfort",
          badge: "Lake Louise 3–5",
          context: "Common on nights 1–2 above 3,000 m while the body adapts.",
          symptomsHeading: "Observed symptoms (with headache)",
          symptoms: [
            "Mild headache easing with rest & hydration",
            "Reduced appetite or mild queasiness",
            "Light dizziness or fatigue after the climb",
            "Fragmented sleep or vivid dreams",
          ],
          actionTitle: "Guide action: Rest & hold",
          actionDesc:
            "Pause ascent. Push fluids (3–4 L/day), serve warm carbohydrate meals, ban alcohol and sleeping sedatives. Re-check SpO₂ and symptoms in 2 hours and next morning.",
          rule: "RULE: DO NOT ASCEND UNTIL SYMPTOMS CLEAR",
        },
        {
          tone: "mod",
          level: "Tier 2 · Moderate AMS",
          title: "Escalating warning",
          badge: "Lake Louise 6–9",
          context: "Symptoms persisting or worsening despite rest at the same camp.",
          symptomsHeading: "Warning symptoms",
          symptoms: [
            "Throbbing headache not relieved by rest",
            "Repeated nausea or vomiting; unable to eat",
            "Marked weakness or inability to keep pace",
            "Shortness of breath at rest or mild unsteadiness",
          ],
          actionTitle: "Guide action: Do not ascend / descend",
          actionDesc:
            "Stop forward movement immediately. Escorted descent of 300–500 m (or to last symptom-free sleeping camp). Guide updates Kathmandu Ops and monitors hourly.",
          rule: "RULE: MANDATORY DESCENT · SPARE DAY USED",
        },
        {
          tone: "sev",
          level: "Tier 3 · Severe · Red Flag",
          title: "HACE / HAPE",
          badge: "Emergency · LLS 10+",
          context: "Life-threatening emergencies. Any single sign triggers immediate action.",
          symptomsHeading: "Critical signs — either condition",
          symptoms: [],
          subgroups: [
            {
              title: "HACE (brain swelling)",
              items: [
                "Ataxia (fails heel-to-toe walk)",
                "Confusion or slurred speech",
                "Extreme drowsiness / irrational behaviour",
              ],
            },
            {
              title: "HAPE (fluid in lungs)",
              items: [
                "Severe breathlessness at rest",
                "Wet/gurgling cough or pink sputum",
                "Blue-tinted lips/nails, tight chest",
              ],
            },
          ],
          actionTitle: "Immediate descent + emergency evac",
          actionDesc:
            "Begin urgent escorted descent (500–1,000 m where safe), deploy supplemental oxygen or portable hyperbaric bag if carried, trigger satellite SOS to Kathmandu Ops & helicopter dispatch.",
          rule: "RULE: EVACUATE IMMEDIATELY · ZERO ITINERARY PRESSURE",
        },
      ],
    },
    chart: {
      eyebrow: "02 · The Acclimatisation Golden Rule",
      title: "Every sleeping step above 3,000 m stays inside the limit.",
      subtitle:
        "Illustrative 14-day Everest Base Camp sleeping profile built around the 300–500 m daily sleeping gain rule, daytime climb-high spikes, and rest days.",
      cardTitle: "Sample EBC Sleeping Profile (metres)",
      cardSub: "Sleeping elevation vs. daytime acclimatisation high points · illustrative itinerary",
      cardBadge: "All steps > 3,000 m ≤ 500 m",
      note: "Adding Pangboche (D5) keeps the step into Dingboche at +480 m rather than rushing straight up +550 m.",
      legend: [
        { label: "Sleeping altitude", kind: "line" },
        { label: "Daytime climb-high spike", kind: "dash" },
        { label: "Active rest day", kind: "rest" },
        { label: "Weather / AMS buffer day", kind: "buffer" },
      ],
      rules: [
        {
          num: "01",
          title: "300–500 m sleeping gain cap",
          text: "Above 3,000 m, sleeping altitude drives acclimatisation far more than lunch pass height. Larger jumps are split with an intermediate camp.",
        },
        {
          num: "02",
          title: "Rest day every ~1,000 m",
          text: "Two nights in Namche (3,440 m) and two in Dingboche (4,410 m) allow adaptation before pushing above 4,900 m.",
        },
        {
          num: "03",
          title: "“Climb high, sleep low”",
          text: "Short morning ridge walks (+300–600 m above camp) stimulate adaptation without straining overnight recovery.",
          ember: true,
        },
      ],
      highPointsTitle: "KEY ROUTE HIGH POINTS",
      highPoints: [
        { label: "Everest Base Camp", alt: "5,364 m" },
        { label: "Kala Patthar (day hike)", alt: "5,644 m" },
        { label: "Thorong La Pass", alt: "5,416 m" },
        { label: "Annapurna Base Camp", alt: "4,130 m" },
        { label: "Kyanjin Ri (Langtang)", alt: "4,773 m" },
      ],
    },
    spo2: {
      eyebrow: "03 · Daily Monitoring Routine",
      title: "Five calm minutes every evening before tea.",
      subtitle:
        "Instead of asking “do you feel fine?” in front of a group, guides run a quiet, consistent check with every trekker individually.",
      steps: [
        {
          num: "1",
          title: "Warm finger SpO₂ + resting pulse",
          text: "Taken after 5 minutes sitting warmly inside the teahouse dining room to avoid cold-finger false lows.",
        },
        {
          num: "2",
          title: "4-item Lake Louise symptom score",
          text: "Headache, GI upset, fatigue/weakness, and dizziness — each scored 0 (none) to 3 (severe).",
        },
        {
          num: "3",
          title: "Personal trend check",
          text: "Guides track your own baseline change day-over-day rather than relying on one isolated oximeter number.",
        },
        {
          num: "4",
          title: "Ops & family check-in sync",
          text: "Digital portal summary and family-share preview require operating approval; paper trail log remains primary.",
          proposed: true,
        },
      ],
      logTitle: "Sample Evening Check-In Log",
      logSub: "Trekker #04 · EBC Classic · Illustrative data",
      logBadge: "Illustrative",
      columns: ["Day / Camp", "Alt", "SpO₂", "Pulse", "LLS", "Decision"],
      rows: [
        { day: "D2 · Namche", alt: "3,440 m", spo2: "91%", pulse: "74 bpm", lls: "0", decision: "Clear", tone: "ok" },
        { day: "D3 · Namche (Rest)", alt: "3,440 m", spo2: "93%", pulse: "68 bpm", lls: "0", decision: "Clear", tone: "ok" },
        { day: "D4 · Tengboche", alt: "3,860 m", spo2: "88%", pulse: "79 bpm", lls: "1", decision: "Monitor", tone: "pend" },
        { day: "D5 · Pangboche", alt: "3,930 m", spo2: "89%", pulse: "76 bpm", lls: "0", decision: "Clear", tone: "ok" },
        { day: "D6 · Dingboche", alt: "4,410 m", spo2: "84%", pulse: "86 bpm", lls: "2", decision: "Hydrate · Re-check", tone: "warn" },
        { day: "D7 · Dingboche (Rest)", alt: "4,410 m", spo2: "87%", pulse: "78 bpm", lls: "0", decision: "Cleared for D8", tone: "ok" },
      ],
      footnote:
        "Synthetic readings for illustration only. Pulse oximetry never diagnoses AMS on its own — guides pair numbers with symptoms, hydration, appetite, and walking coordination.",
    },
    rescue: {
      eyebrow: "04 · Emergency Rescue Chain",
      title: "Seven clear links from trailhead to family update.",
      subtitle:
        "If an emergency happens, nobody improvises a phone tree. Each link holds a named duty and a backup when cell signal or weather fails.",
      steps: [
        {
          num: "01 / 07",
          title: "Guide on Trail",
          text: "Runs red-flag check, starts descent or O₂ protocol, records SpO₂ & GPS coordinates.",
          backup: "Backup: Assistant guide escorts group",
        },
        {
          num: "02 / 07",
          title: "Satellite Messenger",
          text: "Two-way text & SOS beacon fired from dead zones with battery-backed location ping.",
          backup: "Backup: Lodge radio / downhill runner",
        },
        {
          num: "03 / 07",
          title: "Kathmandu Ops",
          text: "Duty officer logs incident, pulls uploaded policy PDF, checks live ceiling & valley weather.",
          backup: "Duty line:",
          placeholder: true,
        },
        {
          num: "04 / 07",
          title: "Helicopter Dispatch",
          text: "CAA-cleared charter operator tasked when visibility allows safe mountain landing.",
          backup: "Backup: Assisted ground / horse descent",
        },
        {
          num: "05 / 07",
          title: "Hospital Handover",
          text: "Ops meets helicopter or ambulance for transfer to altitude-experienced hospital in Kathmandu.",
          backup: "Facility:",
          placeholder: true,
        },
        {
          num: "06 / 07",
          title: "Insurer Coordination",
          text: "Submits incident log, SpO₂ record, and GPS track to support billing or claim review.",
          backup: "Insurer governs policy approval",
        },
        {
          num: "07 / 07",
          title: "Family Notified",
          text: "Nominated emergency contact briefed in English or Hebrew with verified status and next call time.",
          backup: "Live family share link",
          isFinal: true,
          proposed: true,
        },
      ],
      turnLabel: "Flight clears → valley handover",
      weatherRuleTitle: "Honest weather rule:",
      weatherRuleText:
        "Helicopters never fly into unsafe cloud or whiteout. Every Shalom Treks evacuation plan starts with ground descent capability — not blind faith in aircraft.",
      weatherRuleBadge: "No unverified SLA guarantees",
    },
    kitInsurance: {
      eyebrow: "05 · Equipment & Insurance",
      title: "What rides in our pack — and what rides on your policy.",
      subtitle:
        "Clear separation of responsibility so you know what Shalom Treks carries and what you must verify before flying to Kathmandu.",
      kitTitle: "First-Aid Kit & Safety Gear",
      kitSub: "Carried by lead guide · checked before departure",
      kitBadge: "Standardised",
      kitRows: [
        { title: "Dual pulse oximeters", desc: "Main + cold-weather spare battery pack", badge: "Every trek", tone: "ok" },
        { title: "Satellite messenger & SOS", desc: "Active subscription paired to Kathmandu Ops", badge: "Every trek", tone: "ok" },
        { title: "Portable oxygen / Gamow bag", desc: "Pre-positioned for high passes & expeditions; confirm per route", badge: "Route-dependent", tone: "pend" },
        { title: "Wound, blister & trauma kit", desc: "Sterile dressings, elastic wraps, shears, ORS packets", badge: "Every trek", tone: "ok" },
        { title: "Emergency warmth & shelter", desc: "Foil bivvy sacks, spare gloves, backup headlamp", badge: "Every trek", tone: "ok" },
      ],
      medDisclaimerTitle: "Medication disclaimer:",
      medDisclaimerText:
        "Guides are not doctors and do NOT prescribe, distribute, or adjust prescription altitude drugs (e.g. acetazolamide / dexamethasone). Consult a travel-medicine physician pre-trip and carry your own labelled prescription.",
      insTitle: "Travel Insurance Checklist",
      insPartnerLabel: "Recommended partner:",
      insBadge: "Mandatory",
      insChecks: [
        {
          id: "ins-1",
          title: "Trekking cover explicitly up to 6,000 m",
          desc: "Standard policies often cap at 3,000–4,000 m — too low for EBC (5,364 m), Kala Patthar (5,644 m), or Thorong La (5,416 m).",
          defaultChecked: true,
        },
        {
          id: "ins-2",
          title: "Emergency helicopter search & rescue",
          desc: "Confirm written cover with no restrictive USD 5,000 sub-limit on mountain air-evac.",
          defaultChecked: true,
        },
        {
          id: "ins-3",
          title: "Medical evacuation & hospitalisation",
          desc: "Covers Kathmandu emergency care and medically escorted repatriation home.",
          defaultChecked: true,
        },
        {
          id: "ins-4",
          title: "Direct billing vs. pay-and-claim clarified",
          desc: "Ask your insurer if they issue direct payment guarantees to Kathmandu hospitals & charter operators.",
          defaultChecked: true,
        },
        {
          id: "ins-5",
          title: "AMS, HACE & HAPE not excluded",
          desc: "Verify Acute Mountain Sickness is covered as an acute medical emergency.",
          defaultChecked: true,
        },
        {
          id: "ins-6",
          title: "Policy PDF + 24/7 phone uploaded before Lukla",
          desc: "Shared prior to departure so Kathmandu Ops can coordinate without delay.",
          defaultChecked: false,
        },
      ],
      insFooterNote: "Shalom Treks verifies policy exists — insurer governs claim decisions.",
    },
    luklaSolo: {
      luklaEyebrow: "06A · Khumbu Weather Reality",
      luklaTitle: "Lukla Flight & Weather Delay Protocol",
      luklaSub:
        "Tenzing-Hillary Airport (2,860 m) runs purely on visual flight rules. Mountain cloud holds are normal — here is our pre-agreed plan before you buy flights.",
      luklaSteps: [
        {
          title: "Peak-season Ramechhap diversion",
          text: "Mar–May & Oct–Nov flights often depart Manthali (4–5 hr pre-dawn drive). Shuttle logistics are briefed in advance.",
        },
        {
          title: "24–48 hr weather hold buffer",
          text: "Built-in spare day protects your return. Extra Kathmandu/Lukla nights are billed transparently at cost.",
        },
        {
          title: "Optional helicopter seat-share",
          text: "When fixed-wing holds clear only for choppers, we quote live seat-share cost upfront. Always optional, never pressured.",
        },
        {
          title: "Multi-day closure → route swap",
          text: "If Lukla stays closed 3+ days, we can pivot smoothly to road-access Langtang or Annapurna treks so your holiday isn't lost.",
        },
      ],
      luklaTip:
        "Flight booking rule of thumb: Leave at least 2 full buffer days in Kathmandu before your international flight home — more during late monsoon or early spring.",
      soloEyebrow: "06B · Solo & Women's Safety",
      soloTitle: "Respect, privacy & an independent line home.",
      soloSub:
        "Built around real concerns from solo trekkers and women walking Nepal for the first time — not vague slogans.",
      soloItems: [
        {
          title: "Private lockable room option",
          text: "Available on standard teahouse nights (pre-briefed if peak-season high camps require shared dorms).",
        },
        {
          title: "Named guide, video-met first",
          text: "No unvetted freelancer pairings. Meet your guide on a 15-min call before final balance.",
        },
        {
          title: "Female guide request matching",
          text: "Subject to verified staff roster availability; priority matching on request when booking early.",
          proposed: true,
        },
        {
          title: "Women-only group departures",
          text: "Planned seasonal departures — minimum group size and dates remain an open operating decision.",
          proposed: true,
        },
        {
          title: "Direct confidential ops escalation",
          text: "Zero-tolerance conduct policy. Reach Kathmandu Ops directly at any hour — bypassing the trail team if ever needed.",
        },
      ],
    },
    faq: {
      eyebrow: "07 · Straight Answers · No Email Wall",
      title: "The questions people hesitate to ask out loud.",
      subtitle:
        "Everything here is open without signup — because safety information should never be locked behind a lead form.",
      badge: "Free public guide",
      items: [
        {
          tag: "PACING",
          q: "“What if I'm the slowest hiker in the group?”",
          a: "The group moves at a conversation-friendly pace set by the slowest trekker. On departures of 5+ travellers, an assistant guide sweeps the rear so nobody ever walks alone trying to catch up.",
        },
        {
          tag: "MEDICATION",
          q: "“Should I take Diamox (acetazolamide)?”",
          a: "Only your physician or travel clinic can advise that. We never prescribe or hand out pills. If you carry prescribed medication, tell your guide upfront so morning checks account for it accurately.",
        },
        {
          tag: "INSURANCE",
          q: "“Does travel insurance automatically pay for a helicopter?”",
          a: "No. Standard policies exclude altitudes over 3,000–4,000 m or treat AMS differently. Only confirmed medical emergencies within your policy ceiling qualify — never non-medical convenience flights.",
        },
        {
          tag: "TURNING BACK",
          q: "“What happens if I have to descend before Base Camp?”",
          a: "Turning back is a smart decision, not a failure. Either your guide or assistant escorts you down to a safe camp while Kathmandu Ops coordinates lodge and flight changes calmly with you.",
        },
        {
          tag: "FAMILY UPDATES",
          q: "“How will my parents know I'm safe without cell signal?”",
          a: "Guides send scheduled status updates via lodge Wi-Fi or satellite check-in. An automated Family Share Link is under operating review so contacts can read evening logs privately.",
          proposedRef: true,
        },
        {
          tag: "CREDENTIALS",
          q: "“How do I verify my guide's licence before paying?”",
          a: "Every confirmed booking displays your guide's name and licence reference prior to departure. Until live staff documents are uploaded, licence IDs appear as [to supply].",
        },
      ],
      ctaTitle: "Still have a specific medical or route question?",
      ctaSub: "Talk directly to our Kathmandu planning desk in English or Hebrew — no obligation, no mailing list.",
      ctaWa: "Contact safety desk",
      ctaGuides: "Meet the guides",
    },
  },
  reviews: {
    metaTitle: "Verified Reviews Hub (Sample Showcase) | Shalom Treks",
    metaDescription:
      "Illustrative reviews hub showing persona filters, category scores, candid 3-star weather delay spotlight, and our 4-step review verification policy.",
    eyebrow: "Reviews Hub · Sample / Illustrative",
    title: "Real trails. Unedited voices.",
    subtitle:
      "Anonymous five-star blurbs pasted into a slider prove nothing. Our planned review policy links every entry to a completed booking, named route, month, and guide — including 3-star weather delays.",
    extTitle: "Check external platforms (once live links supplied)",
    extPlatforms: ["TripAdvisor", "Google Reviews", "Community Forum"],
    summaryTitle: "Rating summary",
    summaryBadge: "Sample / Illustrative",
    summaryBig: "4.86",
    summaryCount: "out of 5 · 474 illustrative treks",
    summaryBreakdown: "474 = 212 EBC · 168 ABC · 94 Langtang (sample distribution)",
    jump3Star: "Read candid 3-star spotlight",
    distRows: [
      { stars: "5 ★", pctWidth: 88.8, count: "421", pctText: "88.8%" },
      { stars: "4 ★", pctWidth: 8.9, count: "42", pctText: "8.9%" },
      { stars: "3 ★", pctWidth: 1.9, count: "9", pctText: "1.9%", cool: true },
      { stars: "2 ★", pctWidth: 0.8, count: "2", pctText: "0.4%", cool: true },
      { stars: "1 ★", pctWidth: 0, count: "0", pctText: "0.0%", cool: true },
    ],
    filterPersonaLabel: "People like me",
    filterTopicLabel: "Topic tags",
    sortLabel: "Sort by",
    resetLabel: "Reset filters",
    personas: [
      { id: "all", label: "All", count: 7 },
      { id: "first-trek", label: "First trek", count: 4 },
      { id: "50-plus", label: "50+", count: 2 },
      { id: "solo-women", label: "Solo women", count: 1 },
      { id: "israeli", label: "Israeli groups", count: 2 },
      { id: "families", label: "Families", count: 2 },
    ],
    topics: [
      { id: "all", label: "All topics" },
      { id: "safety", label: "Altitude & safety" },
      { id: "guide", label: "Guide" },
      { id: "kosher", label: "Food / Kosher" },
      { id: "pricing", label: "Price honesty" },
      { id: "porters", label: "Porters" },
      { id: "comfort", label: "Comfort" },
    ],
    sortOptions: [
      { id: "helpful", label: "Most helpful" },
      { id: "rating-low", label: "Lowest rating first (incl. 3★)" },
      { id: "rating-high", label: "Highest rating first" },
    ],
    sectionEyebrow: "Sample trip reports",
    sectionTitle: "Illustrative reviews tied to booking structure.",
    sampleFlag: "Sample / Illustrative entries · replaced by live reviews",
    showingPrefix: "Showing",
    emptyTitle: "No sample reviews match these filters.",
    emptyDesc: "Try clearing one filter or resetting both persona and topic chips.",
    ratingAriaTemplate: "{rating} out of 5 stars",
    ctaBannerAlt: "Himalayan ridgeline in dawn light",
    helpfulLabel: "Helpful",
    guidePrefix: "Guide:",
    items: [
      {
        id: "rev-dana",
        initials: "DL",
        avatarTone: "dawn",
        author: "Dana L., 52",
        locationDate: "Haifa · Oct 2026",
        rating: 5,
        verifiedRef: "Sample · EBC · ST-2026-0412",
        personas: ["50-plus", "first-trek"],
        topics: ["safety", "guide"],
        quote:
          "\"I was terrified of the altitude. Pemba checked my oxygen every night and added a rest day without making me feel slow.\"",
        body: "At Namche my SpO₂ dipped slightly and I slept badly. Nobody rushed me up the hill. We spent an extra morning resting, re-checked my Lake Louise score, and reached Kala Patthar sunrise calmly.",
        guideName: "Pemba S.",
        guideKey: "pemba",
        helpfulCount: 34,
        replyAuthor: "Anita M. · Operations",
        replyTime: "2 days later",
        replyText:
          "Thank you, Dana — listening to the Lake Louise score instead of the calendar is exactly why we build a spare day into every Khumbu itinerary.",
      },
      {
        id: "rev-maya",
        initials: "MK",
        avatarTone: "rhodo",
        author: "Maya K., 31",
        locationDate: "London · Apr 2026",
        rating: 5,
        verifiedRef: "Sample · ABC · ST-2026-0219",
        personas: ["solo-women"],
        topics: ["pricing", "porters", "guide"],
        quote:
          "\"The price really was the price. I compared four agencies and only one showed the porter wage before asking for my email.\"",
        body: "Trekking solo, I wanted to feel safe without paying a huge single supplement. Being paired with Sita on the Annapurna Sanctuary route gave me smart pacing and zero surprise bills at the end.",
        guideName: "Sita G.",
        guideKey: "sita",
        helpfulCount: 29,
        replyAuthor: "Bikash R. · Founder",
        replyTime: "1 day later",
        replyText:
          "Thanks Maya — publishing porter wages and tip guidance upfront keeps the whole trail healthier.",
      },
      {
        id: "rev-noa",
        initials: "NB",
        avatarTone: "blue",
        author: "Noa B., 23",
        locationDate: "Tel Aviv · Nov 2026",
        rating: 5,
        verifiedRef: "Sample · Langtang · ST-2026-0479",
        personas: ["israeli", "first-trek"],
        topics: ["kosher", "safety"],
        quote:
          "\"We had Shabbat-friendly pacing in Kyanjin Gompa, and my parents got evening check-ins when signal returned.\"",
        body: "Right after my service, four friends and I wanted a quieter trail than Everest. Ang D. spoke fluent Hebrew and checked our vegetarian kosher requests with every teahouse kitchen.",
        guideName: "Ang D.",
        guideKey: "ang",
        helpfulCount: 41,
        replyAuthor: "Yonatan K. · Israel Desk",
        replyTime: "18 hours later",
        replyText:
          "Toda Noa! Shabbat rest days at 3,870 m double as brilliant acclimatisation too.",
        proposedFeatureNote: "Proposed · Family Share concept referenced",
      },
      {
        id: "rev-david-ruth",
        initials: "DR",
        avatarTone: "glacier",
        author: "David & Ruth H., 56 & 54",
        locationDate: "Tel Aviv · Oct 2026",
        rating: 5,
        verifiedRef: "Sample · Poon Hill · ST-2026-0398",
        personas: ["50-plus", "families"],
        topics: ["comfort", "guide"],
        quote:
          "\"Private rooms where available, thick blankets, and zero pressure on the stone stairs. Our knees and pride both survived.\"",
        body: "We chose the optional private-room upgrade shown on the receipt. Ram knew which lodges had reliable solar hot showers and started early to beat the afternoon mist.",
        guideName: "Ram T.",
        guideKey: "ram",
        helpfulCount: 19,
        replyAuthor: "Pemba S. · Lead Guide",
        replyTime: "2 days later",
        replyText:
          "Ulleri's 3,200 stone steps defeat plenty of twenty-year-olds — slow and steady wins every time.",
      },
      {
        id: "rev-arjun",
        initials: "AP",
        avatarTone: "dawn",
        author: "Arjun P., 38",
        locationDate: "Bengaluru · Mar 2026",
        rating: 4,
        verifiedRef: "Sample · Mardi Himal · ST-2026-0144",
        personas: ["first-trek"],
        topics: ["pricing", "comfort"],
        quote:
          "\"Permits and logistics were spotless. One star off because teahouse Wi-Fi cards struggled above 3,500 m.\"",
        body: "Everything promised happened on time: ACAP, e-TIMS, guide briefing, and porter load limits verified at Kande. Power and Wi-Fi at High Camp were patchy — wish I'd packed a bigger battery bank.",
        guideName: "Ang D.",
        guideKey: "ang",
        helpfulCount: 22,
        replyAuthor: "Anita M. · Operations",
        replyTime: "14 hours later",
        replyText:
          "Fair catch, Arjun. We added an explicit signal & charging reality note to every High Camp itinerary row.",
      },
      {
        id: "rev-eli-tamar",
        initials: "ET",
        avatarTone: "rhodo",
        author: "Eli & Tamar S., 44",
        locationDate: "Jerusalem · Apr 2026",
        rating: 5,
        verifiedRef: "Sample · Langtang · ST-2026-0261",
        personas: ["families", "israeli"],
        topics: ["kosher", "porters"],
        quote:
          "\"Our teenagers actually put their phones away and played cards with our porter over ginger tea at Lama Hotel.\"",
        body: "Passover timing meant we needed honest clarity on simple meals and backup snacks. Bringing sealed staples from Kathmandu saved us, and our kids loved the valley heritage.",
        guideName: "Ram T.",
        guideKey: "ram",
        helpfulCount: 16,
        replyAuthor: "Yonatan K. · Israel Desk",
        replyTime: "1 day later",
        replyText:
          "Nothing beats ginger tea and cards after climbing through rhododendron forest.",
      },
      {
        id: "rev-jonathan",
        initials: "JR",
        avatarTone: "blue",
        author: "Jonathan R., 41",
        locationDate: "Manchester · Mar 2026",
        rating: 3,
        verifiedRef: "Sample · EBC · ST-2026-0188",
        personas: ["first-trek"],
        topics: ["comfort", "guide"],
        quote:
          "\"Lukla fog cost us two days, and Dingboche was far colder and simpler than I pictured.\"",
        body: "Pemba was calm and handled the airline queue chaos. Still, I booked only one buffer day before flying home and had to change my ticket when fog grounded Lukla for 36 hours. Rooms above 4,400 m were unheated.",
        guideName: "Pemba S.",
        guideKey: "pemba",
        helpfulCount: 48,
        replyAuthor: "Anita M. · Operations",
        replyTime: "19 hours later",
        replyText:
          "Thank you for writing this plainly. We added a loud 2-day Kathmandu buffer warning and realistic overnight lodge temperature notes.",
      },
    ],
    spotlight: {
      eyebrow: "Why we publish the tough ones",
      title: "The 3-star review spotlight.",
      subtitle:
        "If every review on an operator's site is glowing, you're reading marketing. Here is an illustrative mixed review — and the exact operational fixes it illustrates.",
      badge: "Sample / Illustrative · Uncompensated",
      ratingText: "3.0 / 5",
      refBadge: "Sample · EBC · ST-2026-0188",
      tags: ["First trek", "Weather delay", "Comfort", "Guide"],
      headline: "\"Lukla fog cost us two days, and Dingboche was far colder and simpler than I pictured.\"",
      body1:
        "Let's be fair to Pemba first: he was calm, checked my oxygen faithfully, and handled the airline counter chaos. Even so, I only booked a one-day buffer before my flight home from Kathmandu. When valley cloud grounded flights for 36 hours, moving my ticket was stressful.",
      body2:
        "Also, the Dingboche lodge rooms were clean, but unheated and around 2 °C inside at night. Brochure photos make high-altitude lodges look cosier than they really are above 4,400 m.",
      author: "Jonathan R., 41",
      authorMeta: "Manchester · Solo trekker · Illustrative sample",
      guideLabel: "Guide: Pemba S.",
      replyAuthor: "Anita M. · Head of Operations",
      replyRole: "Ops reply preview",
      replyTime: "19 hours later",
      replyIntro:
        "Lukla weather is outside our control, but preparing trekkers honestly for it is our job. Here is what changes when feedback like this lands:",
      changesHeading: "Concrete operational actions",
      changes: [
        {
          title: "2-day Kathmandu buffer warning added",
          desc: "Every Khumbu quote flags extra buffer days for Mar & Oct cloud windows.",
        },
        {
          title: "Realistic overnight lodge expectations",
          desc: "Clear cold-room notes and -10°C sleeping bag guidance above 4,000 m.",
        },
        {
          title: "Delay insurance callout at T-21",
          desc: "Highlights flight-delay coverage on our pre-trek insurance checklist.",
        },
      ],
      shippedBadge: "Sample workflow · 3 fixes illustrated",
      statsCards: [
        { label: "3-star sample rate", value: "9 / 474", badge: "1.9% illustrative" },
        { label: "2-star sample rate", value: "2 / 474", badge: "0.4% illustrative" },
        { label: "Named reply within 48 h", value: "100%", badge: "Proposed SLA", isProposed: true },
      ],
    },
    topicScores: {
      eyebrow: "Score by topic · Illustrative",
      title: "See where we excel — and where altitude bites.",
      subtitle:
        "Comfort scores naturally dip above 4,400 m on every Everest trek. Showing sub-scores side by side prevents false comparisons between hotels and alpine teahouses.",
      chips: ["474 illustrative reviews", "Topic-tagged structure"],
      rows: [
        { label: "Guide & leadership", score: "4.94", pct: 98.8 },
        { label: "Porter care & respect", score: "4.92", pct: 98.4 },
        { label: "Altitude & safety", score: "4.91", pct: 98.2 },
        { label: "Price honesty", score: "4.89", pct: 97.8 },
        { label: "Food & kosher prep", score: "4.78", pct: 95.6, ember: true },
        { label: "Teahouse comfort", sub: "Lower above 4,400 m", score: "4.52", pct: 90.4, ember: true },
      ],
    },
    verifyPolicy: {
      eyebrow: "Anti-fake review policy",
      title: "How we verify every review.",
      subtitle:
        "No open comment box where anyone can post five stars. Four steps stand between a completed mountain trek and a verified badge.",
      steps: [
        {
          step: "STEP 01 · POST-TREK",
          title: "Completed booking invite",
          desc: "48 hours after the final trail day, a unique review link goes only to the email on a completed booking reference.",
        },
        {
          step: "STEP 02 · METADATA LOCK",
          title: "Route & guide pinned",
          desc: "Route, departure month, and assigned guide attach automatically from the booking record.",
        },
        {
          step: "STEP 03 · NO CHERRY-PICKING",
          title: "1★ to 5★ published",
          desc: "Low ratings are never hidden. Only spam, personal medical info, or abusive content is moderated.",
        },
        {
          step: "STEP 04 · ACCOUNTABILITY",
          title: "Named reply & fix log",
          desc: "Operations replies under a real name and documents concrete improvements next to critiques.",
        },
      ],
      bannerText:
        "Automated post-trip verification & 48 h response SLA are Proposed workflows awaiting ops sign-off. External links: TripAdvisor [to supply] · Google [to supply].",
      bannerFlag: "Proposed SLA",
    },
    cta: {
      eyebrow: "Want to ask a tougher question?",
      title: "Meet your guide before you commit.",
      subtitle: "Explore our illustrative guide roster or inspect our credentials and complaints deadlines.",
      btnGuides: "Meet our guides",
      btnCreds: "Read credentials",
    },
  },
  honestPricing: {
    metaTitle: "Honest Pricing: Where Your Money Goes | Shalom Treks",
    metaDescription:
      "Interactive transparent trek cost ledger: EBC $1,890, ABC $1,140, Langtang $860 donut chart, porter wage commitment, low-quote comparison, tipping guide, and 14-day USD lock.",
    eyebrow: "Honest Pricing Ledger · Zero Email Wall",
    title: "Every dollar of your trek, accounted for.",
    subtitle:
      "Low headline quotes look cheaper until permits, Lukla flights, porter wages, and 36 mountain meals appear in Kathmandu. Inspect every line item upfront.",
    heroCtaLedger: "Inspect the breakdown",
    heroCtaBuilder: "Build a custom quote",
    heroCardTitle: "EBC Classic · All-in",
    heroCardBadge: "Illustrative",
    heroMinis: [
      { label: "Authoritative total", value: "$1,890", sub: "USD · per person" },
      { label: "Price lock window", value: "14 days", sub: "from written quote" },
      { label: "Deposit to reserve", value: "20%", sub: "$378 · $0 split fee" },
      { label: "Suggested tips", value: "~$150", sub: "guidance, not billed" },
    ],
    heroNote:
      "Figures below are illustrative sample breakdowns for planning clarity. Live quotes reflect exact dates, party size, and official permits.",
    breakdownEyebrow: "01 · Where your money goes",
    breakdownTitle: "An open-book receipt to the dollar.",
    daySplitBefore: "",
    daySplitAfter: "-day split",
    tabsAriaLabel: "Select trek pricing breakdown",
    donutAriaTemplate: "{title} cost breakdown donut chart",
    ctaBannerAlt: "Himalayan mountain trail at sunrise",
    accountedLabel: "100.0% accounted",
    allInLabel: "USD · All-in / person",
    summaryGroupsLabel: ["trail & permits", "safety & ops", "margin"],
    routes: [
      {
        id: "ebc",
        chipLabel: "EBC Classic · $1,890",
        ledgerTitle: "Everest Base Camp Classic · 14 days",
        ledgerSub: "Illustrative cost per trekker (2+ trekkers sharing)",
        refCode: "ST-LEDGER-EBC",
        totalUsd: 1890,
        days: 14,
        depositUsd: 378,
        tipGuideUsd: "~$150",
        trailPct: "86.8%",
        opsPct: "10.6%",
        marginPct: "2.6%",
        items: [
          { title: "Teahouses & Meals", desc: "12 mountain nights (twin-share) + 3 meals/day (~36 meals)", amountUsd: 684, pct: 36.2, color: "#0b1628" },
          { title: "Flights KTM ⇄ Lukla", desc: "Round-trip mountain flights + airport tax & luggage", amountUsd: 436, pct: 23.1, color: "#24476b" },
          { title: "Licensed Guide", desc: "14 days wage share, meals, lodging, flight & insurance", amountUsd: 280, pct: 14.8, color: "#4fc3e0" },
          { title: "Porter Wage, Insurance & Gear", desc: "1 porter per 2 trekkers · 20 kg cap · cold-weather allowance", amountUsd: 190, pct: 10.1, color: "#e8603c" },
          { title: "Safety, Oximeter & Comms", desc: "Daily SpO₂ checks, Lake Louise log, med kit & sat-messenger", amountUsd: 110, pct: 5.8, color: "#c2416b" },
          { title: "Ops & Local Support", desc: "Thamel briefing, rescue desk & Kathmandu airport transfers", amountUsd: 90, pct: 4.8, color: "#3a6690" },
          { title: "Permits", desc: "Sagarmatha National Park + Khumbu local municipality fee", amountUsd: 50, pct: 2.6, color: "#7fd6ec" },
          { title: "Margin / Contingency", desc: "Small reserve for currency swings & minor trail adjustments", amountUsd: 50, pct: 2.6, color: "#d6cfc4" },
        ],
        footNote: "Exact sum of all 8 itemized rows in authoritative USD.",
      },
      {
        id: "abc",
        chipLabel: "ABC · $1,140",
        ledgerTitle: "Annapurna Base Camp · 10 days",
        ledgerSub: "Illustrative cost per trekker (2+ trekkers sharing)",
        refCode: "ST-LEDGER-ABC",
        totalUsd: 1140,
        days: 10,
        depositUsd: 228,
        tipGuideUsd: "~$105",
        trailPct: "85.1%",
        opsPct: "11.4%",
        marginPct: "3.5%",
        items: [
          { title: "Teahouses & Meals", desc: "8 mountain nights (twin-share) + 3 meals/day (~24 meals)", amountUsd: 420, pct: 36.8, color: "#0b1628" },
          { title: "Road / Jeep Transfers (Pokhara ⇄ Trailhead)", desc: "Private jeep transfers + Kathmandu–Pokhara tourist coach/option", amountUsd: 145, pct: 12.7, color: "#24476b" },
          { title: "Licensed Guide", desc: "10 days wage share, meals, lodging & insurance", amountUsd: 210, pct: 18.4, color: "#4fc3e0" },
          { title: "Porter Wage, Insurance & Gear", desc: "1 porter per 2 trekkers · 20 kg cap · cold-weather allowance", amountUsd: 155, pct: 13.6, color: "#e8603c" },
          { title: "Safety, Oximeter & Comms", desc: "Daily SpO₂ checks, first-aid kit & ops check-in", amountUsd: 70, pct: 6.1, color: "#c2416b" },
          { title: "Ops & Local Support", desc: "Thamel/Pokhara briefing & logistics support", amountUsd: 60, pct: 5.3, color: "#3a6690" },
          { title: "Permits (ACAP + e-TIMS)", desc: "Annapurna Conservation Area Permit + agency e-TIMS filing", amountUsd: 40, pct: 3.5, color: "#7fd6ec" },
          { title: "Margin / Contingency", desc: "Operational reserve & minor route contingencies", amountUsd: 40, pct: 3.5, color: "#d6cfc4" },
        ],
        footNote: "No Lukla flight required — road and trailhead jeep keep costs predictable.",
      },
      {
        id: "langtang",
        chipLabel: "Langtang · $860",
        ledgerTitle: "Langtang Valley · 8 days",
        ledgerSub: "Illustrative cost per trekker (2+ trekkers sharing)",
        refCode: "ST-LEDGER-LNG",
        totalUsd: 860,
        days: 8,
        depositUsd: 172,
        tipGuideUsd: "~$85",
        trailPct: "83.7%",
        opsPct: "12.8%",
        marginPct: "3.5%",
        items: [
          { title: "Teahouses & Meals", desc: "6 mountain nights (twin-share) + 3 meals/day (~18 meals)", amountUsd: 300, pct: 34.9, color: "#0b1628" },
          { title: "Road Transfers (KTM ⇄ Syabrubesi)", desc: "Overland 4x4 jeep round-trip — zero domestic flights", amountUsd: 110, pct: 12.8, color: "#24476b" },
          { title: "Licensed Guide", desc: "8 days wage share, meals, lodging & insurance", amountUsd: 165, pct: 19.2, color: "#4fc3e0" },
          { title: "Porter Wage, Insurance & Gear", desc: "1 porter per 2 trekkers · 20 kg cap · cold-weather allowance", amountUsd: 105, pct: 12.2, color: "#e8603c" },
          { title: "Safety, Oximeter & Comms", desc: "Daily SpO₂ checks, first-aid kit & ops check-in", amountUsd: 60, pct: 7.0, color: "#c2416b" },
          { title: "Ops & Local Support", desc: "Thamel briefing, hotel coordination & valley support", amountUsd: 50, pct: 5.8, color: "#3a6690" },
          { title: "Permits (Langtang NP + e-TIMS)", desc: "National park entry + agency e-TIMS card", amountUsd: 40, pct: 4.7, color: "#7fd6ec" },
          { title: "Margin / Contingency", desc: "Operational reserve & road schedule cushion", amountUsd: 30, pct: 3.5, color: "#d6cfc4" },
        ],
        footNote: "Overland access makes Langtang immune to mountain flight delays.",
      },
    ],
    porterBand: {
      eyebrow: "02 · Porter welfare commitment",
      title: "Fair pay for the people who carry the hardest kilometres.",
      subtitle:
        "Cheap agency quotes squeeze porters first. We line-item porter wages, insurance, and cold-weather gear right on the quote.",
      tiles: [
        { title: "Published daily wage", desc: "Verified floor rate · never under-bid", placeholder: "[NPR/day to supply]" },
        { title: "20 kg max load rule", desc: "10 kg per trekker (1:2 ratio), weighed on a hanging scale at the trailhead." },
        { title: "Medical & rescue cover", desc: "Active accident & evacuation insurance policy filed before departure." },
        { title: "Cold-weather kit allowance", desc: "Insulated jacket, boots, gloves, UV sunglasses & sleeping bag." },
      ],
      cardEyebrow: "How $190 / trekker works",
      cardAuditFlag: "Annual audit · Proposed",
      cardAmount: "$380",
      cardSub: "funded per porter (14 days, 2 trekkers)",
      cardRows: [
        { label: "Daily wage × 14 days", value: "[NPR/day to supply]", placeholder: true },
        { label: "3 daily trail meals & porter lodging", value: "Included" },
        { label: "Lukla flight / approach transport", value: "Included" },
        { label: "Trek insurance policy", value: "Included" },
        { label: "Seasonal gear replacement allowance", value: "Included" },
      ],
      cardFoot: "Tips paid directly to porters on top of wages — tips never substitute for base pay.",
    },
    comparison: {
      eyebrow: "03 · Apples-to-apples comparison",
      title: "What typical low quotes leave out vs. all-in.",
      subtitle:
        "Generic comparison illustrating common omissions behind low headline quotes in Nepal — no competitor named.",
      colItem: "Line item (14-day EBC example)",
      colLow: "Typical low headline quote",
      colUs: "Shalom Treks all-in ($1,890)",
      rows: [
        { item: "Sagarmatha NP + Khumbu permits", low: "Often excluded (+~$50 in cash)", lowKind: "x", us: "Included & pre-filed ($50)", usKind: "ok" },
        { item: "Kathmandu ⇄ Lukla flights", low: "Marked \"extra\" (+$400–$460)", lowKind: "x", us: "Included with bag allowance ($436)", usKind: "ok" },
        { item: "Trail meals (3/day, ~36 meals)", low: "Self-paid (+$360–$480 on trail)", lowKind: "x", us: "Included with lodging ($684)", usKind: "ok" },
        { item: "Licensed guide (14 days)", low: "Sometimes freelancer, meals excluded", lowKind: "note", us: "Named licensed guide + expenses ($280)", usKind: "ok" },
        { item: "Porter (1:2) wage, insurance & kit", low: "Optional add-on (+$220–$320)", lowKind: "x", us: "Included with 20 kg cap ($190)", usKind: "ok" },
        { item: "Daily SpO₂ & Lake Louise log", low: "Not standard on budget quotes", lowKind: "x", us: "Included every evening", usKind: "ok" },
        { item: "First-aid kit & sat-messenger access", low: "Basic kit; sat-comms extra", lowKind: "note", us: "Included on group departure ($110 pool)", usKind: "ok" },
        { item: "Thamel briefing & airport transfers", low: "One-way or extra taxi charge", lowKind: "note", us: "Included inside ops line ($90)", usKind: "ok" },
        { item: "Lukla weather-delay coordination", low: "Rebooking left to trekker", lowKind: "note", us: "Active ops desk handles queue", usKind: "ok" },
        { item: "Suggested team tips", low: "Rarely disclosed before arrival", lowKind: "x", us: "Guidance shown (~$150), never billed", usKind: "note" },
      ],
      footTitle: "Illustrative out-of-pocket reality",
      footSub: "Before international flights, visa & insurance",
      footLowVal: "$990 teaser → ~$2,020–$2,300",
      footLowSub: "Low headline + excluded trail expenses",
      footUsVal: "$1,890 USD",
      footUsSub: "Every included line locked on your receipt",
      excludedTitle: "Not included in $1,890 (so there are zero surprises):",
      excludedBadge: "Paid directly by you",
      excludedItems: [
        "International flights",
        "Nepal tourist visa (~$30–$50)",
        "High-altitude travel insurance",
        "Teahouse hot showers, Wi-Fi & charging",
        "Alcohol, extra snacks & bottled water",
        "Private room upgrade (optional)",
        "Discretionary team tips (~$150 suggested)",
      ],
    },
    tipping: {
      eyebrow: "04 · Tipping guide (transparent, never silently billed)",
      title: "Tipping in Nepal, explained before you land.",
      subtitle:
        "Tips are discretionary thank-you gestures handed directly to your crew in envelopes at trek end — never silently added to invoices.",
      cards: [
        {
          role: "Licensed lead guide",
          rate: "$12–$15",
          unit: "/ day (group pool)",
          desc: "Shared across the group. For a pair on a 14-day EBC trek, roughly $85–$105 per trekker.",
          approx: "Approx. group envelope: $170–$210",
        },
        {
          role: "Assistant guide (groups 5+)",
          rate: "$8–$10",
          unit: "/ day (group pool)",
          desc: "Added on larger groups for front/back sweep. Split 5 ways: roughly $22–$28 per trekker.",
          approx: "Approx. group envelope: $112–$140",
        },
        {
          role: "Porter (1 per 2 trekkers)",
          rate: "$8–$10",
          unit: "/ day (per porter)",
          desc: "Split between two trekkers sharing one porter. For 14 days, roughly $55–$70 per trekker.",
          approx: "Approx. porter envelope: $112–$140",
        },
      ],
      note: "Suggested EBC tip budget per trekker (2-person pair): ~$150 total. Withdraw NPR in Kathmandu — Namche ATMs regularly run out of cash.",
      badge: "Always optional · Direct to crew",
    },
    lockFx: {
      lockEyebrow: "05 · 14-day price lock",
      lockRef: "Snapshot ST-...",
      lockTitle: "Take two weeks to decide — your price stays put.",
      lockText:
        "Written quotes freeze your authoritative USD total for 14 calendar days so you can verify licences and coordinate flights without fake countdown timers.",
      lockBadges: ["No countdown timers", "No surprise surcharges"],
      lockProposed: "Proposed terms",
      fxEyebrow: "Authoritative currency",
      fxBadge: "USD authoritative",
      fxTitle: "USD is the invoice. ILS is display-only.",
      fxText:
        "Every contract, receipt, and refund is anchored in USD minor units. We never invent or simulate live ILS/NPR exchange rates.",
      fxAuthLabel: "Authoritative trek price",
      fxAuthSub: "Locked on contract",
      fxAuthVal: "$1,890.00 USD",
      fxIlsLabel: "ILS display estimate",
      fxIlsSub: "Not applied at checkout",
      fxIlsPlaceholder: "[Live FX rate to supply]",
    },
    schedule: {
      eyebrow: "06 · Payment schedule",
      title: "Pick how you pace it. Same total.",
      subtitleNote: "Zero instalment fees · Deposit protection mechanism:",
      plans: [
        {
          id: "deposit",
          badge: "Most popular",
          title: "20% Deposit",
          desc: "Lock permits, guide, and departure seat. Remaining balance due prior to departure.",
          steps: [
            { label: "Today (Day 0) · 20%", amount: "$378" },
            { label: "Pre-departure balance · 80%", amount: "$1,512" },
          ],
          totalLabel: "Total USD",
          totalVal: "$1,890",
        },
        {
          id: "split",
          badge: "Proposed option",
          title: "3-Part Split",
          desc: "Spread planning costs across three scheduled milestones with zero surcharge.",
          steps: [
            { label: "Today (Day 0) · 20%", amount: "$378" },
            { label: "90 days prior · 40%", amount: "$756" },
            { label: "45 days prior · 40%", amount: "$756" },
          ],
          totalLabel: "Total USD",
          totalVal: "$1,890",
        },
        {
          id: "full",
          badge: "One receipt",
          title: "Pay in Full",
          desc: "Clear the entire authoritative USD invoice upfront in one transfer.",
          steps: [
            { label: "Today (Day 0) · 100%", amount: "$1,890" },
            { label: "Follow-up payments", amount: "$0" },
          ],
          totalLabel: "Total USD",
          totalVal: "$1,890",
        },
      ],
    },
    cta: {
      eyebrow: "No email required to price",
      title: "Want this receipt for your exact dates?",
      subtitle:
        "Add or remove private rooms, porter ratio, or extra days inside our Trip Builder and lock a 14-day USD snapshot.",
      btnBuilder: "Open Trip Builder",
      btnRules: "Read Nepal Trekking Rules",
    },
  },
  rules: {
    metaTitle: "Nepal Trekking Rules & Permits Explainer | Shalom Treks",
    metaDescription:
      "Plain-English guide to Nepal's 2023 mandatory guide rule, Khumbu vs ACAP+e-TIMS vs RAPs permits, 4-step e-TIMS flow, NMA peak deposits, and document checklist.",
    eyebrow: "Free Plain-English Guide · No Email Wall",
    title: "Nepal's trekking rules, explained without the jargon.",
    subtitle:
      "Mandatory licensed guides, Khumbu vs. e-TIMS, Restricted Area Permits, and refundable climbing deposits — translated clearly before you buy flights.",
    ctaBannerAlt: "Nepal Himalayan valley and trekking path",
    ctaPermits: "See permits by region",
    ctaChecklist: "Jump to document checklist",
    summaryTitle: "30-second summary",
    summaryBadge: "Desk-researched",
    summaryItems: [
      {
        num: "1",
        title: "Licensed guide required",
        text: "Mandatory since 2023 in most national parks & conservation areas via a registered agency.",
      },
      {
        num: "2",
        title: "Different valleys, different cards",
        text: "Everest (Khumbu) skips TIMS; Annapurna & Langtang use e-TIMS; Manaslu & Mustang require RAPs.",
      },
      {
        num: "3",
        title: "Rules shift — re-verified at T-30",
        text: "Local & federal fees update periodically. Treat posted figures as approximate planning guides.",
      },
    ],
    mandatory: {
      eyebrow: "01 · Core rule since 2023",
      badge: "In effect across most NTB parks",
      title: "Mandatory licensed guide via a registered agency.",
      body: "In April 2023, the Nepal Tourism Board ended unguided foreign trekking in most national parks and conservation areas. Foreign trekkers must hire a government-licensed guide through a registered Nepali agency (which issues e-TIMS). Khumbu Pasang Lhamu Rural Municipality administers its own local permit — always verify current checkpoint enforcement before flying to Lukla.",
      tiles: [
        {
          title: "Coming solo? Still welcome",
          text: "Hike alone with a 1:1 licensed guide — or join a small group departure to share guide costs.",
        },
        {
          title: "Built for rescue & safety",
          text: "Checkposts log registered guides so Kathmandu Ops and insurers know your trail location.",
        },
        {
          title: "Agency must be registered",
          text: "Freelancers without a licensed agency cannot legally issue e-TIMS or Restricted Area Permits.",
        },
      ],
      cardEyebrow: "What to check on Day 0",
      cardBadge: "Briefing",
      cardSub: "At your Thamel briefing or pre-trip video call, verify your guide's physical card matches:",
      cardTitle: "TREKKING GUIDE LICENCE",
      cardFieldLabel: "Licence number",
      cardPlaceholder: "[DoT / NATHM No.]",
      cardFoot: "Registered agency · valid renewal stamp",
      cardCta: "See how to verify us",
    },
    permitsTable: {
      eyebrow: "02 · Permits by region",
      title: "Which cards do you need for your valley?",
      subtitle:
        "Approximate official fees for foreign nationals are shown in NPR with rough USD guidance — always verify current government circulars.",
      badge: "Approx. guidelines · NPR + USD note",
      headers: ["Region", "Required permits", "TIMS / e-TIMS?", "Approx. official fees", "Min. group & guide"],
      rows: [
        {
          region: "Everest / Khumbu",
          routes: "EBC · Gokyo · Three Passes",
          permits: "Sagarmatha National Park entry + Khumbu Pasang Lhamu Rural Municipality permit",
          timsBadge: "Not required",
          timsTone: "pend",
          timsNote: "Local permit replaces TIMS",
          fees: "NPR 3,000 + NPR 3,000",
          feesNote: "Approx. ~$45–$50 USD combined · local fee periodically revised",
          minGroup: "1 trekker OK",
          minNote: "Licensed guide via registered agency advised / regulated",
        },
        {
          region: "Annapurna",
          routes: "ABC · Circuit · Poon Hill",
          permits: "ACAP (Annapurna Conservation Area Permit) + e-TIMS",
          timsBadge: "e-TIMS required",
          timsTone: "ok",
          timsNote: "Issued via registered agency",
          fees: "NPR 3,000 + NPR 2,000",
          feesNote: "Approx. ~$37–$40 USD combined",
          minGroup: "1 trekker OK",
          minNote: "Mandatory licensed guide via registered agency",
        },
        {
          region: "Langtang",
          routes: "Valley · Kyanjin Ri · Gosaikunda",
          permits: "Langtang National Park entry + e-TIMS",
          timsBadge: "e-TIMS required",
          timsTone: "ok",
          timsNote: "Issued via registered agency",
          fees: "NPR 3,000 + NPR 2,000",
          feesNote: "Approx. ~$37–$40 USD combined (checked at Dhunche)",
          minGroup: "1 trekker OK",
          minNote: "Mandatory licensed guide via registered agency",
        },
        {
          region: "Manaslu",
          routes: "Restricted Area · Larke La",
          permits: "Manaslu RAP + MCAP + ACAP (south exit)",
          timsBadge: "Not used",
          timsTone: "pend",
          timsNote: "RAP replaces e-TIMS",
          fees: "RAP ~$75–$100 / wk",
          feesNote: "Seasonal + MCAP NPR 3,000 + ACAP NPR 3,000 (approx.)",
          minGroup: "Min. 2 trekkers",
          minNote: "Registered agency + licensed guide strictly mandatory",
          restricted: true,
        },
        {
          region: "Upper Mustang",
          routes: "Restricted Area · Lo Manthang",
          permits: "Upper Mustang RAP + ACAP",
          timsBadge: "Not used",
          timsTone: "pend",
          timsNote: "RAP replaces e-TIMS",
          fees: "RAP ~$500 / 10 days",
          feesNote: "+$50/extra day guideline + ACAP NPR 3,000",
          minGroup: "Min. 2 trekkers",
          minNote: "Registered agency + licensed guide strictly mandatory",
          restricted: true,
        },
      ],
      footLeft: "SAARC nationals pay reduced park entry rates. USD values are planning approximations (not live FX). Verify current circulars:",
      footPlaceholder: "[Official NTB / DoI link to supply]",
      footRightBadge: "Quotes include standard park & e-TIMS fees",
    },
    etims: {
      eyebrow: "03 · How e-TIMS works",
      title: "Digital permits, explained in four steps.",
      subtitle:
        "You never stand in a Kathmandu office queue yourself. Here is how your electronic permit travels from your booking to the trailhead checkpost.",
      steps: [
        {
          num: "STEP 01 · T-30 DAYS",
          title: "Submit documents once",
          text: "Provide passport bio-page scan, digital headshot, insurance PDF, and emergency contact.",
        },
        {
          num: "STEP 02 · AGENCY DESK",
          title: "We register the manifest",
          text: "Our licensed desk logs your itinerary dates, guide licence ID, and agency credentials.",
        },
        {
          num: "STEP 03 · QR ISSUED",
          title: "Digital + backup print",
          text: "Your QR-coded e-TIMS pass is generated and handed over as a laminated backup card at briefing.",
        },
        {
          num: "STEP 04 · TRAILHEAD",
          title: "Quick QR checkpost scan",
          text: "Checkposts scan your pass entering and exiting valleys like Syabrubesi, Besisahar, or Nayapul.",
        },
      ],
    },
    peaks: {
      eyebrow: "04 · Peak climbing rules",
      title: "Refundable garbage deposits by summit height.",
      subtitle:
        "Standard teahouse trekking routes do NOT require these — only NMA/DoT climbing peaks do. Deposits guarantee waste is carried back down.",
      badge: "Separate from royalty fees",
      headers: ["Peak category", "Representative peaks", "Approx. deposit (USD)", "Authority", "Clearance note"],
      rows: [
        { category: "NMA Trekking Peaks (< 6,500 m)", peaks: "Island Peak, Mera Peak, Lobuche East", deposit: "~$500", authority: "NMA", note: "Refundable post-climb" },
        { category: "6,501 – 7,000 m Expeditions", peaks: "Baruntse, Putha Hiunchuli class", deposit: "~$1,000", authority: "DoT", note: "Liaison / waste check" },
        { category: "7,001 – 8,000 m & Ama Dablam", peaks: "Ama Dablam (6,812 m), Himlung tier", deposit: "~$2,000", authority: "DoT", note: "SPCC / DoT sign-off", ember: true },
        { category: "Other 8,000 m Peaks", peaks: "Manaslu, Cho Oyu, Annapurna I", deposit: "~$3,000", authority: "DoT", note: "Formal handover log", ember: true },
        { category: "Mt. Everest (8,849 m)", peaks: "South Col / Nepal side", deposit: "~$4,000", authority: "DoT", note: "8 kg/climber rule", ember: true },
      ],
      footnote:
        "Approximate official guidelines per permit/team, separate from seasonal climbing royalties. Verify current NMA/DoT figures prior to booking.",
    },
    checklist: {
      eyebrow: "05 · Pack your paperwork",
      title: "Required documents checklist.",
      subtitle:
        "Check off what you have ready so Tribhuvan immigration and trailhead permits go smoothly.",
      progressLabel: "Document readiness",
      progressCountLabel: "ready",
      progressHint: "Ticks remain local in this browser session.",
      items: [
        {
          id: "doc-1",
          title: "Passport valid 6+ months beyond exit",
          desc: "Include at least 2 blank pages for the Nepal visa sticker and stamps.",
          badge: "Required",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-2",
          title: "Passport photos (digital + printed)",
          desc: "Bring 2–4 printed 35 × 45 mm photos plus one digital JPG for e-TIMS and local permits.",
          badge: "Required",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-3",
          title: "Nepal tourist visa (15 / 30 / 90 days)",
          desc: "Available on arrival at KTM airport or pre-filled via the official immigration portal.",
          badge: "Required",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-4",
          title: "High-altitude travel insurance PDF",
          desc: "Must cover trekking up to route max elevation (e.g. 5,644 m+ for Kala Patthar) and helicopter evacuation.",
          badge: "Action needed",
          tone: "warn",
          defaultDone: false,
        },
        {
          id: "doc-5",
          title: "Emergency contact & medical note",
          desc: "Next-of-kin WhatsApp contact, allergies, and altitude history shared only with guide & ops.",
          badge: "T-21 days",
          tone: "pend",
          defaultDone: false,
        },
      ],
    },
    timeline: {
      eyebrow: "06 · Rule changes (2019–present)",
      title: "How Nepal trekking rules evolved.",
      note: "Summary of publicly reported changes · verify official gazettes",
      items: [
        { year: "2019", title: "Khumbu local card", desc: "Khumbu Pasang Lhamu Rural Municipality introduces local permit instead of TIMS." },
        { year: "2020–21", title: "Digital reset", desc: "Pandemic pause accelerates digital permit concepts & insurance checks." },
        { year: "APR 2023", title: "Guide mandate", desc: "NTB mandates licensed guides via registered agencies across most parks." },
        { year: "2024", title: "e-TIMS widens", desc: "QR-based e-TIMS issued via agencies; Khumbu updates local permit separately." },
        { year: "2025", title: "Peak & waste updates", desc: "Stricter climbing waste checks and announced royalty adjustments." },
        { year: "NOW", title: "Verify at T-30", desc: "Regulations evolve; we re-confirm permit rules before you fly.", isNow: true },
      ],
    },
    faq: {
      eyebrow: "07 · Regulatory FAQ",
      title: "Plain answers to the grey areas.",
      subtitle: "Forum threads often cite five-year-old rules. Click any question below for current clarity.",
      cta: "Ask a compliance question",
      items: [
        {
          q: "Can I still travel solo in Nepal if I'm experienced?",
          a: "Yes — you simply cannot enter most NTB-managed parks completely unguided. Book a private 1:1 licensed guide on your own dates or join a small group departure to share guide costs. Confirm current Everest checkpoint enforcement before flying.",
        },
        {
          q: "Do you need to hold my physical passport for permits?",
          a: "For Everest, Annapurna, and Langtang, a clear scan is sufficient — your passport stays with you. Only Restricted Area Permits (like Manaslu or Upper Mustang) may require physical Immigration verification, returned same day with a receipt.",
        },
        {
          q: "Why doesn't Everest Base Camp require an e-TIMS card?",
          a: "Khumbu Pasang Lhamu Rural Municipality operates its own local area permit alongside Sagarmatha National Park entry instead of the NTB/TAAN e-TIMS card.",
        },
        {
          q: "Can I hike Manaslu or Upper Mustang as a single foreigner?",
          a: "No. Nepal Department of Immigration Restricted Area Permits require a minimum of two foreign trekkers traveling together with a licensed guide through a registered agency.",
        },
        {
          q: "How does the refundable peak garbage deposit work?",
          a: "For NMA/DoT climbing peaks (not regular teahouse treks), teams deposit ~$500–$4,000 USD depending on altitude tier, refunded after SPCC/DoT/NMA confirms required waste returned from base camp.",
        },
        {
          q: "What if Nepal raises a permit fee after I pay my deposit?",
          a: "Government tax or park-entry revisions enacted externally after quoting are passed through strictly at official cost with the government receipt.",
        },
      ],
    },
    ctaBanner: {
      eyebrow: "Zero government office queues",
      title: "We file every permit before you land in Kathmandu.",
      subtitle:
        "Submit your documents once ahead of arrival. Our Thamel desk handles NTB, park, and municipality permits so your first morning is masala tea and a calm gear check.",
      btnTrips: "Browse Treks",
      btnContact: "Ask Kathmandu Ops",
    },
  },
  impact: {
    metaTitle: "Impact & Porter Welfare Charter | Shalom Treks",
    metaDescription:
      "Five trailhead porter welfare standards (20 kg max load, fair daily wage, rescue cover, cold-weather kit, equal dining), Leave No Trace pledges, and Proposed community projects.",
    eyebrow: "Impact & Porter Welfare Charter",
    title: "Leave footprints only. Lift the people who carry the trail.",
    subtitle:
      "Every trekking site claims to be ethical. Here are the measurable load caps, wage benchmarks, gear rules, and trail waste pledges we commit to — plus transparent flags wherever data is illustrative or still proposed.",
    chips: ["Max load: 20 kg / porter", "10 kg duffel / trekker", "Equal lodge meals", "Audit: pending"],
    glanceTitle: "Status of this charter",
    glanceBadge: "v1 · Transparent",
    glanceRows: [
      { label: "Operating standard", value: "20 kg cap · 1:2", kind: "mono" },
      { label: "Annual audited metrics", value: "Illustrative", kind: "warn" },
      { label: "Community projects", value: "Proposed", kind: "proposed" },
      { label: "Wage & insurer docs", value: "[to supply]", kind: "placeholder" },
    ],
    standards: {
      eyebrow: "Porter welfare standards",
      title: "Five rules enforced at the trailhead, not just in brochures.",
      subtitle:
        "Porters make high-altitude trekking possible. Treating them fairly is built into the quote — never a surprise add-on in Kathmandu.",
      badge: "Shown inside every price receipt",
      cards: [
        {
          num: "STANDARD 01",
          title: "Max load cap: 20 kg total",
          desc: "One porter carries for at most two trekkers (10 kg per duffel). Bags are paired and weighed on a hanging scale at Lukla, Syabrubesi, or Nayapul.",
          kind: "weight",
        },
        {
          num: "STANDARD 02",
          title: "Fair daily wage benchmark",
          desc: "Wages are set above Nepal union minimums and paid directly — never reduced by expected tips. Trekker tip guidelines stay separate and optional.",
          kind: "wage",
        },
        {
          num: "STANDARD 03",
          title: "Medical & altitude insurance",
          desc: "Every porter must hold active injury, medical, and high-altitude evacuation insurance covering the highest elevation of the assigned route.",
          kind: "insurance",
        },
        {
          num: "STANDARD 04",
          title: "Proper boots, jacket & shelter gear",
          desc: "Pre-trip gear check verifies insulated jacket, wind/snow shell, sturdy boots, UV sunglasses, gloves, and seasonal sleeping bag.",
          kind: "gear",
          badges: ["Wind & snow shell", "UV eye protection", "Boots checked"],
        },
        {
          num: "STANDARD 05",
          title: "Equal teahouse dining & warm beds",
          desc: "Porters receive three full hot meals per day and sleep inside heated teahouse lodge rooms — never unheated hallways or damp sheds.",
          kind: "dining",
          badges: ["3 hot meals daily", "Proper lodge bed", "Included in quote"],
        },
      ],
      weightLegendOur: "Shalom Treks cap (10 + 10 kg)",
      weightMax: "20 kg MAX",
      weightLegendBad: "Overload practice seen elsewhere",
      weightBadVal: "30–35 kg ✕",
      wageLabel: "Daily base rate (NPR)",
      wageTransparencyLabel: "Pay transparency",
      wageTransparencyVal: "Shown on quote",
      insPartnerLabel: "Insurance partner",
      insPolicyLabel: "Policy prefix",
      auditEyebrow: "How we verify it",
      auditTitle: "Say something if it ever slips.",
      auditDesc:
        "Watch the scale check at the trailhead, ask our guide if anything feels off, and flag any concern confidentially to Kathmandu Ops.",
      auditRows: [
        { label: "Trailhead scale check", value: "Ops log" },
        { label: "End-of-season porter review", value: "Anonymous" },
        { label: "Escalation contact", value: "[to supply]", placeholder: true },
      ],
    },
    kpis: {
      eyebrow: "Annual reporting framework",
      title: "Illustrative impact metrics",
      badge: "Unaudited placeholders",
      bannerTitle: "Strictly illustrative until an audited report is published.",
      bannerText:
        "These figures preview the metric format we plan to publish after a completed audited trekking year — they must not be quoted as verified totals today.",
      bannerPlaceholder: "[Annual audit · Proposed]",
      cards: [
        { label: "Hard load cap", value: "20 kg", sub: "Operational rule (max 10 kg per trekker)" },
        { label: "Porter ratio target", value: "1 : 2", sub: "One porter shared by two trekkers" },
        { label: "PET bottles avoided / yr", value: "~4,200", sub: "Not audited · Illustrative preview", tag: "illustrative" },
        { label: "Insured porter target", value: "100%", sub: "Audit pending", tag: "placeholder" },
      ],
      scopeTitle: "What a published annual report will disclose",
      scopeText:
        "Anonymous wage ledger range, gear replacement spend, trailhead weight-check exceptions, evacuation log count, and bottle-reduction methodology.",
      scopeReviewerLabel: "Independent reviewer:",
      scopeReviewerPlaceholder: "[Auditor to supply]",
    },
    lnt: {
      photoEyebrow: "Trail pledge · No empty slogans",
      photoTitle: "Refill over single-use plastic in Khumbu, Annapurna & Langtang.",
      photoSub:
        "We state carbon limits plainly too — domestic Lukla flights carry emissions we do not mask with vague offset badges.",
      photoAlt: "High mountain trekking valley in Nepal",
      eyebrow: "Leave No Trace & plastic reduction",
      title: "Pack it in. Filter the water. Pack it out.",
      subtitle:
        "High valleys have limited recycling and no municipal landfill trucks. Cutting single-use plastic bottles is the simplest high-impact habit on any trek.",
      pledges: [
        {
          title: "Reusable filter bottles & safe refills",
          text: "Pair a 1 L wide-mouth bottle with filter gear or purification tablets plus boiled lodge water — avoiding dozens of 1 L PET bottles per trekker.",
        },
        {
          title: "Pack-in, pack-out dry waste pouch",
          text: "Snack wrappers, blister foils, wet wipes, and dead batteries leave the mountain with you back to Kathmandu collection points.",
        },
        {
          title: "Stay on trail & respect local energy",
          text: "Stick to stone switchbacks to prevent erosion, support family teahouses, and keep hot showers brief above tree line where solar/gas are scarce.",
        },
        {
          title: "Honest about flights & footprint",
          text: "We never claim \"carbon neutral trekking\". Overland Langtang offers a road-access route with zero domestic flights.",
        },
      ],
      swaps: [
        { step: "STEP 01 · SKIP", title: "Single-use PET bottles", desc: "Avoid buying 1 L plastic water bottles at high villages." },
        { step: "STEP 02 · PACK", title: "1 L bottle + filter / tabs", desc: "Plus one ziplock dry pouch for wrappers and batteries." },
        { step: "STEP 03 · REFILL", title: "Safe stations & boiled tea", desc: "Use lodge boiled water or safe community refill taps." },
        { step: "STEP 04 · RETURN", title: "Waste down to Kathmandu", desc: "Carry batteries and foil packets back to the valley." },
      ],
    },
    community: {
      eyebrow: "Community projects · Proposed",
      title: "What we want to co-fund — once partners are confirmed.",
      subtitle:
        "No funds are collected or promised under these concepts until signed partner agreements, governance rules, and receipts are ready to publish.",
      cards: [
        {
          code: "CONCEPT 01",
          title: "Off-season porter training & WFR grants",
          desc: "Proposed monsoon/winter scholarships helping experienced porters progress into licensed assistant guides through Wilderness First Aid and language classes.",
          partnerLabel: "[Partner to confirm]",
          statusLabel: "Not yet open",
        },
        {
          code: "CONCEPT 02",
          title: "Safe water refill & battery bins",
          desc: "Proposed co-funding for filtered drinking-water refill taps and marked battery return boxes at quieter trailhead lodges.",
          partnerLabel: "[Partner to confirm]",
          statusLabel: "Not yet open",
        },
        {
          code: "CONCEPT 03",
          title: "Valley school books & winter coats",
          desc: "Proposed optional post-trip contribution paired with public annual receipts — strictly separated from core trek pricing.",
          partnerLabel: "[Partner to confirm]",
          statusLabel: "Not yet open",
        },
      ],
    },
    links: {
      eyebrow: "Go deeper into the proof",
      title: "Verify the money. Verify the paperwork.",
      subtitle: "Impact means nothing without open pricing and real registration behind it.",
      pricingBadge: "Honest Pricing",
      pricingMonoTag: "PRICE RECEIPT",
      pricingTitle: "Where your money actually goes",
      pricingDesc:
        "Inspect line-by-line receipts for guide wages, porter wages, permits, flights, teahouse nights, and suggested tip guidance.",
      pricingSampleLabel: "Sample porter line (EBC 14 days, 1:2)",
      pricingSampleVal: "$190 / trekker",
      pricingCta: "Explore Honest Pricing",
      credBadge: "Credentials",
      credMonoTag: "LEGAL & OFFICE",
      credTitle: "Licences, associations & Kathmandu office",
      credDesc:
        "Review our government registration placeholders, TAAN status, Thamel office walk-in details, and 6-step self-verification checklist.",
      credCta: "Explore Trust & Credentials",
    },
  },
  guidesDir: {
    eyebrow: "Meet the Guides Directory",
    title: "The people who know every switchback.",
    subtitle:
      "Filter illustrative guide profiles by region, language, experience, and certification — then inspect full credentials and sample departures.",
    stats: [
      { value: "11 yrs", label: "avg. years guiding*" },
      { value: "100%", label: "first-aid trained*" },
      { value: "3", label: "Hebrew-capable*" },
      { value: "1", label: "female guide*" },
    ],
    statsNote: "*Illustrative roster metrics until verified staff data is supplied.",
    disclaimerText:
      "Illustrative staff roster: All guide names, portraits, trek counts, ratings, and licence slots below are illustrative placeholders until verified Shalom Treks staff profiles are supplied.",
    disclaimerBadge: "Placeholder Data",
    filterRegion: "Region",
    filterLang: "Language",
    filterExp: "Experience & Match",
    filterCert: "Certification",
    allRegions: "All regions",
    allLangs: "Any language",
    allCerts: "All certs",
    expAll: "All experience",
    expFemale: "Female guides",
    exp5Plus: "5+ years",
    exp10Plus: "10+ years",
    showingTemplate: "Showing {shown} of {total} illustrative guide profiles",
    emptyTitle: "No guide profiles match this combination.",
    emptyDesc: "Reset one or more filters to view all illustrative Shalom Treks guide profiles.",
    resetBtn: "Reset filters",
    heroAltPemba: "Illustrative portrait of lead trekking guide Pemba S.",
    heroAltSita: "Illustrative portrait of female trekking guide Sita G.",
    heroAltTrail: "Himalayan trekking ridge at dawn",
    impactBannerAlt: "Himalayan trailhead porters and mountain valley",
    sortLabel: "Sort:",
    sortOptions: [
      { id: "exp", label: "Experience (high–low)" },
      { id: "treks", label: "Treks led (high–low)" },
      { id: "alt", label: "Max elevation (high–low)" },
    ],
    yearsShort: "yrs",
    treksLedLabel: "Treks led",
    maxAltLabel: "Max regular",
    expLabel: "Experience",
    licenceIdLabel: "Licence ID",
    viewProfileBtn: "View profile",
    callBtn: "Contact desk",
    hireEyebrow: "How We Hire, Train & Retain",
    hireTitle: "No hand-off to a stranger at Tribhuvan arrivals.",
    hireSub: "Four operating rules designed so experienced mountain professionals stay season after season.",
    hireBadge: "Staffing terms confirmed pre-launch",
    hireSteps: [
      {
        step: "STEP 01",
        title: "No unvetted freelancers",
        desc: "Every lead guide holds DoT / NMA licensing, trail references, and an internal safety review before guiding.",
      },
      {
        step: "STEP 02",
        title: "WFR & altitude refreshers",
        desc: "Wilderness First Responder recertification, AMS decision drills, oximeter checks, and SOS practice.",
      },
      {
        step: "STEP 03",
        title: "Fair pay & retention",
        desc: "Transparent daily wages above local minimums, accident insurance, and cold-weather kit allowance.",
      },
      {
        step: "STEP 04",
        title: "Direct pre-trip comms",
        desc: "Speak directly with your assigned guide on a video call or briefing before final balance.",
      },
    ],
    impactEyebrow: "Porter Welfare & Impact",
    impactTitle: "No trek runs on one pair of boots.",
    impactDesc:
      "Guides lead the route — porters carry the duffel and keep the mountain moving. Inspect how 20 kg load caps, wages, and insurance appear on every quote.",
    impactChips: ["Max load: 20 kg / porter", "Porter wage & insurance itemised", "Community fund: Proposed"],
    impactCta: "Read Porter Welfare & Impact",
    impactPricingCta: "See Honest Pricing",
    profile: {
      backLink: "All guides · Meet the Guides Directory",
      illustrativeBadge: "Illustrative Profile · Placeholder",
      licencePlaceholder: "[Licence No. to supply]",
      reviewsSampleNote: "sample reviews*",
      statsYears: "Guiding experience",
      statsTreks: "Treks led (sample)",
      statsMaxAlt: "Highest regular point",
      statsRegions: "Regions guided",
      philosophyEyebrow: "Mountain Philosophy",
      videoEyebrow: "Video Introduction",
      videoBadge: "EN / עברית subtitles",
      videoAudio: "Preview placeholder",
      videoAlt: "Himalayan valley trail background for guide video introduction",
      videoPlayAria: "Preview video introduction placeholder",
      certsEyebrow: "Verified Credentials",
      certsTitle: "Certifications & Training",
      certsPlaceholder: "All IDs & dates illustrative",
      certsHeaders: ["Certification", "Issuing Body", "Licence / Ref.", "Expiry / Refresh", "Status"],
      certsFoot: "*Illustrative placeholder statuses. On live bookings, scanned certificate references appear before departure.",
      departuresEyebrow: "2027–2028 Schedule",
      departuresTitle: "Sample Upcoming Departures",
      departuresSub: "Illustrative seat counts · no countdown timers",
      departuresSeatNote: "Sample departure preview only — request custom dates via Enquiry or Trip Builder.",
      departuresBtn: "View route",
      reviewsEyebrow: "Sample Traveller Feedback",
      reviewsTitle: "Illustrative stories from this route",
      reviewsAll: "All",
      reviewsFirst: "First trek",
      reviewsIsraeli: "Israeli",
      reviewsSolo: "Solo",
      sidebarReply: "Kathmandu Desk replies < 2 hrs",
      sidebarNotice: "Illustrative profile: Live guide calendar slots and WhatsApp routing activate once verified staff profiles are supplied.",
      sidebarSlotLabel: "15-min free call preference",
      sidebarHoldBtn: "Enquire about this guide",
      sidebarWaBtn: "WhatsApp intro message",
      sidebarChecks: [
        "Free consultation — no deposit required",
        "English or Hebrew briefing support",
        "Direct assignment transparency",
      ],
      sidebarOtherRegion: "Prefer another region?",
      sidebarAllGuides: "See all guides",
      slots: [
        { id: "gslot-1", day: "Sun / Tue", time: "10:00 IST / 13:45 NPT" },
        { id: "gslot-2", day: "Tue", time: "17:30 IST / 21:15 NPT" },
        { id: "gslot-3", day: "Wed", time: "09:30 IST / 13:15 NPT" },
        { id: "gslot-4", day: "Thu", time: "16:00 IST / 19:45 NPT" },
      ],
    },
  },
};

const he: TrustPagesCopy = {
  badges: {
    proposed: "מוצע",
    openDecision: "החלטה פתוחה",
    illustrative: "להמחשה",
    sample: "לדוגמה",
    placeholder: "שומר מקום",
    toSupply: "[לאספקה]",
    partnerToSupply: "[שותף לאספקה]",
  },
  about: {
    metaTitle: "אמון, רישיונות ומורשת | שלום טרקס",
    metaDescription:
      "בדיקת פרטי הרישוי העתידיים של שלום טרקס, משרד טאמל בקטמנדו, מעמד הגנת המקדמות, כללי ביטוח חילוץ ואמנת טיפול בתלונות.",
    eyebrow: "אמון והסמכות",
    title: "אל תסתפקו במילה שלנו.",
    titleEm: "תבדקו אותנו.",
    subtitle:
      "מאז 2023 כל מטייל זר ברוב הפארקים הלאומיים בנפאל נדרש למדריך מוסמך דרך סוכנות רשומה. כאן מוצגים כל שדות הרישוי, בעלי התפקידים והנהלים — עם קישורים לבדיקה עצמאית.",
    ctaCheck: "התחילו בדיקת 6 שלבים",
    ctaOffice: "בקרו במשרד בטאמל",
    glanceEyebrow: "במבט אחד",
    glanceBadge: "6 רשומות",
    glanceRows: [
      {
        title: "רישיון סוכנות טרקים (DoT)",
        subtitle: "משרד התיירות הנפאלי",
        placeholder: "[לאספקה]",
      },
      {
        title: "רישום חברה (OCR)",
        subtitle: "רשם החברות בנפאל",
        placeholder: "[לאספקה]",
      },
      {
        title: "רישום מס PAN / VAT",
        subtitle: "רשות המסים הנפאלית",
        placeholder: "[לאספקה]",
      },
      {
        title: "חברות באיגודים",
        subtitle: "TAAN, NMA, NTB (אם קיים)",
        placeholder: "[לאספקה]",
      },
    ],
    glanceFoot:
      "מספרי רישוי רשמיים יפורסמו כאן רק לאחר העלאה ואימות של המסמכים המקוריים על ידי צוות הציות.",
    jumpLinks: [
      { id: "licences", num: "01", label: "רישיונות" },
      { id: "office", num: "02", label: "משרד" },
      { id: "people", num: "03", label: "צוות" },
      { id: "deposit", num: "04", label: "המקדמה שלכם" },
      { id: "insurance", num: "05", label: "ביטוח" },
      { id: "complaints", num: "06", label: "תלונות" },
      { id: "timeline", num: "07", label: "ציר זמן" },
    ],
    verifyShortcutLabel: "בדקו בעצמכם",
    licences: {
      eyebrow: "01 · רישיונות ורישום חוקי",
      title: "המסמכים שסוכנות חוקית בנפאל חייבת להחזיק.",
      subtitle:
        "כל רשומה מציגה את הגוף המנפיק ואת אופן האימות. השדות נשארים מסומנים כ-[לאספקה] עד להשלמת קליטת התעודות המקוריות.",
      statusTitle: "ממתין למסמכים",
      statusDesc:
        "הערכים נשארים כשומרי מקום מפורשים עד שצוות קטמנדו יספק את מספרי התעודות הרשמיות.",
      cards: [
        {
          tag: "חובה · סוכנות טרקים",
          title: "רישיון סוכנות טרקים",
          issuerLabel: "מונפק על ידי",
          issuer: "משרד התיירות הנפאלי (DoT)",
          noLabel: "מס׳ רישיון",
          noVal: "[לאספקה]",
          dateLabel: "בתוקף עד",
          dateVal: "[לאספקה]",
          footNote: "מאפשר הנפקת e-TIMS ושיוך מדריכים",
          scanNote: "סריקה ממתינה",
        },
        {
          tag: "חובה · תאגיד",
          title: "תעודת רישום חברה",
          issuerLabel: "מונפק על ידי",
          issuer: "רשם החברות בנפאל (OCR)",
          noLabel: "מס׳ חברה",
          noVal: "[לאספקה]",
          dateLabel: "תאריך רישום",
          dateVal: "[לאספקה]",
          footNote: "הישות המשפטית מאחורי ההזמנה",
          scanNote: "סריקה ממתינה",
        },
        {
          tag: "חובה · מיסוי",
          title: "רישום מס PAN / VAT",
          issuerLabel: "מונפק על ידי",
          issuer: "רשות המסים הנפאלית",
          noLabel: "מס׳ PAN",
          noVal: "[לאספקה]",
          dateLabel: "מופיע על",
          dateVal: "כל חשבונית וקבלה",
          footNote: "הוכחה להנפקת חשבוניות כחוק",
          scanNote: "סריקה ממתינה",
        },
      ],
      assocEyebrow: "חברויות באיגודים",
      assocTitle: "למי אנחנו מדווחים מעבר למשרדי הממשלה",
      assocFlag: "מוצג רק לאחר אישור חברות",
      assocItems: [
        {
          name: "איגוד סוכנויות הטרקים בנפאל",
          sub: "TAAN · מס׳ חבר",
          val: "[לאספקה]",
        },
        {
          name: "איגוד המטפסים הנפאלי",
          sub: "NMA · לאישורי פסגות",
          val: "[לאספקה]",
        },
        {
          name: "רישום לשכת התיירות הנפאלית",
          sub: "NTB · רישום רשמי",
          val: "[לאספקה]",
        },
      ],
      assocExtraTitle: "חברויות נוספות",
      assocExtraDesc: "יתווספו רק עם קישור מאומת במאגר האיגוד.",
    },
    office: {
      eyebrow: "02 · דלת אמיתית בטאמל",
      title: "בואו לשבת, לדבר ולשתות תה מסאלה.",
      subtitle:
        "מספר וואטסאפ הוא לא משרד. פוגשים את המדריך, בודקים ציוד להשכרה ועוברים על מפת המסלול במשרד בטאמל לפני היציאה לשביל.",
      photoMainBadge: "קטמנדו · עיר הבית שלנו",
      photoMainCaption: "חדר תדריכים ובדיקת ציוד בטאמל",
      photoMainAlt: "נוף לעמק קטמנדו ואזור התדריכים בטאמל",
      photoSub1Title: "תדריך שטח",
      photoSub1Desc: "מעבר על מפה והתאקלמות",
      photoSub1Alt: "תדריך מסלול ומפת התאקלמות לפני היציאה לטרק",
      photoSub2Title: "חדר ציוד",
      photoSub2Desc: "מעילי פוך ושקי שינה לבדיקה",
      photoSub2Alt: "בדיקת ציוד חורף והרים לפני היציאה",
      mapTitle: "משרד שלום טרקס",
      mapStreet: "רחוב טאמל מרג",
      mapLandmark: "גני החלומות",
      mapAriaLabel: "מפת רחוב סכמטית של משרד טאמל בקטמנדו",
      navAriaLabel: "מקטעי אמון והסמכות",
      logoSlotLabel: "מיקום לוגו",
      finalCtaAlt: "פסגות ההימלאיה בזריחה",
      deskTitle: "משרד טאמל",
      deskStatus: "פעיל א׳–ו׳",
      deskAddressPrefix: "כתובת רחוב ",
      deskAddressPlaceholder: "[לאספקה]",
      deskAddressSuffix: ", טאמל, קטמנדו 44600, נפאל",
      hours: [
        { day: "ראשון – חמישי", time: "09:00 – 19:00" },
        { day: "שישי", time: "09:00 – 15:00", highlight: true },
        { day: "שבת", time: "בתיאום מראש" },
        { day: "מוקד וואטסאפ", time: "07:00 – 23:00 NPT" },
      ],
      btnVisit: "יצירת קשר עם קטמנדו",
      btnImpact: "אמנת רווחת הסבלים",
    },
    people: {
      eyebrow: "03 · האנשים שלוקחים אחריות",
      title: "אנשים עם שם ופנים, לא רק לוגו.",
      subtitle:
        "אתם יודעים מי מעביר את התדריך, מי בודק את פוליסת החילוץ ומי צועד איתכם מהיום הראשון.",
      meetAllCta: "למדריך המדריכים המלא",
      members: [
        {
          badge: "מייסד",
          name: "ביקאש ר. (Bikash R.)",
          role: "מנהל תפעול ומורשה רישיון",
          bio: "אחראי על החוזים, תקני הסבלים בתחילת השביל ומעל 400 לילות בבתי תה ברחבי נפאל.",
          langs: "EN · נפאלית",
          portraitKey: "bikash",
        },
        {
          badge: "תפעול",
          name: "אניטה מ. (Anita M.)",
          role: "מנהלת תפעול ומוקד חילוץ",
          bio: "מרכזת את נהלי החירום ובדיקות ביטוח החילוץ לפני כל יציאה לשטח.",
          langs: "EN · נפאלית · הינדי",
          portraitKey: "yael",
        },
        {
          badge: "דסק ישראל",
          name: "יונתן ק. (Yonatan K.)",
          role: "מתכנן בעברית · ישראל / קטמנדו",
          bio: "מרכז תדריכי זום בעברית, היערכות לאוכל כשר ומידע לוגיסטי לישראלים.",
          langs: "עברית · EN",
          portraitKey: "dawa",
        },
        {
          badge: "מדריך ראשי",
          name: "פמבה ס. (Pemba S.)",
          role: "מדריך מוביל ומכשיר צוותים",
          bio: "14 עונות בחומבו, כותב נהלי ההתאקלמות ומוביל רענוני צוותים לפני העונה.",
          langs: "EN · שרפה · עברית בסיסית",
          portraitKey: "pemba",
        },
      ],
      disclaimer:
        "השמות, התפקידים והתמונות לעיל הם שומרי מקום להמחשה בלבד עד לאספקת פרופילי צוות מאומתים בהסכמה.",
    },
    deposit: {
      eyebrow: "04 · הגנת תשלום ומקדמה",
      title: "איפה המקדמה שלכם נשמרת עד היציאה.",
      subtitle:
        "תשלום מקדמה של 20% מראש דורש שקיפות מלאה. כאן מוצג המסלול המתוכנן של הכסף והנקודה שעדיין פתוחה להחלטה תפעולית.",
      steps: [
        {
          step: "שלב 1 · יום 0",
          title: "תשלום מקדמה של 20%",
          text: "הצעת מחיר נעולה בדולר ארה״ב ל-14 יום עם פירוט מלא.",
        },
        {
          step: "שלב 2 · עד T-45",
          title: "מנגנון שמירת הכסף",
          text: "מנגנון ההפרדה של כספי הלקוחות נמצא כעת בסטטוס [החלטה פתוחה] לפני השקת סליקה חיה.",
        },
        {
          step: "שלב 3 · T-45",
          title: "שחרור לאישורים וטיסות",
          text: "הקצאה לטיסות פנים, אישורי שמורה ורישום בתי תה על שמכם.",
        },
        {
          step: "ביטול מצדנו",
          title: "החזר מלא או דחייה",
          text: "בכל ביטול תפעולי מצד הסוכנות — החזר מלא של המקדמה או מעבר לתאריך חלופי.",
        },
      ],
      openDecisionTitle: "OPEN DECISION · מנגנון הגנת מקדמות",
      openDecisionText:
        "לפני השקת סליקה חיה על צוות הכספים והתפעול לקבוע האם המקדמה נשמרת ב-(א) חשבון נאמנות נפרד בבנק נפאלי, (ב) שירות Escrow צד שלישי, או (ג) החזקת ספק הסליקה עד T-45. עד לאישור סופי, התשלום באתר פועל במצב Sandbox מפורש בלבד.",
      openDecisionOwner: "אחריות: כספים ותפעול",
      openDecisionBlocks: "חוסם נוסח סליקה חי",
      cancelTitle: "טיוטת לוח ביטולים",
      cancelRows: [
        { label: "מעל 60 יום לפני היציאה", value: "החזר מקדמה בניכוי עמלת סליקה" },
        { label: "59 – 30 יום לפני היציאה", value: "50% החזר מהמקדמה" },
        { label: "פחות מ-30 יום", value: "זיכוי לתקופה של 18 חודשים" },
        { label: "אישורים וטיסות שהונפקו", value: "בניכוי עלות אם אינם ניתנים להחזר" },
      ],
    },
    insurance: {
      eyebrow: "05 · ביטוח חובה לטרק",
      title: "הפוליסה שמחזירה אתכם בבטחה מההר.",
      subtitle:
        "פוליסות נסיעות רגילות נעצרות לעיתים ב-3,000 מ׳. אנו בודקים את כיסוי החילוץ בגובה לפני הטיסה ללוקלה או היציאה לשביל.",
      disclaimerPrefix: "איננו מוכרים ביטוח. משבצת השותף המומלץ נותרת פתוחה עד לחתימת הסכם:",
      disclaimerPlaceholder: "[שותף לאספקה]",
      ctaSafety: "לרשימת הביטוח המלאה במרכז הבטיחות",
      cardTitle: "כיסוי מינימום לכל מטייל",
      cardBadge: "נבדק ב-T-21",
      rows: [
        {
          title: "כיסוי טרקים עד לגובה המרבי במסלול",
          desc: "לדוגמה 5,644 מ׳ בקאלה פאתאר — מומלץ כיסוי עד 6,000 מ׳",
          badge: "חובה",
          required: true,
        },
        {
          title: "חילוץ ופינוי מוטס במסוק",
          desc: "חייב להופיע במפורש בנוסח הפוליסה",
          badge: "חובה",
          required: true,
        },
        {
          title: "טיפול רפואי ואשפוז חירום",
          desc: "בתי חולים בקטמנדו דורשים התחייבות מבטח בקבלה",
          badge: "חובה",
          required: true,
        },
        {
          title: "הטסה רפואית לארץ",
          desc: "טיסה בליווי רפואי במידת הצורך",
          badge: "חובה",
          required: true,
        },
        {
          title: "ביטול טיול ועיכובי טיסה בלוקלה",
          desc: "עיכובי מזג אוויר של 1–3 ימים בלוקלה שכיחים בעונה",
          badge: "מומלץ",
          required: false,
        },
      ],
    },
    complaints: {
      eyebrow: "06 · אם משהו השתבש",
      title: "נוהל טיפול בתלונות עם לוחות זמנים.",
      subtitle:
        "פרסום זמני התגובה מראש שומר על אחריות מלאה — גם על השביל וגם אחרי החזרה הביתה.",
      steps: [
        {
          num: "1",
          title: "פנייה למדריך או למשרד",
          desc: "המדריך מדווח למוקד התפעול באותו ערב, או פונים ישירות לצוות קטמנדו.",
          badge: "אישור קבלה עד 24 ש׳",
        },
        {
          num: "2",
          title: "מינוי איש קשר מטפל",
          desc: "מקבלים מספר מעקב ומנהל תפעול אחד שמלווה את הפנייה עד לסיומה.",
          badge: "מטפל עד 48 ש׳",
        },
        {
          num: "3",
          title: "מענה כתוב ומנומק",
          desc: "פירוט הממצאים, צעדי התיקון וכל התאמה כספית מוסכמת.",
          badge: "עד 10 ימי עבודה",
        },
        {
          num: "4",
          title: "הסלמה חיצונית",
          desc: "אפשרות פנייה למוקד התלונות של NTB או משרד התיירות בנפאל בצירוף תיק הפנייה.",
          badge: "ערוץ חיצוני",
        },
      ],
      slaFlag: "זמני תגובה מוצעים · ממתינים לאישור תפעולי",
      statsNote: "נתוני תלונות שנתיים יפורסמו רק לאחר איסוף נתוני עונה מאומתים.",
    },
    timeline: {
      eyebrow: "07 · ציר שקיפות",
      title: "מה כבר פרסמנו, ומה השלב הבא.",
      note: "אבני דרך המסומנות כ-'מוצע' ממתינות לאישור תפעולי",
      items: [
        {
          date: "[שנה לאספקה]",
          title: "הקמת מוקד התפעול בטאמל",
          desc: "משרד ורישוי חברה בשומרי המקום למעלה",
          state: "done",
        },
        {
          date: "אפריל 2023",
          title: "חוק המדריך הלאומי",
          desc: "התאמת כל מסלולי הפארקים למדריך מוסמך",
          state: "done",
        },
        {
          date: "2026",
          title: "הצעות מחיר נעולות בדולר",
          desc: "תמונת מחיר תקפה ל-14 יום ללא תוספות נסתרות",
          state: "done",
        },
        {
          date: "דצמבר 2026",
          title: "מרכז האמון והבטיחות",
          desc: "פרסום פתוח של שומרי מקום, נהלים ותמחור שקוף",
          state: "now",
        },
        {
          date: "הבא",
          title: "דוח השפעה ושכר סבלים שנתי",
          desc: "דוח מבוקר של שכר ופסולת · מוצע",
          state: "next",
        },
      ],
    },
    verify: {
      eyebrow: "בדקו אותנו בעצמכם · 6 בדיקות",
      title: "עשר דקות בדיקה עכשיו חוסכות עוגמת נפש בהרים.",
      subtitle:
        "השתמשו ברשימת הבדיקה הזו עלינו ועל כל סוכנות שאתם בוחנים. הסימונים נשמרים בדפדפן בלבד.",
      progressLabel: "התקדמות הבדיקה שלכם",
      progressCountLabel: "בדיקות",
      progressHint: "נשמר מקומית בדפדפן בלבד. שום מידע לא נשלח לשרת.",
      checks: [
        {
          title: "בדיקת מספר רישיון הטרקים",
          desc: "אימות ששם החברה במשרד התיירות תואם לחשבונית.",
          domainLabel: "משרד התיירות",
        },
        {
          title: "בדיקת רישום החברה",
          desc: "חיפוש ברשם החברות (OCR) לפי מספר הרישום שיוצג.",
          domainLabel: "רשם החברות",
        },
        {
          title: "איתור ברשימת האיגודים",
          desc: "בדיקת חברות פעילה במאגרי TAAN או NMA.",
          domainLabel: "TAAN / NMA",
        },
        {
          title: "בדיקת המשרד הפיזי בטאמל",
          desc: "וידוא כתובת רחוב אמיתית וחדר תדריכים בקטמנדו.",
          domainLabel: "משרד טאמל",
        },
        {
          title: "שיחת וידאו של 15 דקות עם המדריך",
          desc: "בקשו לראות את כרטיס הרישיון לפני העברת היתרה.",
          domainLabel: "המדריכים",
        },
        {
          title: "קריאת ביקורות מעורבות ומענה התפעול",
          desc: "שימו לב לביקורות 3 כוכבים על עיכובי מזג אוויר והתגובה להן.",
          domainLabel: "מרכז הביקורות",
        },
      ],
    },
    finalCta: {
      eyebrow: "עדיין מתלבטים?",
      title: "תשאלו את השאלות הקשות. אנחנו נענה.",
      subtitle:
        "דברו איתנו בעברית או באנגלית על רישוי, מקדמות, חלונות מזג אוויר או לוגיסטיקה כשרה.",
      btnWhatsApp: "שיחה עם צוות קטמנדו",
      btnImpact: "רווחת סבלים והשפעה",
    },
  },
  contact: {
    metaTitle: "יצירת קשר ומוקד קטמנדו | שלום טרקס",
    metaDescription:
      "דברו עם מתכנן אנושי בעברית או באנגלית בוואטסאפ, באימייל, או תאמו שיחת היכרות קצרה מול המשרד בטאמל.",
    eyebrow: "עדיין לא מוכנים להזמין? מעולה.",
    title: "דברו עם מתכנן אנושי בקטמנדו",
    subtitle:
      "בלי תסריטי מכירה לוחצים. שאלו כל שאלה על עונות, גובה, כשרות, עיכובים בלוקלה או תכנון תקציב בעברית ובאנגלית.",
    callDesk: {
      eyebrow: "תצוגת שיחת היכרות · 15 דק׳",
      title: "בחרו חלון זמן להמחשה",
      subtitle:
        "סנכרון יומן חי נמצא בבדיקה; בחרו העדפה כאן או פתחו שיחת וואטסאפ ישירה.",
      slotTitle: "חלונות זמן להמחשה (שעון ישראל / נפאל)",
      tzLabel: "להמחשה",
      slots: [
        { id: "slot-1", day: "א׳ / ג׳", time: "10:00 IST · 13:45 NPT" },
        { id: "slot-2", day: "ב׳ / ד׳", time: "17:30 IST · 21:15 NPT" },
        { id: "slot-3", day: "חמישי", time: "12:00 IST · 15:45 NPT" },
        { id: "slot-4", day: "שישי", time: "09:30 IST · 13:15 NPT" },
      ],
      selectedConfirm: "העדפת השעה שנבחרה לציין בהודעת הוואטסאפ או הפנייה:",
      whatsappTitle: "שיחה ישירה בוואטסאפ",
      whatsappDesc:
        "קישור ישיר לצוות האופרציה בקטמנדו להתייעצות מהירה, תיאום תדריך זום בעברית ובדיקת התאמת מסלול.",
      whatsappBtn: "פתיחת שיחה בוואטסאפ",
      deskHours: "שעות פעילות: ראשון–שישי, 08:00–20:00 NPT (וואטסאפ 07:00–23:00)",
    },
    hq: {
      title: "משרדי החברה בקטמנדו",
      locationLabel: "מיקום המשרד",
      locationAddress: "כתובת רחוב [לאספקה], טאמל (ליד גני החלומות), קטמנדו 44600, נפאל",
      emailLabel: "פניות באימייל",
      opsLineLabel: "מוקד תפעול וחירום",
      opsLinePlaceholder: "[לאספקה]",
      hoursLabel: "שעות פעילות המשרד",
      hoursValue: "ראשון–שישי: 08:00–20:00 NPT (קו תפעול לקבוצות פעילות נמסר בהזמנה)",
      zoomTitle: "תדריך זום בעברית לפני הטיסה ומפגש בטאמל",
      zoomDesc:
        "מטיילים מישראל יכולים לתאם שיחת זום של 30 דקות בעברית לפני הטיסה למעבר על כושר, ביטוח חילוץ מעל 5,000 מ׳, קצב שבת ומה כדאי לשכור בטאמל.",
    },
  },
  policies: {
    shabbatCard: {
      id: "shabbat-kosher",
      title: "גבולות מציאותיים לשבת וכשרות בבתי התה",
      text: "בבתי התה בהרים המטבחים משותפים ללא השגחה רבנית או תעודת כשרות, ללא עירוב, ועם חשמל סולארי מוגבל בעיקר בחורף (ללא פלטות או שעוני שבת). אנו מתאמים מראש ימי מנוחה בשבת ומצטרפים עם מזון יבש/צמחוני בשקיפות מלאה.",
      points: [
        "אין השגחה רבנית או מטבח כשר נפרד בבתי התה",
        "אין עירוב, פלטות שבת או שעוני שבת בכפרי ההרים",
      ],
    },
    depositDecision: {
      eyebrow: "שקיפות ותנאים",
      title: "הגנת מקדמות ולוח ביטולים מוצע",
      text: "מנגנון הפרדת המקדמות עד מועד T-45 (חשבון נפרד / Escrow / החזקת ספק) הוא כעת [החלטה פתוחה] לפני השקת סליקה חיה. התשלום המקוון כיום פועל במצב Sandbox מפורש בלבד.",
      scheduleTitle: "טיוטת לוח ביטולים",
      rows: [
        { label: "מעל 60 יום לפני הטרק", value: "החזר מקדמה בניכוי עמלת כרטיס" },
        { label: "59 – 30 יום לפני הטרק", value: "החזר של 50% מהמקדמה" },
        { label: "פחות מ-30 יום לפני הטרק", value: "זיכוי ל-18 חודשים" },
        { label: "אישורים / כרטיסי לוקלה שהופקו", value: "לפי עלות בפועל אם לא מוחזרים" },
      ],
      rulesLinkLabel: "למדריך חוקי הטרקים המלא בנפאל",
    },
  },
  safety: {
    metaTitle: "מרכז בטיחות וגובה | שלום טרקס",
    metaDescription:
      "מדריך בטיחות פתוח: סולם תסמיני מחלת גבהים ב-3 דרגות, גרף התאקלמות 300–500 מ׳, שגרת SpO2, שרשרת חילוץ ב-7 שלבים, רשימת ביטוח ונוהל לוקלה.",
    navAriaLabel: "מקטעי מרכז הבטיחות",
    chartAriaLabel: "גרף גובה שינה והתאקלמות של מסלול אוורסט בייס קמפ ל-14 ימים",
    eyebrow: "משאב בטיחות פתוח · ללא חומת הרשמה",
    title: "גובה הוא דבר צפוי. פאניקה היא לא תוכנית.",
    subtitle:
      "כללי ההתאקלמות המדויקים, סולם מחלת הגבהים ב-3 דרגות, בדיקות החמצן היומיות, שרשרת החילוץ ונוהל עיכובי טיסות ללוקלה — גלויים מראש.",
    chipText: "סקירת בטיחות תפעולית",
    rulesTitle: "כללי הפעלה קבועים",
    rulesBadge: "כל טרק מעל 3,000 מ׳",
    rulesStats: [
      { value: "300–500 m", label: "עליית גובה שינה יומית מרבית מעל 3,000 מ׳" },
      { value: "1,000 m", label: "מרווח ימי מנוחה והתאקלמות" },
      { value: "2× ביום", label: "בדיקת SpO₂ ומדד Lake Louise" },
      { value: "6,000 m", label: "תקרת גובה מומלצת בביטוח" },
    ],
    dutyLineLabel: "קו תפעול וחירום 24/7",
    jumpLinks: [
      { id: "ams-ladder", num: "01", label: "סולם גבהים" },
      { id: "golden-rule", num: "02", label: "גרף התאקלמות" },
      { id: "spo2-routine", num: "03", label: "בדיקת SpO₂" },
      { id: "rescue-chain", num: "04", label: "שרשרת חילוץ" },
      { id: "insurance", num: "05", label: "ציוד וביטוח" },
      { id: "lukla-solo", num: "06", label: "לוקלה וסולו" },
      { id: "safety-faq", num: "07", label: "שאלות" },
    ],
    ams: {
      eyebrow: "01 · מחלת גבהים חריפה (AMS)",
      title: "סולם התסמינים ב-3 דרגות. בלי ניחושים ברגע האמת.",
      subtitle:
        "זיהוי מוקדם בשם מוריד לחץ ומשאיר החלטות רגועות. כל מדריך נושא עותק קשיח של כרטיס ההסלמה הזה.",
      disclaimerBadge: "מידע למודעות בלבד — אינו אבחון רפואי",
      tiers: [
        {
          tone: "mild",
          level: "דרגה 1 · AMS קל",
          title: "אי־נוחות קלה",
          badge: "Lake Louise 3–5",
          context: "שכיח בלילה הראשון–השני מעל 3,000 מ׳ בזמן הסתגלות הגוף.",
          symptomsHeading: "תסמינים שכיחים (עם כאב ראש)",
          symptoms: [
            "כאב ראש קל הנחלש במנוחה ושתייה",
            "ירידה בתיאבון או בחילה קלה",
            "סחרחורת קלה או עייפות אחרי העלייה",
            "שינה מקוטעת או חלומות ערים",
          ],
          actionTitle: "פעולת מדריך: עצירה ומנוחה",
          actionDesc:
            "עוצרים עלייה. מעודדים שתייה (3–4 ליטר ביום), ארוחות פחמימות חמות, ואפס אלכוהול או כדורי שינה. בודקים שוב SpO₂ ותסמינים כעבור שעתיים ובבוקר.",
          rule: "כלל: לא עולים לגובה חדש עד שהתסמינים חולפים",
        },
        {
          tone: "mod",
          level: "דרגה 2 · AMS בינוני",
          title: "אזהרה מתגברת",
          badge: "Lake Louise 6–9",
          context: "תסמינים נמשכים או מחמירים למרות מנוחה באותו מחנה.",
          symptomsHeading: "סימני אזהרה",
          symptoms: [
            "כאב ראש פועם שאינו חולף במנוחה",
            "בחילות חוזרות או הקאות, חוסר יכולת לאכול",
            "חולשה בולטת וקושי לשמור על קצב",
            "קוצר נשימה במנוחה או חוסר יציבות קל",
          ],
          actionTitle: "פעולת מדריך: עצירה וירידה מיידית",
          actionDesc:
            "עוצרים התקדמות מיד. ירידה מלווה של 300–500 מ׳ (או למחנה האחרון ללא תסמינים). המדריך מעדכן את מוקד קטמנדו ועוקב מדי שעה.",
          rule: "כלל: ירידה מחייבת · שימוש ביום הרזרבה",
        },
        {
          tone: "sev",
          level: "דרגה 3 · חמור · דגל אדום",
          title: "HACE / HAPE",
          badge: "חירום · LLS 10+",
          context: "מצב חירום מסכן חיים. כל סימן בודד מפעיל פינוי מיידי.",
          symptomsHeading: "סימנים קריטיים — בכל אחד מהמצבים",
          symptoms: [],
          subgroups: [
            {
              title: "HACE (בצקת מוחית)",
              items: [
                "אטקסיה (קושי בהליכת עקב-אגודל)",
                "בלבול או דיבור לא ברור",
                "ישנוניות קיצונית או התנהגות לא הגיונית",
              ],
            },
            {
              title: "HAPE (בצקת ריאות)",
              items: [
                "קוצר נשימה חמור במנוחה",
                "שיעול רטוב או ליחה ורודה",
                "כחלון בשפתיים/ציפורניים ולחץ בחזה",
              ],
            },
          ],
          actionTitle: "ירידה דחופה + פינוי מוטס",
          actionDesc:
            "מתחילים ירידה דחופה מלווה (500–1,000 מ׳ היכן שבטוח), מפעילים חמצן נייד או תא לחץ אם קיים, ומשגרים אות SOS לווייני למוקד קטמנדו ולהזנקת מסוק.",
          rule: "כלל: פינוי מיידי · אפס לחץ להמשיך במסלול",
        },
      ],
    },
    chart: {
      eyebrow: "02 · כלל הזהב בהתאקלמות",
      title: "כל לילה מעל 3,000 מ׳ נשאר בתוך הגבול.",
      subtitle:
        "פרופיל שינה לדוגמה ל-14 ימים באוורסט בייס קמפ, המתוכנן סביב תקרת 300–500 מ׳ בין לילות, עליות התאקלמות יומיות וימי מנוחה.",
      cardTitle: "פרופיל שינה לדוגמה ב-EBC (מטרים)",
      cardSub: "גובה שינה מול נקודות שיא יומיות · מסלול להמחשה",
      cardBadge: "כל קפיצה > 3,000 m ≤ 500 m",
      note: "הוספת לינה בפנגבוצ׳ה (יום 5) שומרת על הקפיצה לדינגבוצ׳ה על +480 m במקום קפיצה חדה של +550 m.",
      legend: [
        { label: "גובה שינה", kind: "line" },
        { label: "עליית יום להתאקלמות", kind: "dash" },
        { label: "יום מנוחה פעיל", kind: "rest" },
        { label: "יום רזרבה / מזג אוויר", kind: "buffer" },
      ],
      rules: [
        {
          num: "01",
          title: "תקרת עליית שינה 300–500 מ׳",
          text: "מעל 3,000 מ׳ גובה השינה קובע הרבה יותר מהפסגה בצהריים. קפיצות גדולות יותר מפוצלות בעצירת ביניים.",
        },
        {
          num: "02",
          title: "יום מנוחה כל ~1,000 מ׳",
          text: "שני לילות בנמצ׳ה (3,440 מ׳) ושני לילות בדינגבוצ׳ה (4,410 מ׳) מאפשרים הסתגלות לפני המעבר מעל 4,900 מ׳.",
        },
        {
          num: "03",
          title: "״עולים גבוה, ישנים נמוך״",
          text: "הליכות בוקר קצרות (+300–600 מ׳ מעל המחנה) מעודדות התאקלמות בלי להכביד על שנת הלילה.",
          ember: true,
        },
      ],
      highPointsTitle: "נקודות שיא מרכזיות במסלולים",
      highPoints: [
        { label: "אוורסט בייס קמפ", alt: "5,364 m" },
        { label: "קאלה פאתאר (תצפית)", alt: "5,644 m" },
        { label: "מעבר תורונג לה", alt: "5,416 m" },
        { label: "אנאפורנה בייס קמפ", alt: "4,130 m" },
        { label: "קיאנג׳ין רי (לנגטנג)", alt: "4,773 m" },
      ],
    },
    spo2: {
      eyebrow: "03 · שגרת בדיקה יומית",
      title: "חמש דקות רגועות כל ערב לפני התה.",
      subtitle:
        "במקום לשאול ״הכל בסדר?״ ליד כולם, המדריך עורך בדיקה שקטה ואישית עם כל מטייל בנפרד.",
      steps: [
        {
          num: "1",
          title: "בדיקת SpO₂ באצבע חמה + דופק במנוחה",
          text: "נמדד אחרי 5 דקות ישיבה בחדר האוכל החם כדי למנוע קריאה שגויה מקור באצבעות.",
        },
        {
          num: "2",
          title: "שאלון Lake Louise של 4 מדדים",
          text: "כאב ראש, עיכול, עייפות וחולשה, וסחרחורת — כל מדד מדורג מ-0 (אין) עד 3 (חמור).",
        },
        {
          num: "3",
          title: "מעקב אחר מגמה אישית",
          text: "המדריכים עוקבים אחר השינוי האישי שלכם מיום ליום ולא לפי מספר חמצן בודד.",
        },
        {
          num: "4",
          title: "סנכרון מול המוקד והמשפחה",
          text: "תצוגת פורטל ושיתוף משפחה ממתינים לאישור תפעולי; יומן הנייר בשטח נשאר הבסיס.",
          proposed: true,
        },
      ],
      logTitle: "יומן בדיקת ערב לדוגמה",
      logSub: "מטייל מס׳ 04 · EBC קלאסי · נתונים להמחשה",
      logBadge: "להמחשה",
      columns: ["יום / תחנה", "גובה", "SpO₂", "דופק", "LLS", "החלטה"],
      rows: [
        { day: "י2 · נמצ׳ה", alt: "3,440 m", spo2: "91%", pulse: "74 bpm", lls: "0", decision: "תקין", tone: "ok" },
        { day: "י3 · נמצ׳ה (מנוחה)", alt: "3,440 m", spo2: "93%", pulse: "68 bpm", lls: "0", decision: "תקין", tone: "ok" },
        { day: "י4 · טנגבוצ׳ה", alt: "3,860 m", spo2: "88%", pulse: "79 bpm", lls: "1", decision: "מעקב", tone: "pend" },
        { day: "י5 · פנגבוצ׳ה", alt: "3,930 m", spo2: "89%", pulse: "76 bpm", lls: "0", decision: "תקין", tone: "ok" },
        { day: "י6 · דינגבוצ׳ה", alt: "4,410 m", spo2: "84%", pulse: "86 bpm", lls: "2", decision: "שתייה ובדיקה חוזרת", tone: "warn" },
        { day: "י7 · דינגבוצ׳ה (מנוחה)", alt: "4,410 m", spo2: "87%", pulse: "78 bpm", lls: "0", decision: "מאושר ליום 8", tone: "ok" },
      ],
      footnote:
        "קריאות להמחשה בלבד. מד סטורציה אינו מאבחן מחלת גבהים לבדו — המדריך משלב מדדים עם תסמינים, שתייה, תיאבון ויציבות בהליכה.",
    },
    rescue: {
      eyebrow: "04 · שרשרת חילוץ וחירום",
      title: "שבע חוליות ברורות מהשביל ועד העדכון לבית.",
      subtitle:
        "במקרה חירום אף אחד לא מאלתר שיחות. לכל חוליה יש תפקיד מוגדר וגיבוי כשקליטה או מזג אוויר אינם זמינים.",
      steps: [
        {
          num: "01 / 07",
          title: "מדריך על השביל",
          text: "מבצע בדיקת דגלים אדומים, מתחיל ירידה או חמצן, ומתעד מדדים ונ״צ GPS.",
          backup: "גיבוי: עוזר מדריך מלווה את הקבוצה",
        },
        {
          num: "02 / 07",
          title: "מכשיר לווייני",
          text: "שידור הודעת טקסט דו-כיוונית ואות SOS מאזורים ללא קליטה סלולרית.",
          backup: "גיבוי: קשר רדיו בבקתה / רץ במורד",
        },
        {
          num: "03 / 07",
          title: "חדר מצב קטמנדו",
          text: "תורן מתעד את האירוע, שולף את פוליסת הביטוח ובודק תנאי ראות בעמק.",
          backup: "קו חירום:",
          placeholder: true,
        },
        {
          num: "04 / 07",
          title: "הזנקת מסוק",
          text: "תיאום מול מפעיל תעופה מורשה ברגע שמזג האוויר מאפשר נחיתה בטוחה.",
          backup: "גיבוי: ירידה קרקעית / סוס מלווה",
        },
        {
          num: "05 / 07",
          title: "קליטה בבית חולים",
          text: "נציג קטמנדו פוגש את המסוק או האמבולנס ומעביר למתקן המנוסה בגובה.",
          backup: "מרכז רפואי:",
          placeholder: true,
        },
        {
          num: "06 / 07",
          title: "תיאום מול חברת הביטוח",
          text: "העברת יומן האירוע, מדידות SpO₂ ומסלול GPS לצורך אישור הפוליסה.",
          backup: "המבטח מכריע באישור התביעה",
        },
        {
          num: "07 / 07",
          title: "עדכון המשפחה",
          text: "איש הקשר לחירום מתעדכן בעברית או באנגלית על הסטטוס, שם בית החולים ומועד השיחה הבאה.",
          backup: "קישור שיתוף משפחות חי",
          isFinal: true,
          proposed: true,
        },
      ],
      turnLabel: "אישור טיסה → קליטה בעמק",
      weatherRuleTitle: "כלל כנות לגבי מזג אוויר:",
      weatherRuleText:
        "מסוקים אינם טסים לתוך עננות כבדה או סופת שלג. כל תוכנית חילוץ של שלום טרקס מתבססת קודם כל על יכולת ירידה קרקעית בטוחה.",
      weatherRuleBadge: "ללא הבטחות זמנים לא מאומתות",
    },
    kitInsurance: {
      eyebrow: "05 · ערכת עזרה ראשונה וביטוח",
      title: "מה נמצא בתיק שלנו — ומה חייב להיות בפוליסה שלכם.",
      subtitle:
        "חלוקת אחריות ברורה כדי שתדעו מה המדריך נושא בשטח ומה חובה לוודא לפני הטיסה לקטמנדו.",
      kitTitle: "ערכת עזרה ראשונה וציוד בטיחות",
      kitSub: "בתיק המדריך המוביל · נבדק לפני היציאה",
      kitBadge: "סטנדרט קבוע",
      kitRows: [
        { title: "צמד מדי סטורציה (SpO₂)", desc: "מכשיר ראשי + סוללות גיבוי לקור", badge: "כל טרק", tone: "ok" },
        { title: "מכשיר לווייני ו-SOS", desc: "מנוי פעיל מקושר למוקד קטמנדו", badge: "כל טרק", tone: "ok" },
        { title: "חמצן נייד / שק גאמוב", desc: "זמין במעברים גבוהים ומשלחות; לפי אישור מסלול", badge: "לפי מסלול", tone: "pend" },
        { title: "ערכת חבישה, שלפוחיות וטראומה", desc: "תחבושות סטריליות, אגדים, מספריים ומלחי שתייה", badge: "כל טרק", tone: "ok" },
        { title: "חימום ומחסה חירום", desc: "שמיכות מילוט, כפפות רזרבה ופנס גיבוי", badge: "כל טרק", tone: "ok" },
      ],
      medDisclaimerTitle: "הבהרה רפואית חשובה:",
      medDisclaimerText:
        "המדריכים אינם רופאים ואינם רושמים או מחלקים תרופות מרשם לגובה (כגון דיאמוקס / דקסמתאזון). התייעצו עם רופא מטיילים לפני היציאה והביאו מרשם אישי מסומן.",
      insTitle: "רשימת בדיקת ביטוח נסיעות",
      insPartnerLabel: "שותף ביטוחי מומלץ:",
      insBadge: "חובה",
      insChecks: [
        {
          id: "ins-1",
          title: "כיסוי טרקים מפורש עד 6,000 מ׳",
          desc: "פוליסות רגילות נעצרות ב-3,000–4,000 מ׳ — נמוך מדי ל-EBC (5,364 מ׳), קאלה פאתאר (5,644 מ׳) ותורונג לה.",
          defaultChecked: true,
        },
        {
          id: "ins-2",
          title: "פינוי והצלה מוטסת במסוק",
          desc: "ודאו כיסוי כתוב ללא תקרת משנה נמוכה מדי של $5,000 לחילוץ אווירי.",
          defaultChecked: true,
        },
        {
          id: "ins-3",
          title: "אשפוז חירום והטסה רפואית",
          desc: "מכסה טיפול בקטמנדו והטסה הביתה בליווי רפואי.",
          defaultChecked: true,
        },
        {
          id: "ins-4",
          title: "תשלום ישיר מול החזר מפורט",
          desc: "בדקו מול המבטח האם הוא מעביר התחייבות ישירה לבתי חולים בקטמנדו.",
          defaultChecked: true,
        },
        {
          id: "ins-5",
          title: "אי-החרגה של מחלת גבהים (AMS / HAPE / HACE)",
          desc: "ודאו שמחלת גבהים מכוסה כמצב חירום רפואי.",
          defaultChecked: true,
        },
        {
          id: "ins-6",
          title: "העלאת PDF פוליסה ומספר חירום לפני לוקלה",
          desc: "נמסר לפני היציאה כדי שמוקד קטמנדו יפעל ללא עיכוב.",
          defaultChecked: false,
        },
      ],
      insFooterNote: "שלום טרקס מוודאת קיום פוליסה — חברת הביטוח מכריעה בתביעות.",
    },
    luklaSolo: {
      luklaEyebrow: "06A · מציאות מזג האוויר בחומבו",
      luklaTitle: "נוהל טיסות ללוקלה ועיכובי מזג אוויר",
      luklaSub:
        "שדה התעופה בלוקלה (2,860 מ׳) פועל בטיסת ראייה בלבד. עיכובי עננות הם חלק טבעי מהאזור — הנה התוכנית מראש.",
      luklaSteps: [
        {
          title: "הסטה עונתית לרמצ׳האפ (מנטהאלי)",
          text: "במרץ–מאי ואוקטובר–נובמבר טיסות רבות יוצאות ממנטהאלי (נסיעת לילה של 4–5 שעות). ההסעה מתואמת מראש.",
        },
        {
          title: "כרית ביטחון של 24–48 שעות",
          text: "יום רזרבה מובנה מגן על טיסת החזור. לילות נוספים משולמים לפי עלות בפועל ללא תוספת נסתרת.",
        },
        {
          title: "אפשרות חלוקת מושב במסוק",
          text: "כשמסלול הטיסה נפתח למסוקים בלבד, נציג מחיר עדכני מראש — אופציונלי בלבד וללא לחץ.",
        },
        {
          title: "סגירה ממושכת ← מעבר מסלול",
          text: "אם לוקלה סגורה 3+ ימים, ניתן לעבור בצורה חלקה למסלול יבשתי בלנגטנג או באנאפורנה.",
        },
      ],
      luklaTip:
        "כלל אצבע לטיסות: השאירו לפחות 2 ימי רזרבה מלאים בקטמנדו לפני טיסת החזור הבינלאומית הביתה.",
      soloEyebrow: "06B · בטיחות לסולו ולמטיילות",
      soloTitle: "כבוד, פרטיות וקו פתוח ישיר לתפעול.",
      soloSub:
        "נבנה סביב חששות אמיתיים של מטיילות יחידות ומטיילים בטרק ראשון — לא סיסמאות ריקות.",
      soloItems: [
        {
          title: "אפשרות לחדר פרטי ננעל",
          text: "זמין ברוב לילות בתי התה (עם הבהרה מראש אם במחנה גבוה בעונה נדרש חדר משותף).",
        },
        {
          title: "מדריך עם שם שפוגשים מראש",
          text: "אפס הצמדות אקראיות בשדה. פוגשים את המדריך לשיחה של 15 דקות לפני היתרה.",
        },
        {
          title: "התאמת בקשה למדריכה אישה",
          text: "בכפוף לזמינות צוות מאומת; עדיפות בהזמנה מוקדמת.",
          proposed: true,
        },
        {
          title: "קבוצות נשים בלבד",
          text: "יציאות עונתיות מתוכננות — גודל מינימום ותאריכים עדיין בהחלטה תפעולית.",
          proposed: true,
        },
        {
          title: "קו הסלמה דיסקרטי למוקד",
          text: "מדיניות אפס סובלנות להטרדה. גישה ישירה למוקד קטמנדו בכל שעה.",
        },
      ],
    },
    faq: {
      eyebrow: "07 · תשובות ישירות · ללא חומת אימייל",
      title: "השאלות שאנשים מהססים לשאול בקול.",
      subtitle: "כל המידע כאן פתוח ללא הרשמה — כי מידע בטיחותי לא נועלים מאחורי טופס לידים.",
      badge: "מדריך ציבורי פתוח",
      items: [
        {
          tag: "קצב",
          q: "״מה אם אני ההולך הכי איטי בקבוצה?״",
          a: "הקבוצה נעה בקצב דיבור נינוח המוכתב על ידי המטייל האיטי ביותר. בקבוצות של 5+ מטיילים מצטרף עוזר מדריך שמאבטח את המאסף.",
        },
        {
          tag: "תרופות",
          q: "״האם כדאי לקחת דיאמוקס?״",
          a: "רק רופא או מרפאת מטיילים מוסמכים לייעץ בנושא. המדריכים אינם רושמים או מחלקים תרופות. אם יש לכם מרשם אישי, עדכנו את המדריך מראש.",
        },
        {
          tag: "ביטוח",
          q: "״האם כל ביטוח נסיעות משלם אוטומטית על מסוק?״",
          a: "לא. פוליסות בסיסיות מגבילות גובה ל-3,000–4,000 מ׳. רק פינוי רפואי מאושר בתוך תקרת הפוליסה מכוסה.",
        },
        {
          tag: "ירידה מוקדמת",
          q: "״מה קורה אם צריך לרדת לפני מחנה הבסיס?״",
          a: "ירידה מוקדמת היא החלטה חכמה, לא כישלון. מדריך או עוזר מלווים אתכם למחנה בטוח ומוקד קטמנדו מתאם לינה וטיסות.",
        },
        {
          tag: "עדכון הורים",
          q: "״איך ההורים ידעו שהכל בסדר כשאין קליטה?״",
          a: "המדריכים שולחים עדכונים יזומים דרך Wi-Fi או לוויין. תכונת קישור שיתוף למשפחות נמצאת בבחינה תפעולית.",
          proposedRef: true,
        },
        {
          tag: "רישוי",
          q: "״איך מאמתים את רישיון המדריך לפני התשלום?״",
          a: "בייצור מוצגים פרטי המדריך ואסמכתת הרישיון מראש. עד להשלמת קליטת המסמכים החיים, מזהי הרישיון מסומנים כ-[לאספקה].",
        },
      ],
      ctaTitle: "יש לכם שאלה רפואית או מסלולית ספציפית?",
      ctaSub: "דברו ישירות עם מוקד התכנון שלנו בקטמנדו בעברית או באנגלית — ללא התחייבות.",
      ctaWa: "פנייה למוקד הבטיחות",
      ctaGuides: "הכירו את המדריכים",
    },
  },
  reviews: {
    metaTitle: "מרכז ביקורות מאומתות (תצוגת דוגמה) | שלום טרקס",
    metaDescription:
      "תצוגת ביקורות להמחשה הכוללת סינון לפי סגנון מטייל ונושא, חלוקת ציונים, ביקורת 3 כוכבים כנה ומדיניות אימות בת 4 שלבים.",
    eyebrow: "מרכז ביקורות · לדוגמה / להמחשה",
    title: "שבילים אמיתיים. קולות לא ערוכים.",
    subtitle:
      "ציטוטים אנונימיים של 5 כוכבים לא מוכיחים דבר. המדיניות המתוכננת שלנו מצמידה כל ביקורת להזמנה אמיתית, מסלול, חודש ומדריך — כולל ביקורות של 3 כוכבים על עיכובי מזג אוויר.",
    extTitle: "פלטפורמות חיצוניות (יתווספו עם קישורים מאומתים)",
    extPlatforms: ["TripAdvisor", "Google Reviews", "פורום קהילה"],
    summaryTitle: "סיכום דירוג",
    summaryBadge: "לדוגמה / להמחשה",
    summaryBig: "4.86",
    summaryCount: "מתוך 5 · 474 טרקים להמחשה",
    summaryBreakdown: "474 = 212 EBC · 168 ABC · 94 לנגטנג (התפלגות לדוגמה)",
    jump3Star: "קראו את ביקורת ה-3 כוכבים",
    distRows: [
      { stars: "5 ★", pctWidth: 88.8, count: "421", pctText: "88.8%" },
      { stars: "4 ★", pctWidth: 8.9, count: "42", pctText: "8.9%" },
      { stars: "3 ★", pctWidth: 1.9, count: "9", pctText: "1.9%", cool: true },
      { stars: "2 ★", pctWidth: 0.8, count: "2", pctText: "0.4%", cool: true },
      { stars: "1 ★", pctWidth: 0, count: "0", pctText: "0.0%", cool: true },
    ],
    filterPersonaLabel: "מטיילים כמוני",
    filterTopicLabel: "נושאים",
    sortLabel: "מיון לפי",
    resetLabel: "איפוס סינון",
    personas: [
      { id: "all", label: "הכל", count: 7 },
      { id: "first-trek", label: "טרק ראשון", count: 4 },
      { id: "50-plus", label: "50+", count: 2 },
      { id: "solo-women", label: "מטיילות סולו", count: 1 },
      { id: "israeli", label: "ישראלים", count: 2 },
      { id: "families", label: "משפחות", count: 2 },
    ],
    topics: [
      { id: "all", label: "כל הנושאים" },
      { id: "safety", label: "גובה ובטיחות" },
      { id: "guide", label: "מדריך" },
      { id: "kosher", label: "אוכל וכשרות" },
      { id: "pricing", label: "שקיפות מחיר" },
      { id: "porters", label: "סבלים" },
      { id: "comfort", label: "נוחות" },
    ],
    sortOptions: [
      { id: "helpful", label: "המועילות ביותר" },
      { id: "rating-low", label: "מהנמוכה לגבוהה (כולל 3★)" },
      { id: "rating-high", label: "מהגבוהה לנמוכה" },
    ],
    sectionEyebrow: "דיווחי מסלול לדוגמה",
    sectionTitle: "ביקורות להמחשה במבנה הזמנה מאומת.",
    sampleFlag: "רשומות לדוגמה / להמחשה · יוחלפו בביקורות חיות",
    showingPrefix: "מציג",
    emptyTitle: "לא נמצאו ביקורות שתואמות לסינון הנוכחי.",
    emptyDesc: "אפסו מסנן אחד או נקו את כל תגיות הסגנון והנושא כדי לראות את כל הסיפורים.",
    ratingAriaTemplate: "{rating} מתוך 5 כוכבים",
    ctaBannerAlt: "רכס הימלאיה באור זריחה",
    helpfulLabel: "מועיל",
    guidePrefix: "מדריך:",
    items: [
      {
        id: "rev-dana",
        initials: "דל",
        avatarTone: "dawn",
        author: "דנה ל., 52",
        locationDate: "חיפה · אוקטובר 2026",
        rating: 5,
        verifiedRef: "לדוגמה · EBC · ST-2026-0412",
        personas: ["50-plus", "first-trek"],
        topics: ["safety", "guide"],
        quote:
          "״פחדתי מאוד מהגובה. פמבה בדק לי חמצן כל ערב והוסיף יום מנוחה בלי שארגיש שאני מעכבת מישהו.״",
        body: "בנמצ׳ה מדד החמצן ירד מעט ולא ישנתי טוב. אף אחד לא הלחיץ אותי לעלות. נשארנו עוד בוקר רגוע והגעתי לזריחה בקאלה פאתאר בהתרגשות גדולה.",
        guideName: "פמבה ס.",
        guideKey: "pemba",
        helpfulCount: 34,
        replyAuthor: "אניטה מ. · תפעול",
        replyTime: "יומיים אחר כך",
        replyText:
          "תודה דנה — הקשבה למדד Lake Louise במקום ללוח השנה היא הסיבה שאנחנו בונים יום רזרבה בחומבו.",
      },
      {
        id: "rev-maya",
        initials: "מק",
        avatarTone: "rhodo",
        author: "מאיה ק., 31",
        locationDate: "לונדון · אפריל 2026",
        rating: 5,
        verifiedRef: "לדוגמה · ABC · ST-2026-0219",
        personas: ["solo-women"],
        topics: ["pricing", "porters", "guide"],
        quote:
          "״המחיר באמת היה המחיר. השוויתי ארבע סוכנויות ורק אחת הציגה שכר סבלים לפני שביקשה אימייל.״",
        body: "כמטיילת סולו רציתי ביטחון בלי תוספת מחיר מוגזמת. הליווי של סיטה בדרך למקדש האנאפורנה היה בקצב חכם ועם אפס הפתעות.",
        guideName: "סיטה ג.",
        guideKey: "sita",
        helpfulCount: 29,
        replyAuthor: "ביקאש ר. · מייסד",
        replyTime: "יום אחר כך",
        replyText:
          "תודה מאיה — פרסום שכר הסבלים והמלצות הטיפים מראש שומר על הוגנות לכל אורך השביל.",
      },
      {
        id: "rev-noa",
        initials: "נב",
        avatarTone: "blue",
        author: "נועה ב., 23",
        locationDate: "תל אביב · נובמבר 2026",
        rating: 5,
        verifiedRef: "לדוגמה · לנגטנג · ST-2026-0479",
        personas: ["israeli", "first-trek"],
        topics: ["kosher", "safety"],
        quote:
          "״הייתה לנו שבת מסודרת בקיאנג׳ין גומפה, וההורים קיבלו עדכונים בערבים כשהייתה קליטה.״",
        body: "אחרי השחרור חיפשנו מסלול רגוע יותר מאוורסט. אנג ד. דיבר עברית שוטפת ובדק את בקשות האוכל הצמחוני הכשר מול כל מטבח.",
        guideName: "אנג ד.",
        guideKey: "ang",
        helpfulCount: 41,
        replyAuthor: "יונתן ק. · דסק ישראל",
        replyTime: "18 שעות אחר כך",
        replyText:
          "תודה נועה! מנוחת שבת בגובה 3,870 מ׳ היא גם יום התאקלמות מצוין.",
        proposedFeatureNote: "מוצע · התייחסות לקונספט שיתוף משפחות",
      },
      {
        id: "rev-david-ruth",
        initials: "דר",
        avatarTone: "glacier",
        author: "דוד ורות ה., 56 ו-54",
        locationDate: "תל אביב · אוקטובר 2026",
        rating: 5,
        verifiedRef: "לדוגמה · פון היל · ST-2026-0398",
        personas: ["50-plus", "families"],
        topics: ["comfort", "guide"],
        quote:
          "״חדרים פרטיים היכן שניתן, שמיכות חמות ואפס לחץ במדרגות האבן. הברכיים שרדו בשמחה.״",
        body: "בחרנו בשדרוג חדר פרטי בהצעה. ראם הכיר בדיוק אילו בתי תה מציעים מקלחת סולארית חמה והוציא אותנו מוקדם לפני הערפל.",
        guideName: "ראם ת.",
        guideKey: "ram",
        helpfulCount: 19,
        replyAuthor: "פמבה ס. · מדריך מוביל",
        replyTime: "יומיים אחר כך",
        replyText:
          "3,200 המדרגות של אולרי מאתגרות גם בני עשרים — צעד איטי ויציב תמיד מנצח.",
      },
      {
        id: "rev-arjun",
        initials: "אפ",
        avatarTone: "dawn",
        author: "ארג׳ון פ., 38",
        locationDate: "בנגלורו · מרץ 2026",
        rating: 4,
        verifiedRef: "לדוגמה · מרדי הימאל · ST-2026-0144",
        personas: ["first-trek"],
        topics: ["pricing", "comfort"],
        quote:
          "״האישורים והלוגיסטיקה היו מדויקים. כוכב אחד ירד כי ה-Wi-Fi מעל 3,500 מ׳ היה חלש מאוד.״",
        body: "כל מה שהובטח בוצע בזמן, כולל שקילת תיקי הסבלים בתחילת השביל. החשמל והקליטה במחנה הגבוה היו מוגבלים — מומלץ סוללת גיבוי גדולה.",
        guideName: "אנג ד.",
        guideKey: "ang",
        helpfulCount: 22,
        replyAuthor: "אניטה מ. · תפעול",
        replyTime: "14 שעות אחר כך",
        replyText:
          "הערה הוגנת מאוד. הוספנו הערה מפורשת על מציאות הקליטה והטעינה במחנות הגבוהים.",
      },
      {
        id: "rev-eli-tamar",
        initials: "את",
        avatarTone: "rhodo",
        author: "אלי ותמר ש., 44",
        locationDate: "ירושלים · אפריל 2026",
        rating: 5,
        verifiedRef: "לדוגמה · לנגטנג · ST-2026-0261",
        personas: ["families", "israeli"],
        topics: ["kosher", "porters"],
        quote:
          "״המתבגרים הניחו את הטלפונים ושיחקו קלפים עם הסבל שלנו על כוס תה ג׳ינג׳ר בלאמה הוטל.״",
        body: "טיול בפסח הצריך שקיפות על אוכל פשוט ומנות יבשות מהעיר. ההצטיידות בקטמנדו והקצב המשפחתי עבדו מצוין.",
        guideName: "ראם ת.",
        guideKey: "ram",
        helpfulCount: 16,
        replyAuthor: "יונתן ק. · דסק ישראל",
        replyTime: "יום אחר כך",
        replyText:
          "אין כמו תה ג׳ינג׳ר וקלפים אחרי טיפוס ביער הרודודנדרון.",
      },
      {
        id: "rev-jonathan",
        initials: "גר",
        avatarTone: "blue",
        author: "ג׳ונתן ר., 41",
        locationDate: "מנצ׳סטר · מרץ 2026",
        rating: 3,
        verifiedRef: "לדוגמה · EBC · ST-2026-0188",
        personas: ["first-trek"],
        topics: ["comfort", "guide"],
        quote:
          "״ערפל בלוקלה עלה לנו ביומיים, ודינגבוצ׳ה הייתה קרה ופשוטה הרבה יותר ממה שדמיינתי.״",
        body: "פמבה היה רגוע וטיפל בשינויי הטיסות בשדה. עם זאת, השארתי רק יום רזרבה אחד לפני הטיסה הביתה ונאלצתי לשנות כרטיס. החדרים מעל 4,400 מ׳ ללא חימום.",
        guideName: "פמבה ס.",
        guideKey: "pemba",
        helpfulCount: 48,
        replyAuthor: "אניטה מ. · תפעול",
        replyTime: "19 שעות אחר כך",
        replyText:
          "תודה על הכנות. הוספנו אזהרה בולטת להשארת יומיים רזרבה בקטמנדו והבהרה ברורה על טמפרטורות החדרים.",
      },
    ],
    spotlight: {
      eyebrow: "למה אנחנו מפרסמים גם ביקורות מורכבות",
      title: "זרקור על ביקורת 3 כוכבים.",
      subtitle:
        "אם כל הביקורות באתר הן 5 כוכבים זו פרסומת, לא מציאות. הנה דוגמה לביקורת מעורבת — והשיפורים התפעוליים שהיא מדגימה.",
      badge: "לדוגמה / להמחשה · ללא תמורה",
      ratingText: "3.0 / 5",
      refBadge: "לדוגמה · EBC · ST-2026-0188",
      tags: ["טרק ראשון", "עיכוב מזג אוויר", "נוחות", "מדריך"],
      headline: "״ערפל בלוקלה עלה לנו ביומיים, ודינגבוצ׳ה הייתה קרה ופשוטה הרבה יותר ממה שדמיינתי.״",
      body1:
        "חשוב להיות הוגן עם פמבה: הוא היה שקט, בדק חמצן כל ערב וטיפל בתור של חברת התעופה. ובכל זאת, סגרתי רק יום רזרבה אחד לפני הטיסה הביתה, ועיכוב של 36 שעות בלוקלה אילץ אותי לשלם על שינוי כרטיס.",
      body2:
        "בנוסף, החדרים בדינגבוצ׳ה היו נקיים אבל לא מחוממים ובסביבות 2 מעלות בלילה. תמונות שיווקיות גורמות לבתי התה להיראות חמימים יותר מהמציאות מעל 4,400 מ׳.",
      author: "ג׳ונתן ר., 41",
      authorMeta: "מנצ׳סטר · טרק סולו · דוגמה להמחשה",
      guideLabel: "מדריך: פמבה ס.",
      replyAuthor: "אניטה מ. · מנהלת תפעול",
      replyRole: "תצוגת מענה תפעולי",
      replyTime: "19 שעות אחר כך",
      replyIntro:
        "מזג האוויר בלוקלה אינו בשליטתנו, אבל הכנה כנה מראש היא כן האחריות שלנו. אלו הלקחים המיושמים:",
      changesHeading: "צעדי שיפור תפעוליים",
      changes: [
        {
          title: "התראת 2 ימי רזרבה בקטמנדו",
          desc: "כל הצעת מחיר לחומבו מדגישה ימי גיבוי מומלצים במרץ ובאוקטובר.",
        },
        {
          title: "תיאום ציפיות לחדרים קרים",
          desc: "פירוט טמפרטורות לילה והנחיית שק שינה ל-10°C- מעל 4,000 מ׳.",
        },
        {
          title: "הדגשת כיסוי עיכוב טיסות ב-T-21",
          desc: "תזכורת ברורה לבדיקת סעיף עיכובי טיסה בביטוח הנסיעות.",
        },
      ],
      shippedBadge: "תהליך לדוגמה · 3 תיקונים מומחשים",
      statsCards: [
        { label: "שיעור 3 כוכבים לדוגמה", value: "9 / 474", badge: "1.9% להמחשה" },
        { label: "שיעור 2 כוכבים לדוגמה", value: "2 / 474", badge: "0.4% להמחשה" },
        { label: "מענה שמי תוך 48 שעות", value: "100%", badge: "SLA מוצע", isProposed: true },
      ],
    },
    topicScores: {
      eyebrow: "ציון לפי נושא · להמחשה",
      title: "איפה אנחנו מצטיינים — ואיפה הגובה מורגש.",
      subtitle:
        "ציוני הנוחות יורדים מעל 4,400 מ׳ בכל טרק באוורסט. הצגת תתי-ציונים מונעת השוואה מטעה בין מלון לבית תה אלפיני.",
      chips: ["474 ביקורות להמחשה", "תיוג נושאי מובנה"],
      rows: [
        { label: "מדריך והובלה", score: "4.94", pct: 98.8 },
        { label: "יחס לסבלים", score: "4.92", pct: 98.4 },
        { label: "גובה ובטיחות", score: "4.91", pct: 98.2 },
        { label: "הגינות מחיר", score: "4.89", pct: 97.8 },
        { label: "אוכל וכשרות", score: "4.78", pct: 95.6, ember: true },
        { label: "נוחות בבתי התה", sub: "נמוכה יותר מעל 4,400 מ׳", score: "4.52", pct: 90.4, ember: true },
      ],
    },
    verifyPolicy: {
      eyebrow: "מדיניות נגד ביקורות מזויפות",
      title: "איך אנחנו מאמתים כל ביקורת.",
      subtitle:
        "אין תיבת תגובות פתוחה שבה כל אחד יכול להשאיר 5 כוכבים. ארבעה שלבים מפרידים בין סיום הטרק לתג מאומת.",
      steps: [
        {
          step: "שלב 01 · אחרי הטרק",
          title: "הזמנה מקושרת להזמנה",
          desc: "48 שעות לאחר יום השביל האחרון נשלח קישור ייחודי רק לאימייל של הזמנה שהושלמה.",
        },
        {
          step: "שלב 02 · נעילת מטא-דאטה",
          title: "מסלול ומדריך מוצמדים",
          desc: "המסלול, חודש היציאה והמדריך המשויך נמשכים אוטומטית מרשומת ההזמנה.",
        },
        {
          step: "שלב 03 · ללא סינון ציונים",
          title: "פרסום מ-1★ עד 5★",
          desc: "דירוגים נמוכים אינם מוסתרים. מוסרים רק ספאם, מידע רפואי אישי או תוכן פוגעני.",
        },
        {
          step: "שלב 04 · אחריותיות",
          title: "מענה שמי ותיקון",
          desc: "צוות התפעול מגיב בשמו המלא ומציין שינויים שנעשו לצד הביקורת.",
        },
      ],
      bannerText:
        "אוטומציית האימות ו-SLA למענה תוך 48 שעות הם תהליכים מוצעים (Proposed) הממתינים לאישור תפעולי. קישורי TripAdvisor ו-Google: [לאספקה].",
      bannerFlag: "SLA מוצע",
    },
    cta: {
      eyebrow: "רוצים לשאול שאלה חדה יותר?",
      title: "הכירו את המדריך לפני שמתחייבים.",
      subtitle: "עברו על פרופיל המדריכים להמחשה או בדקו את מסמכי הרישוי והתלונות.",
      btnGuides: "הכירו את המדריכים",
      btnCreds: "רישיונות והסמכות",
    },
  },
  honestPricing: {
    metaTitle: "מחיר שקוף והוגן: לאן הולך כל דולר | שלום טרקס",
    metaDescription:
      "לוח תמחור שקוף אינטראקטיבי: פירוט EBC $1,890, ABC $1,140, Langtang $860 בגרף טבעת, שכר סבלים, השוואה להצעות זולות, מדריך טיפים ונעילת מחיר בדולר.",
    eyebrow: "ספר תמחור שקוף · ללא חומת אימייל",
    title: "כל דולר במסלול, מפורט עד הסנט.",
    subtitle:
      "הצעות מחיר זולות בכותרת נראות משתלמות עד שמוסיפים בקטמנדו אישורים, טיסות ללוקלה, שכר סבלים ו-36 ארוחות. כאן הכל פתוח מראש.",
    heroCtaLedger: "לפירוט המלא",
    heroCtaBuilder: "בנו הצעה מותאמת",
    heroCardTitle: "EBC קלאסי · הכל כלול",
    heroCardBadge: "להמחשה",
    heroMinis: [
      { label: "סה״כ סמכותי", value: "$1,890", sub: "USD · לאדם" },
      { label: "נעילת מחיר", value: "14 ימים", sub: "מהנפקת הצעה כתובה" },
      { label: "מקדמת שריון", value: "20%", sub: "$378 · ללא עמלת פיצול" },
      { label: "טיפים מומלצים", value: "~$150", sub: "הנחיה, לא חיוב אוטומטי" },
    ],
    heroNote:
      "הסכומים המוצגים הם פירוט לדוגמה לצורך שקיפות תכנונית. הצעות חיות מחושבות לפי תאריכים, גודל קבוצה ועלות אישורים עדכנית.",
    breakdownEyebrow: "01 · לאן הכסף הולך",
    breakdownTitle: "קבלה פתוחה עד הדולר האחרון.",
    daySplitBefore: "חלוקת ",
    daySplitAfter: " ימים",
    tabsAriaLabel: "בחירת פירוט עלות לפי מסלול",
    donutAriaTemplate: "גרף טבעת לפירוט עלויות {title}",
    ctaBannerAlt: "שביל הימלאיה באור זריחה",
    accountedLabel: "100.0% מפורט",
    allInLabel: "USD · הכל כלול / אדם",
    summaryGroupsLabel: ["שביל ואישורים", "בטיחות ותפעול", "מרווח"],
    routes: [
      {
        id: "ebc",
        chipLabel: "EBC קלאסי · $1,890",
        ledgerTitle: "אוורסט בייס קמפ קלאסי · 14 ימים",
        ledgerSub: "פירוט להמחשה למטייל (מבוסס על 2+ מטיילים)",
        refCode: "ST-LEDGER-EBC",
        totalUsd: 1890,
        days: 14,
        depositUsd: 378,
        tipGuideUsd: "~$150",
        trailPct: "86.8%",
        opsPct: "10.6%",
        marginPct: "2.6%",
        items: [
          { title: "בתי תה וארוחות", desc: "12 לילות בהרים (חדר זוגי) + 3 ארוחות ביום (~36 ארוחות)", amountUsd: 684, pct: 36.2, color: "#0b1628" },
          { title: "טיסות קטמנדו ⇄ לוקלה", desc: "טיסות הרים הלוך-חזור + מיסי שדה וכבודה", amountUsd: 436, pct: 23.1, color: "#24476b" },
          { title: "מדריך מוסמך", desc: "14 ימי שכר מדריך, אוכל, לינה, טיסה וביטוח", amountUsd: 280, pct: 14.8, color: "#4fc3e0" },
          { title: "שכר סבל, ביטוח וציוד", desc: "סבל 1 ל-2 מטיילים · תקרת 20 ק״ג · ציוד חורף", amountUsd: 190, pct: 10.1, color: "#e8603c" },
          { title: "בטיחות, מד חמצן ותקשורת", desc: "בדיקות SpO₂ יומיות, יומן LLS, ערכה ולוויין", amountUsd: 110, pct: 5.8, color: "#c2416b" },
          { title: "תפעול וליווי מקומי", desc: "תדריך בטאמל, מוקד חילוץ והעברות בקטמנדו", amountUsd: 90, pct: 4.8, color: "#3a6690" },
          { title: "אישורים ושמורות", desc: "פארק סגארמאטה + אגרת מועצת חומבו", amountUsd: 50, pct: 2.6, color: "#7fd6ec" },
          { title: "מרווח / גיבוי תפעולי", desc: "עתודה קטנה לשינויי שער ושיבושים קלים", amountUsd: 50, pct: 2.6, color: "#d6cfc4" },
        ],
        footNote: "סכום מדויק של כל 8 השורות בדולר ארה״ב.",
      },
      {
        id: "abc",
        chipLabel: "ABC · $1,140",
        ledgerTitle: "אנאפורנה בייס קמפ · 10 ימים",
        ledgerSub: "פירוט להמחשה למטייל (מבוסס על 2+ מטיילים)",
        refCode: "ST-LEDGER-ABC",
        totalUsd: 1140,
        days: 10,
        depositUsd: 228,
        tipGuideUsd: "~$105",
        trailPct: "85.1%",
        opsPct: "11.4%",
        marginPct: "3.5%",
        items: [
          { title: "בתי תה וארוחות", desc: "8 לילות בהרים (חדר זוגי) + 3 ארוחות ביום (~24 ארוחות)", amountUsd: 420, pct: 36.8, color: "#0b1628" },
          { title: "העברות ג׳יפ וכביש (פוקרה ⇄ שביל)", desc: "ג׳יפים לתחילת המסלול ונסיעה מקטמנדו לפוקרה", amountUsd: 145, pct: 12.7, color: "#24476b" },
          { title: "מדריך מוסמך", desc: "10 ימי שכר מדריך, אוכל, לינה וביטוח", amountUsd: 210, pct: 18.4, color: "#4fc3e0" },
          { title: "שכר סבל, ביטוח וציוד", desc: "סבל 1 ל-2 מטיילים · תקרת 20 ק״ג · ציוד חורף", amountUsd: 155, pct: 13.6, color: "#e8603c" },
          { title: "בטיחות, מד חמצן ותקשורת", desc: "בדיקות SpO₂ יומיות, ערכת עזרה ראשונה וקשר", amountUsd: 70, pct: 6.1, color: "#c2416b" },
          { title: "תפעול וליווי מקומי", desc: "תדריך בטאמל/פוקרה וליווי לוגיסטי", amountUsd: 60, pct: 5.3, color: "#3a6690" },
          { title: "אישורים (ACAP + e-TIMS)", desc: "שמורת אנאפורנה + רישום e-TIMS", amountUsd: 40, pct: 3.5, color: "#7fd6ec" },
          { title: "מרווח / גיבוי תפעולי", desc: "עתודה לשיבושי דרך קלים", amountUsd: 40, pct: 3.5, color: "#d6cfc4" },
        ],
        footNote: "ללא טיסות לוקלה — גישה יבשתית שומרת על עלות צפויה.",
      },
      {
        id: "langtang",
        chipLabel: "לנגטנג · $860",
        ledgerTitle: "עמק לנגטנג · 8 ימים",
        ledgerSub: "פירוט להמחשה למטייל (מבוסס על 2+ מטיילים)",
        refCode: "ST-LEDGER-LNG",
        totalUsd: 860,
        days: 8,
        depositUsd: 172,
        tipGuideUsd: "~$85",
        trailPct: "83.7%",
        opsPct: "12.8%",
        marginPct: "3.5%",
        items: [
          { title: "בתי תה וארוחות", desc: "6 לילות בהרים (חדר זוגי) + 3 ארוחות ביום (~18 ארוחות)", amountUsd: 300, pct: 34.9, color: "#0b1628" },
          { title: "נסיעה יבשתית (קטמנדו ⇄ סיאברובסי)", desc: "ג׳יפ הלוך-חזור — ללא טיסות פנים", amountUsd: 110, pct: 12.8, color: "#24476b" },
          { title: "מדריך מוסמך", desc: "8 ימי שכר מדריך, אוכל, לינה וביטוח", amountUsd: 165, pct: 19.2, color: "#4fc3e0" },
          { title: "שכר סבל, ביטוח וציוד", desc: "סבל 1 ל-2 מטיילים · תקרת 20 ק״ג · ציוד חורף", amountUsd: 105, pct: 12.2, color: "#e8603c" },
          { title: "בטיחות, מד חמצן ותקשורת", desc: "בדיקות SpO₂ יומיות, ערכת עזרה ראשונה וקשר", amountUsd: 60, pct: 7.0, color: "#c2416b" },
          { title: "תפעול וליווי מקומי", desc: "תדריך בטאמל ותיאום מלונות", amountUsd: 50, pct: 5.8, color: "#3a6690" },
          { title: "אישורים (פארק לנגטנג + e-TIMS)", desc: "כניסה לפארק לאומי + כרטיס e-TIMS", amountUsd: 40, pct: 4.7, color: "#7fd6ec" },
          { title: "מרווח / גיבוי תפעולי", desc: "עתודה תפעולית ומרווח לדרכים", amountUsd: 30, pct: 3.5, color: "#d6cfc4" },
        ],
        footNote: "גישה יבשתית הופכת את לנגטנג לחסין מעיכובי טיסות הרים.",
      },
    ],
    porterBand: {
      eyebrow: "02 · מחויבות לשכר הסבלים",
      title: "שכר הוגן לאנשים שנושאים את הקילומטרים הקשים ביותר.",
      subtitle:
        "הצעות מחיר זולות חוסכות תמיד קודם כל על הסבלים. אצלנו שכר, ביטוח וציוד קור מופיעים בשורה גלויה בהצעה.",
      tiles: [
        { title: "שכר יומי מפורסם", desc: "רצפת שכר מאומתת · ללא התמקחות", placeholder: "[NPR/day לאספקה]" },
        { title: "חוק משקל מרבי 20 ק״ג", desc: "10 ק״ג למטייל (יחס 1:2), נבדק על משקל בתחילת השביל." },
        { title: "כיסוי רפואי וחילוץ", desc: "פוליסת תאונות ופינוי פעילה לפני היציאה." },
        { title: "תקציב ציוד קור", desc: "מעיל מבודד, נעלי הרים, כפפות, משקפי UV ושק שינה." },
      ],
      cardEyebrow: "איך עובד סעיף $190 / מטייל",
      cardAuditFlag: "ביקורת שנתית · מוצע",
      cardAmount: "$380",
      cardSub: "מיועד לסבל (14 ימים, זוג מטיילים)",
      cardRows: [
        { label: "שכר יומי × 14 ימים", value: "[NPR/day לאספקה]", placeholder: true },
        { label: "3 ארוחות חמות ולינה בבתי תה", value: "כלול" },
        { label: "טיסה ללוקלה / תחבורה", value: "כלול" },
        { label: "פוליסת ביטוח לטרק", value: "כלול" },
        { label: "תוספת בלאי ציוד עונתי", value: "כלול" },
      ],
      cardFoot: "טיפים משולמים ישירות לסבלים בנוסף לשכר — לעולם לא במקומו.",
    },
    comparison: {
      eyebrow: "03 · השוואה הוגנת",
      title: "מה הצעות זולות משמיטות מול חבילה מלאה.",
      subtitle:
        "השוואה כללית המדגימה סעיפים נפוצים שחסרים במחיר כותרת נמוך בנפאל — ללא ציון מתחרה מסוים.",
      colItem: "סעיף (דוגמת EBC 14 ימים)",
      colLow: "הצעת כותרת זולה טיפוסית",
      colUs: "שלום טרקס הכל כלול ($1,890)",
      rows: [
        { item: "אישורי סגארמאטה + חומבו", low: "לעיתים לא כלול (+~$50 במזומן)", lowKind: "x", us: "כלול ומונפק מראש ($50)", usKind: "ok" },
        { item: "טיסות קטמנדו ⇄ לוקלה", low: "מסומן כ״תוספת״ (+$400–$460)", lowKind: "x", us: "כלול עם כבודה ($436)", usKind: "ok" },
        { item: "ארוחות על השביל (3/יום, ~36)", low: "תשלום עצמי (+$360–$480)", lowKind: "x", us: "כלול עם הלינה ($684)", usKind: "ok" },
        { item: "מדריך מוסמך (14 ימים)", low: "לעיתים פרילנסר ללא ארוחות", lowKind: "note", us: "מדריך קבוע + הוצאות ($280)", usKind: "ok" },
        { item: "סבל (1:2) שכר, ביטוח וציוד", low: "תוספת אופציונלית (+$220–$320)", lowKind: "x", us: "כלול עם תקרת 20 ק״ג ($190)", usKind: "ok" },
        { item: "בדיקת SpO₂ יומית ויומן LLS", low: "לא סטנדרטי בהצעות זולות", lowKind: "x", us: "כלול כל ערב", usKind: "ok" },
        { item: "ערכת עזרה ראשונה ולוויין", low: "בסיסי; לוויין בתשלום נפרד", lowKind: "note", us: "כלול בקבוצה ($110)", usKind: "ok" },
        { item: "תדריך בטאמל והעברות שדה", low: "כיוון אחד או מונית בנפרד", lowKind: "note", us: "כלול בתפעול ($90)", usKind: "ok" },
        { item: "טיפול בעיכובי טיסה בלוקלה", low: "באחריות המטייל בלבד", lowKind: "note", us: "מוקד התפעול מטפל בתור", usKind: "ok" },
        { item: "טיפים מומלצים לצוות", low: "כמעט לא מוזכר מראש", lowKind: "x", us: "הנחיה גלויה (~$150), לא מחויב", usKind: "note" },
      ],
      footTitle: "הוצאה מציאותית משוערת",
      footSub: "לפני טיסות בינלאומיות, ויזה וביטוח",
      footLowVal: "$990 פיתוי ← ~$2,020–$2,300",
      footLowSub: "מחיר בסיס + הוצאות שהוחרגו",
      footUsVal: "$1,890 USD",
      footUsSub: "כל סעיף כלול נעול בקבלה",
      excludedTitle: "לא כלול ב-$1,890 (כדי שלא יהיו הפתעות):",
      excludedBadge: "משולם ישירות על ידכם",
      excludedItems: [
        "טיסות בינלאומיות",
        "ויזת תייר לנפאל (~$30–$50)",
        "ביטוח חילוץ בגובה רב",
        "מקלחות חמות, Wi-Fi וטעינה בבתי התה",
        "אלכוהול, חטיפים ובקבוקי מים",
        "שדרוג לחדר פרטי (אופציונלי)",
        "טיפים מרצון לצוות (~$150 המלצה)",
      ],
    },
    tipping: {
      eyebrow: "04 · מדריך טיפים שקוף",
      title: "נוהג הטיפים בנפאל, מוסבר לפני הנחיתה.",
      subtitle:
        "טיפים הם הוקרת תודה מקובלת לצוות — תמיד לפי שיקול דעתכם, נמסרים ישירות במעטפה בסיום הטרק ולעולם אינם מוספים אוטומטית לחשבונית.",
      cards: [
        {
          role: "מדריך מוביל מוסמך",
          rate: "$12–$15",
          unit: "/ יום (קופת קבוצה)",
          desc: "מתחלק בין חברי הקבוצה. לזוג בטרק EBC של 14 יום, כ-$85–$105 לאדם.",
          approx: "מעטפה משוערת לקבוצה: $170–$210",
        },
        {
          role: "עוזר מדריך (קבוצות 5+)",
          rate: "$8–$10",
          unit: "/ יום (קופת קבוצה)",
          desc: "מצטרף בקבוצות גדולות לליווי מאסף. בחלוקה ל-5: כ-$22–$28 לאדם.",
          approx: "מעטפה משוערת לקבוצה: $112–$140",
        },
        {
          role: "סבל (1 לכל 2 מטיילים)",
          rate: "$8–$10",
          unit: "/ יום (לסבל)",
          desc: "מתחלק בין שני מטיילים החולקים סבל. ל-14 ימים, כ-$55–$70 לאדם.",
          approx: "מעטפה משוערת לסבל: $112–$140",
        },
      ],
      note: "תקציב טיפים מומלץ למטייל ב-EBC (בזוג): ~$150 סך הכל. מומלץ למשוך רופי נפאלי בקטמנדו — כספומטים בנמצ׳ה מתרוקנים לעיתים.",
      badge: "אופציונלי תמיד · ישירות לצוות",
    },
    lockFx: {
      lockEyebrow: "05 · נעילת מחיר ל-14 יום",
      lockRef: "תמונת מצב ST-...",
      lockTitle: "קחו שבועיים להחליט — המחיר נשאר יציב.",
      lockText:
        "הצעת מחיר כתובה נועלת את הסכום בדולר ל-14 ימים קלנדריים כדי שתוכלו לבדוק רישיונות וטיסות בלי טיימר לחץ מלאכותי.",
      lockBadges: ["ללא טיימר לחץ", "ללא תוספות מפתיעות"],
      lockProposed: "תנאים מוצעים",
      fxEyebrow: "מטבע סמכותי",
      fxBadge: "דולר (USD) סמכותי",
      fxTitle: "החשבונית בדולר. השקל להמחשה בלבד.",
      fxText:
        "כל חוזה, קבלה והחזר מחושבים בדיוק בסנטים של USD. איננו ממציאים או מדמים שערי המרה חיים לשקל או רופי.",
      fxAuthLabel: "מחיר הטרק הסמכותי",
      fxAuthSub: "נעול בחוזה",
      fxAuthVal: "$1,890.00 USD",
      fxIlsLabel: "הערכה לתצוגה בשקלים",
      fxIlsSub: "אינה חלה בסליקה",
      fxIlsPlaceholder: "[שער חי לאספקה]",
    },
    schedule: {
      eyebrow: "06 · לוח תשלומים",
      title: "בחרו את קצב התשלום. אותו סכום סופי.",
      subtitleNote: "ללא עמלת פריסה · מנגנון הגנת מקדמה:",
      plans: [
        {
          id: "deposit",
          badge: "הנפוץ ביותר",
          title: "מקדמה של 20%",
          desc: "שריון אישורים, מדריך ומקום ביציאה. היתרה משולמת לפני היציאה.",
          steps: [
            { label: "היום (יום 0) · 20%", amount: "$378" },
            { label: "יתרה לפני יציאה · 80%", amount: "$1,512" },
          ],
          totalLabel: "סה״כ USD",
          totalVal: "$1,890",
        },
        {
          id: "split",
          badge: "אפשרות מוצעת",
          title: "פריסה ל-3 פעימות",
          desc: "חלוקת עלות התכנון לשלוש אבני דרך ללא תוספת ריבית.",
          steps: [
            { label: "היום (יום 0) · 20%", amount: "$378" },
            { label: "90 יום לפני · 40%", amount: "$756" },
            { label: "45 יום לפני · 40%", amount: "$756" },
          ],
          totalLabel: "סה״כ USD",
          totalVal: "$1,890",
        },
        {
          id: "full",
          badge: "קבלה אחת",
          title: "תשלום מלא מראש",
          desc: "הסדרת כל הסכום הסמכותי בדולר בהעברה אחת.",
          steps: [
            { label: "היום (יום 0) · 100%", amount: "$1,890" },
            { label: "תשלומי המשך", amount: "$0" },
          ],
          totalLabel: "סה״כ USD",
          totalVal: "$1,890",
        },
      ],
    },
    cta: {
      eyebrow: "בלי צורך באימייל כדי לראות מחיר",
      title: "רוצים את הפירוט הזה לתאריכים שלכם?",
      subtitle:
        "הוסיפו או הסירו חדרים פרטיים, יחס סבלים או ימי מנוחה בבונה המסלולים ונעלו הצעת מחיר ל-14 יום.",
      btnBuilder: "פתיחת בונה המסלולים",
      btnRules: "למדריך חוקי הטרקים בנפאל",
    },
  },
  rules: {
    metaTitle: "חוקי הטרקים והאישורים בנפאל | שלום טרקס",
    metaDescription:
      "מדריך ברור בעברית לחוק המדריך החובה משנת 2023, אישורי חומבו מול ACAP+e-TIMS ואזורי הגבלה (RAP), תהליך e-TIMS ב-4 שלבים, פיקדונות פסגות ורשימת מסמכים.",
    eyebrow: "מדריך ברור בעברית · ללא חומת אימייל",
    title: "חוקי הטרקים בנפאל, מוסברים בלי בירוקרטיה.",
    subtitle:
      "חובת מדריך מוסמך, ההבדל בין חומבו ל-e-TIMS, אישורי אזורים מוגבלים ופיקדון פסולת לפסגות — לפני שאתם מזמינים כרטיסי טיסה.",
    ctaBannerAlt: "עמק הימלאיה ושביל טרקים בנפאל",
    ctaPermits: "אישורים לפי אזור",
    ctaChecklist: "לרשימת המסמכים",
    summaryTitle: "תקציר ב-30 שניות",
    summaryBadge: "מבוסס מחקר שטח",
    summaryItems: [
      {
        num: "1",
        title: "נדרש מדריך מוסמך",
        text: "חובה משנת 2023 ברוב הפארקים הלאומיים והשמורות דרך סוכנות רשומה.",
      },
      {
        num: "2",
        title: "לכל עמק כרטיס משלו",
        text: "אוורסט (חומבו) ללא TIMS; אנאפורנה ולנגטנג עם e-TIMS; מנאסלו ומוסטנג דורשים RAP.",
      },
      {
        num: "3",
        title: "אימות מחודש ב-T-30",
        text: "אגרות ותקנות מתעדכנות מעת לעת — התייחסו לסכומים כהערכת תכנון משוערת.",
      },
    ],
    mandatory: {
      eyebrow: "01 · כלל מרכזי מאז 2023",
      badge: "בתוקף ברוב פארקי NTB",
      title: "חובת מדריך מוסמך דרך סוכנות רשומה.",
      body: "באפריל 2023 הפסיקה לשכת התיירות הנפאלית (NTB) טרקים עצמאיים לזרים ברוב הפארקים הלאומיים והשמורות. מטיילים זרים נדרשים למדריך בעל רישיון ממשלתי דרך סוכנות נפאלית רשומה (המנפיקה גם את כרטיס ה-e-TIMS). מועצת חומבו פסאנג לאמו מפעילה היתר מקומי עצמאי — יש לוודא אכיפה עדכנית לפני הטיסה ללוקלה.",
      tiles: [
        {
          title: "מטיילים לבד? עדיין אפשרי",
          text: "ניתן לצאת לבד עם מדריך 1:1 או להצטרף לקבוצה קטנה לחלוקת עלות המדריך.",
        },
        {
          title: "בנוי לחילוץ ובטיחות",
          text: "נקודות הביקורת מתעדות את המדריך כדי שמוקד קטמנדו והביטוח יידעו היכן אתם.",
        },
        {
          title: "הסוכנות חייבת להיות רשומה",
          text: "מדריך עצמאי ללא סוכנות רשומה אינו יכול להפיק כחוק e-TIMS או היתרי RAP.",
        },
      ],
      cardEyebrow: "מה בודקים ביום התדריך",
      cardBadge: "תדריך",
      cardSub: "בפגישת ההכנה בטאמל או בשיחת הווידאו, כרטיס הרישיון של המדריך כולל:",
      cardTitle: "רישיון מדריך טרקים (TREKKING GUIDE)",
      cardFieldLabel: "מספר רישיון",
      cardPlaceholder: "[DoT / NATHM No.]",
      cardFoot: "סוכנות רשומה · חותמת חידוש בתוקף",
      cardCta: "איך מאמתים אותנו",
    },
    permitsTable: {
      eyebrow: "02 · אישורים לפי אזור",
      title: "אילו כרטיסים צריך לכל עמק?",
      subtitle:
        "עלויות משוערות לזרים מוצגות ברופי נפאלי (NPR) עם הערכת דולר גסה — יש לאמת מול חוזרי הרשויות לפני היציאה.",
      badge: "קווים מנחים משוערים · NPR + USD",
      headers: ["אזור", "אישורים נדרשים", "TIMS / e-TIMS?", "אגרה רשמית משוערת", "קבוצה ומדריך"],
      rows: [
        {
          region: "אוורסט / חומבו",
          routes: "EBC · גוקיו · שלושה מעברים",
          permits: "כניסה לפארק סגארמאטה + היתר מועצת חומבו פסאנג לאמו",
          timsBadge: "לא נדרש",
          timsTone: "pend",
          timsNote: "היתר מקומי מחליף TIMS",
          fees: "NPR 3,000 + NPR 3,000",
          feesNote: "כ-~$45–$50 USD יחד · מתעדכן מעת לעת",
          minGroup: "מתאים גם למטייל 1",
          minNote: "מדריך מוסמך דרך סוכנות מומלץ / מוסדר",
        },
        {
          region: "אנאפורנה",
          routes: "ABC · סובב · פון היל",
          permits: "אישור שמורת אנאפורנה (ACAP) + e-TIMS",
          timsBadge: "נדרש e-TIMS",
          timsTone: "ok",
          timsNote: "מונפק דרך סוכנות רשומה",
          fees: "NPR 3,000 + NPR 2,000",
          feesNote: "כ-~$37–$40 USD יחד",
          minGroup: "מתאים גם למטייל 1",
          minNote: "חובת מדריך מוסמך דרך סוכנות רשומה",
        },
        {
          region: "לנגטנג",
          routes: "עמק · קיאנג׳ין רי · גוסאיקונדה",
          permits: "כניסה לפארק לנגטנג + e-TIMS",
          timsBadge: "נדרש e-TIMS",
          timsTone: "ok",
          timsNote: "מונפק דרך סוכנות רשומה",
          fees: "NPR 3,000 + NPR 2,000",
          feesNote: "כ-~$37–$40 USD יחד (נבדק בדהונצ׳ה)",
          minGroup: "מתאים גם למטייל 1",
          minNote: "חובת מדריך מוסמך דרך סוכנות רשומה",
        },
        {
          region: "מנאסלו",
          routes: "אזור מוגבל · לארקה לה",
          permits: "היתר אזור מוגבל (RAP) + MCAP + ACAP",
          timsBadge: "לא בשימוש",
          timsTone: "pend",
          timsNote: "RAP מחליף e-TIMS",
          fees: "RAP ~$75–$100 / שבוע",
          feesNote: "משתנה עונתית + MCAP ו-ACAP (~NPR 3,000 כ״א)",
          minGroup: "מינימום 2 מטיילים",
          minNote: "סוכנות רשומה + מדריך חובה מוחלטת",
          restricted: true,
        },
        {
          region: "מוסטנג העליון",
          routes: "אזור מוגבל · לו מנטנג",
          permits: "Upper Mustang RAP + ACAP",
          timsBadge: "לא בשימוש",
          timsTone: "pend",
          timsNote: "RAP מחליף e-TIMS",
          fees: "RAP ~$500 / 10 ימים",
          feesNote: "+~$50 ליום נוסף + ACAP NPR 3,000",
          minGroup: "מינימום 2 מטיילים",
          minNote: "סוכנות רשומה + מדריך חובה מוחלטת",
          restricted: true,
        },
      ],
      footLeft: "לאזרחי SAARC תעריף מופחת. סכומי הדולר הם אומדן לתכנון בלבד (לא שער המרה חי). לאימות עדכני:",
      footPlaceholder: "[קישור NTB / DoI לאספקה]",
      footRightBadge: "ההצעות כוללות אישורי פארק ו-e-TIMS רגילים",
    },
    etims: {
      eyebrow: "03 · איך עובד e-TIMS",
      title: "אישורים דיגיטליים, בארבעה שלבים פשוטים.",
      subtitle:
        "לא עומדים בתור במשרדי הממשלה בקטמנדו. כך עובר האישור האלקטרוני מהרישום ועד עמדת הביקורת בשביל.",
      steps: [
        {
          num: "שלב 01 · T-30 ימים",
          title: "העברת מסמכים פעם אחת",
          text: "סריקת דרכון, תמונת פספורט דיגיטלית, פוליסת ביטוח ואיש קשר לחירום.",
        },
        {
          num: "שלב 02 · דסק הסוכנות",
          title: "אנחנו רושמים את הרשימה",
          text: "צוות קטמנדו מזין תאריכים, מספר רישיון מדריך ופרטי הסוכנות.",
        },
        {
          num: "שלב 03 · הפקת QR",
          title: "עותק דיגיטלי + כרטיס מודפס",
          text: "מופק כרטיס e-TIMS עם קוד QR וגיבוי מנוילן בתדריך.",
        },
        {
          num: "שלב 04 · שער השביל",
          title: "סריקה מהירה בעמדות",
          text: "צוות הפארק סורק את הכרטיס בכניסה וביציאה מעמקים כמו סיאברובסי ובסיסהר.",
        },
      ],
    },
    peaks: {
      eyebrow: "04 · כללי טיפוס פסגות",
      title: "פיקדון פסולת מוחזר לפי גובה הפסגה.",
      subtitle:
        "טרקי בתי תה רגילים אינם דורשים זאת — רק היתרי טיפוס של NMA / DoT. הפיקדון מוחזר לאחר הוכחת פינוי פסולת מהמחנה.",
      badge: "נפרד מאגרת הטיפוס",
      headers: ["קטגוריית פסגה", "דוגמאות פסגות", "פיקדון משוער (USD)", "רשות", "הערת שחרור"],
      rows: [
        { category: "פסגות טרקים NMA (< 6,500 m)", peaks: "איילנד פיק, מרה פיק, לובוצ׳ה איסט", deposit: "~$500", authority: "NMA", note: "מוחזר לאחר הטיפוס" },
        { category: "משלחות 6,501 – 7,000 m", peaks: "בארונטסה ודומותיה", deposit: "~$1,000", authority: "DoT", note: "אישור קצין קישור ופסולת" },
        { category: "7,001 – 8,000 m ואמא דאבלאם", peaks: "אמא דאבלאם (6,812 m)", deposit: "~$2,000", authority: "DoT", note: "חתימת SPCC / DoT", ember: true },
        { category: "פסגות 8,000 m נוספות", peaks: "מנאסלו, צ׳ו אויו, אנאפורנה I", deposit: "~$3,000", authority: "DoT", note: "יומן מסירה רשמי", ember: true },
        { category: "הר אוורסט (8,849 m)", peaks: "אוכף דרום / צד נפאל", deposit: "~$4,000", authority: "DoT", note: "תקן 8 ק״ג למטפס", ember: true },
      ],
      footnote:
        "הנחיות משוערות לקבוצה/היתר, בנפרד מאגרת הפסגה העונתית. יש לאמת מול NMA / DoT לפני הזמנה.",
    },
    checklist: {
      eyebrow: "05 · הכנת הניירת",
      title: "רשימת מסמכים נדרשים.",
      subtitle: "סמנו מה כבר מוכן אצלכם כדי לעבור ביקורת גבולות ואישורי שמורה בלי עיכובים.",
      progressLabel: "מוכנות מסמכים",
      progressCountLabel: "מוכנים",
      progressHint: "הסימונים נשמרים בדפדפן בלבד.",
      items: [
        {
          id: "doc-1",
          title: "דרכון בתוקף של 6+ חודשים מעבר ליציאה",
          desc: "לפחות 2 עמודים ריקים למדבקת הוויזה והחותמות בנפאל.",
          badge: "חובה",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-2",
          title: "תמונות פספורט (דיגיטליות ומודפסות)",
          desc: "הביאו 2–4 תמונות 35 × 45 מ״מ פלוס קובץ JPG להנפקת e-TIMS ואישורים מקומיים.",
          badge: "חובה",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-3",
          title: "ויזת תייר לנפאל (15 / 30 / 90 יום)",
          desc: "ניתנת להנפקה בנחיתה בשדה בקטמנדו או מראש בפורטל ההגירה הרשמי.",
          badge: "חובה",
          tone: "ok",
          defaultDone: true,
        },
        {
          id: "doc-4",
          title: "פוליסת ביטוח חילוץ בגובה (PDF)",
          desc: "חובה שתכסה טרקים עד לגובה המרבי של המסלול (למשל 5,644 מ׳+) ופינוי במסוק.",
          badge: "נדרש טיפול",
          tone: "warn",
          defaultDone: false,
        },
        {
          id: "doc-5",
          title: "איש קשר לחירום והצהרה רפואית",
          desc: "מספר וואטסאפ של קרוב משפחה, אלרגיות וניסיון גובה קודם למדריך ולמוקד בלבד.",
          badge: "T-21 ימים",
          tone: "pend",
          defaultDone: false,
        },
      ],
    },
    timeline: {
      eyebrow: "06 · שינויי תקנות (2019–היום)",
      title: "איך התפתחו חוקי הטרקים בנפאל.",
      note: "סיכום שינויים מדווחים · יש לאמת מול פרסומים רשמיים",
      items: [
        { year: "2019", title: "כרטיס חומבו המקומי", desc: "מועצת חומבו פסאנג לאמו השיקה היתר מקומי במקום TIMS." },
        { year: "2020–21", title: "האצת הדיגיטציה", desc: "תקופת הקורונה האיצה מעבר למערכות רישום דיגיטליות." },
        { year: "אפריל 2023", title: "חובת מדריך", desc: "NTB קבעה חובת מדריך מוסמך דרך סוכנות רשומה ברוב הפארקים." },
        { year: "2024", title: "הרחבת e-TIMS", desc: "כרטיסי QR מונפקים דרך סוכנויות; חומבו מעדכנת בנפרד." },
        { year: "2025", title: "תקנות פסגות ופסולת", desc: "החמרת פיקוח פסולת בטיפוס והתאמות אגרות." },
        { year: "היום", title: "אימות ב-T-30", desc: "התקנות מתעדכנות — אנו מאמתים תנאים לפני הטיסה.", isNow: true },
      ],
    },
    faq: {
      eyebrow: "07 · שאלות נפוצות על תקנות",
      title: "תשובות ברורות לאזורים האפורים.",
      subtitle: "פורומים מצטטים לעיתים כללים ישנים. לחצו על כל שאלה לפירוט עדכני.",
      cta: "שאלו שאלת רגולציה",
      items: [
        {
          q: "האם מנוסים עדיין יכולים לצאת לבד לטרק בנפאל?",
          a: "כן — אך ברוב פארקי NTB לא ניתן להיכנס ללא מדריך כלל. ניתן לשכור מדריך פרטי 1:1 לתאריכים שלכם או להצטרף לקבוצה קטנה.",
        },
        {
          q: "האם צריך למסור את הדרכון הפיזי להנפקת אישורים?",
          a: "לאוורסט, אנאפורנה ולנגטנג מספיקה סריקה ברורה — הדרכון נשאר אצלכם. רק באזורי הגבלה (כמו מנאסלו ומוסטנג) ייתכן אימות פיזי במשרד ההגירה עם החזרה באותו יום.",
        },
        {
          q: "למה אוורסט בייס קמפ לא דורש כרטיס e-TIMS?",
          a: "המועצה המקומית בחומבו מנפיקה היתר אזורי משלה לצד כרטיס הכניסה לפארק סגארמאטה במקום e-TIMS.",
        },
        {
          q: "האם אפשר לטייל במנאסלו או מוסטנג כמטייל זר יחיד?",
          a: "לא. היתרי אזור מוגבל (RAP) של רשות ההגירה מחייבים מינימום שני מטיילים זרים יחד עם מדריך מוסמך וסוכנות רשומה.",
        },
        {
          q: "איך מוחזר פיקדון הפסולת בפסגות?",
          a: "בפסגות טיפוס (לא בטרקי בתי תה רגילים) מופקד פיקדון של ~$500–$4,000 המוחזר לאחר אישור החזרת הפסולת ממחנה הבסיס.",
        },
        {
          q: "מה קורה אם אגרת פארק משתנה אחרי ששילמתי מקדמה?",
          a: "שינויי מס או אגרה ממשלתיים חיצוניים לאחר הנפקת ההצעה מועברים בעלות הרשמית בלבד בצמוד לקבלה.",
        },
      ],
    },
    ctaBanner: {
      eyebrow: "אפס תורים במשרדי ממשלה",
      title: "אנחנו מגישים כל אישור לפני שאתם נוחתים בקטמנדו.",
      subtitle:
        "העבירו מסמכים פעם אחת מראש. המשרד בטאמל מטפל בכל אישורי הפארקים והשמורות כדי שהבוקר הראשון יתחיל בתה מסאלה ותדריך שקט.",
      btnTrips: "לכל המסלולים",
      btnContact: "דברו עם מוקד קטמנדו",
    },
  },
  impact: {
    metaTitle: "השפעה ורווחת סבלים | שלום טרקס",
    metaDescription:
      "חמשת תקני הסבלים בשטח (תקרת 20 ק״ג, שכר הוגן, ביטוח גובה, ציוד חורף וארוחות שוות), התחייבות Leave No Trace ופרויקטים קהילתיים מוצעים.",
    eyebrow: "אמנת השפעה ורווחת סבלים",
    title: "להשאיר עקבות בלבד. ולהרים את האנשים שנושאים את השביל.",
    subtitle:
      "כל אתר טרקים טוען לאתיקה. כאן מפורטים מגבלות המשקל, מדדי השכר, ציוד החורף והתחייבויות הסביבה — עם סימון שקוף לכל נתון להמחשה או יוזמה מוצעת.",
    chips: ["תקרת משקל: 20 ק״ג לסבל", "תיק 10 ק״ג למטייל", "ארוחות שוות בבקתה", "ביקורת: ממתין"],
    glanceTitle: "סטטוס האמנה",
    glanceBadge: "גרסה 1 · שקוף",
    glanceRows: [
      { label: "תקן תפעול בשטח", value: "תקרת 20 kg · 1:2", kind: "mono" },
      { label: "מדדי דוח שנתי", value: "להמחשה", kind: "warn" },
      { label: "פרויקטים קהילתיים", value: "מוצע", kind: "proposed" },
      { label: "תיעוד שכר וביטוח", value: "[לאספקה]", kind: "placeholder" },
    ],
    standards: {
      eyebrow: "תקני רווחת סבלים",
      title: "חמישה כללים שנאכפים בשער השביל, לא רק בברושור.",
      subtitle:
        "הסבלים מאפשרים את המסע בגובה. תנאים הוגנים כלולים בתוך המחיר — אף פעם לא תוספת מפתיעה בקטמנדו.",
      badge: "מוצג בכל הצעת מחיר",
      cards: [
        {
          num: "תקן 01",
          title: "תקרת משקל: 20 ק״ג סך הכל",
          desc: "סבל אחד נושא ציוד של שני מטיילים לכל היותר (10 ק״ג לתיק דאפל). התיקים נשקלים בתחילת השביל בלוקלה, סיאברובסי או נאיאפול.",
          kind: "weight",
        },
        {
          num: "תקן 02",
          title: "מדד שכר יומי הוגן",
          desc: "השכר נקבע מעל שכר המינימום של איגודי הטרקים בנפאל ומשולם ישירות — לעולם לא מוחלף בטיפים.",
          kind: "wage",
        },
        {
          num: "תקן 03",
          title: "ביטוח רפואי ופינוי בגובה",
          desc: "כל סבל מבוטח בביטוח פציעות, טיפול רפואי ופינוי מוטס עד לגובה המרבי של המסלול.",
          kind: "insurance",
        },
        {
          num: "תקן 04",
          title: "נעליים, מעיל וציוד לינה ראויים",
          desc: "בדיקה לפני היציאה מוודאת מעיל מבודד, שכבת רוח/גשם, נעלי הרים, משקפי UV ושק שינה מתאים לעונה.",
          kind: "gear",
          badges: ["מעיל רוח ושלג", "הגנת UV", "בדיקת נעליים"],
        },
        {
          num: "תקן 05",
          title: "ארוחות שוות ולינה חמה בבקתה",
          desc: "הסבלים אוכלים 3 ארוחות חמות ביום וישנים בחדרי לינה מסודרים בבתי התה — לעולם לא במסדרונות קרים.",
          kind: "dining",
          badges: ["3 ארוחות חמות ביום", "מיטה מסודרת", "כלול בהצעה"],
        },
      ],
      weightLegendOur: "תקרת שלום טרקס (10 + 10 ק״ג)",
      weightMax: "20 ק״ג מקס׳",
      weightLegendBad: "עומס יתר שנראה לעיתים בשוק",
      weightBadVal: "30–35 ק״ג ✕",
      wageLabel: "תעריף בסיס יומי (NPR)",
      wageTransparencyLabel: "שקיפות שכר",
      wageTransparencyVal: "מוצג בהצעה",
      insPartnerLabel: "חברת ביטוח",
      insPolicyLabel: "קידומת פוליסה",
      auditEyebrow: "איך מאמתים בשטח",
      auditTitle: "דברו איתנו מיד אם משהו חורג.",
      auditDesc:
        "צפו בשקילה בתחילת השביל, בדקו מול המדריך ודווחו ישירות למוקד קטמנדו בכל חשש.",
      auditRows: [
        { label: "שקילה בתחילת שביל", value: "תיעוד תפעול" },
        { label: "משוב סבלים סוף עונה", value: "אנונימי" },
        { label: "כתובת להסלמה", value: "[לאספקה]", placeholder: true },
      ],
    },
    kpis: {
      eyebrow: "מסגרת דיווח שנתית",
      title: "מדדי השפעה להמחשה",
      badge: "שומרי מקום לא מבוקרים",
      bannerTitle: "נתונים להמחשה בלבד עד לפרסום דוח שנתי מבוקר.",
      bannerText:
        "מספרים אלו מדגימים את פורמט הדיווח המתוכנן לאחר שנת פעילות מבוקרת — ואין לצטט אותם כנתונים מאומתים כיום.",
      bannerPlaceholder: "[דוח שנתי · מוצע]",
      cards: [
        { label: "תקרת משקל קשיחה", value: "20 kg", sub: "נוהל שטח (מקסימום 10 ק״ג למטייל)" },
        { label: "יחס סבל למטיילים", value: "1 : 2", sub: "סבל אחד לזוג מטיילים" },
        { label: "בקבוקי פלסטיק שנחסכו / שנה", value: "~4,200", sub: "לא מבוקר · להמחשה בלבד", tag: "illustrative" },
        { label: "יעד סבלים מבוטחים", value: "100%", sub: "ממתין לביקורת", tag: "placeholder" },
      ],
      scopeTitle: "מה יכלול הדוח השנתי שיפורסם",
      scopeText:
        "טווחי שכר אנונימיים, תקציב חידוש ציוד, חריגות שקילה בשטח, מספר פינויים ומתודולוגיית חישוב צמצום פלסטיק.",
      scopeReviewerLabel: "גוף מבקר:",
      scopeReviewerPlaceholder: "[מבקר לאספקה]",
    },
    lnt: {
      photoEyebrow: "התחייבות שבילים · ללא סיסמאות ריקות",
      photoTitle: "מילוי מים במקום פלסטיק חד-פעמי בחומבו, אנאפורנה ולנגטנג.",
      photoSub:
        "אנו כנים גם לגבי פליטות טיסה — טיסות ללוקלה יוצרות טביעת פחמן שאיננו מכסים בתגי קיזוז עמומים.",
      photoAlt: "עמק הימלאיה ושביל טרקים גבוה בנפאל",
      eyebrow: "Leave No Trace וצמצום פלסטיק",
      title: "מכניסים לתיק. מסננים מים. מוציאים מההר.",
      subtitle:
        "לעמקים הגבוהים אין מערך מחזור מסודר. ויתור על בקבוקי פלסטיק חד-פעמיים הוא הצעד המשמעותי ביותר בשביל.",
      pledges: [
        {
          title: "בקבוק רב-פעמי וטיהור מים",
          text: "שילוב בקבוק 1 ליטר עם פילטר או טבליות טיהור ומים רתוחים בבתי התה חוסך עשרות בקבוקים למטייל.",
        },
        {
          title: "שקית פסולת יבשה חזרה לקטמנדו",
          text: "עטיפות חטיפים, סוללות ריקות ומגבונים חוזרים איתנו מהשביל לנקודות איסוף בעיר.",
        },
        {
          title: "שמירה על השביל ואנרגיה מקומית",
          text: "הליכה בשביל המסומן למניעת סחף, תמיכה בבתי תה משפחתיים ומקלחות קצרות מעל קו העצים.",
        },
        {
          title: "כנות לגבי טיסות וטביעת רגל",
          text: "איננו טוענים ל״טרק נייטרלי מפחמן״. בלנגטנג ניתן לטייל בהגעה יבשתית ללא טיסת פנים כלל.",
        },
      ],
      swaps: [
        { step: "שלב 01 · מוותרים", title: "בקבוקי PET חד-פעמיים", desc: "נמנעים מקניית בקבוקי ליטר בכפרים הגבוהים." },
        { step: "שלב 02 · אורזים", title: "בקבוק 1 ל׳ + פילטר/טבליות", desc: "יחד עם שקית ייעודית לעטיפות וסוללות." },
        { step: "שלב 03 · ממלאים", title: "תחנות מים ותה רתוח", desc: "שימוש במים רתוחים או בתחנות מילוי בטוחות." },
        { step: "שלב 04 · מחזירים", title: "פסולת חזרה לקטמנדו", desc: "הוצאת סוללות ופסולת לא מתכלה מההר." },
      ],
    },
    community: {
      eyebrow: "פרויקטים קהילתיים · מוצע",
      title: "מה נרצה לקדם בשיתוף קהילתי — לאחר אישור שותפים.",
      subtitle:
        "לא נגבים או מובטחים כספים עבור מיזמים אלו עד לחתימת הסכמי שותפים, כללי פיקוח וקבלות שקופות.",
      cards: [
        {
          code: "יוזמה 01",
          title: "מלגות הכשרת WFR לסבלים בעונת השפל",
          desc: "מלגות מוצעות בקיץ ובחורף לסבלים מנוסים להתקדמות לעוזרי מדריך מוסמכים.",
          partnerLabel: "[שותף לאישור]",
          statusLabel: "עדיין לא פתוח",
        },
        {
          code: "יוזמה 02",
          title: "ברזי מים מסוננים ותיבות סוללות",
          desc: "מימון משותף מוצע לנקודות מילוי מים בטוחות ותיבות איסוף סוללות בכפרי השביל.",
          partnerLabel: "[שותף לאישור]",
          statusLabel: "עדיין לא פתוח",
        },
        {
          code: "יוזמה 03",
          title: "ספרי לימוד ומעילי חורף לבתי ספר בעמקים",
          desc: "תרומה וולונטרית מוצעת לאחר הטרק עם דוח קבלות שנתי — מופרדת מתמחור הטרק.",
          partnerLabel: "[שותף לאישור]",
          statusLabel: "עדיין לא פתוח",
        },
      ],
    },
    links: {
      eyebrow: "להעמיק בהוכחות",
      title: "תבדקו את הכסף. תבדקו את הניירת.",
      subtitle: "אמנת השפעה אינה שלמה בלי תמחור פתוח ורישום חוקי מאחוריה.",
      pricingBadge: "תמחור שקוף",
      pricingMonoTag: "קבלה פתוחה",
      pricingTitle: "לאן הכסף שלכם הולך בפועל",
      pricingDesc:
        "עברו שורה-אחר-שורה על שכר מדריכים, סבלים, אישורים, טיסות, בתי תה והנחיות טיפים.",
      pricingSampleLabel: "שורת סבל לדוגמה (EBC 14 יום, 1:2)",
      pricingSampleVal: "$190 / מטייל",
      pricingCta: "לתמחור השקוף המלא",
      credBadge: "רישיונות",
      credMonoTag: "רישוי ומשרד",
      credTitle: "רישיונות, איגודים והמשרד בקטמנדו",
      credDesc:
        "בדקו את שומרי המקום לרישוי ממשלתי, איגוד TAAN, המשרד בטאמל ובדיקת 6 השלבים.",
      credCta: "לדף האמון והרישיונות",
    },
  },
  guidesDir: {
    eyebrow: "מדריך המדריכים",
    title: "האנשים שמכירים כל פיתול בשביל.",
    subtitle:
      "סננו פרופילי מדריכים להמחשה לפי אזור, שפה, ניסיון והסמכה — וצפו בהסמכות ובמסלולים לדוגמה.",
    stats: [
      { value: "11 שנים", label: "ממוצע ניסיון*" },
      { value: "100%", label: "הכשרת עזרה ראשונה*" },
      { value: "3", label: "דוברי עברית*" },
      { value: "1", label: "מדריכה אישה*" },
    ],
    statsNote: "*מדדי צוות להמחשה בלבד עד לאספקת נתוני צוות מאומתים.",
    disclaimerText:
      "צוות להמחשה בלבד: כל שמות המדריכים, התמונות, מספרי הטרקים, הדירוגים ומשבצות הרישיון להלן הם שומרי מקום להמחשה עד לאספקת פרופילים מאומתים.",
    disclaimerBadge: "נתונים להמחשה",
    filterRegion: "אזור",
    filterLang: "שפה",
    filterExp: "ניסיון והתאמה",
    filterCert: "הסמכה",
    allRegions: "כל האזורים",
    allLangs: "כל שפה",
    allCerts: "כל ההסמכות",
    expAll: "כל הרמות",
    expFemale: "מדריכות נשים",
    exp5Plus: "5+ שנים",
    exp10Plus: "10+ שנים",
    showingTemplate: "מציג {shown} מתוך {total} פרופילים להמחשה",
    emptyTitle: "לא נמצאו מדריכים שתואמים לצירוף הסינון הזה.",
    emptyDesc: "אפסו מסנן אחד או יותר כדי לצפות בכל פרופילי המדריכים להמחשה.",
    resetBtn: "איפוס מסננים",
    heroAltPemba: "דיוקן להמחשה של המדריך המוביל פמבה ס.",
    heroAltSita: "דיוקן להמחשה של המדריכה סיטה ג.",
    heroAltTrail: "רכס הימלאיה בשביל הבוקר",
    impactBannerAlt: "סבלים ושביל ההימלאיה בעמק הרים",
    sortLabel: "מיון:",
    sortOptions: [
      { id: "exp", label: "ניסיון (גבוה–נמוך)" },
      { id: "treks", label: "טרקים שהודרכו" },
      { id: "alt", label: "גובה מרבי" },
    ],
    yearsShort: "שנים",
    treksLedLabel: "טרקים שהובלו",
    maxAltLabel: "שיא רגיל",
    expLabel: "ניסיון",
    licenceIdLabel: "מזהה רישיון",
    viewProfileBtn: "פרופיל מלא",
    callBtn: "תיאום שיחה",
    hireEyebrow: "איך אנחנו מגייסים ומכשירים",
    hireTitle: "אין הצמדה לזר בשדה התעופה בקטמנדו.",
    hireSub: "ארבעה כללי תפעול שנועדו לשמור מדריכים מנוסים איתנו מעונה לעונה.",
    hireBadge: "תנאי צוות מאושרים לפני השקה",
    hireSteps: [
      {
        step: "שלב 01",
        title: "ללא פרילנסרים לא בדוקים",
        desc: "כל מדריך מוביל מחזיק ברישיון DoT / NMA, המלצות שטח ובדיקת בטיחות פנימית.",
      },
      {
        step: "שלב 02",
        title: "רענוני WFR ומחלת גבהים",
        desc: "תרגול מעשי של עזרה ראשונה בשטח, קבלת החלטות ב-AMS, בדיקות SpO₂ ו-SOS.",
      },
      {
        step: "שלב 03",
        title: "תשלום הוגן ושימור",
        desc: "שכר יומי שקוף מעל המינימום, ביטוח תאונות מלא ותקציב ציוד חורף.",
      },
      {
        step: "שלב 04",
        title: "קשר ישיר לפני הטיסה",
        desc: "שיחת היכרות ישירה עם המדריך המשויך לפני סגירת היתרה.",
      },
    ],
    impactEyebrow: "רווחת סבלים והשפעה",
    impactTitle: "אף טרק לא צועד על זוג נעליים אחד.",
    impactDesc:
      "המדריכים מובילים את השביל — והסבלים נושאים את התיקים ושומרים על הקבוצה. ראו איך מגבלת 20 ק״ג, שכר וביטוח מופיעים בכל הצעה.",
    impactChips: ["תקרת 20 ק״ג לסבל", "שכר וביטוח סבלים מפורטים", "קרן קהילתית: מוצע"],
    impactCta: "לדף רווחת הסבלים המלא",
    impactPricingCta: "לתמחור השקוף",
    profile: {
      backLink: "לכל המדריכים · מדריך הצוות",
      illustrativeBadge: "פרופיל להמחשה · שומר מקום",
      licencePlaceholder: "[מס׳ רישיון לאספקה]",
      reviewsSampleNote: "ביקורות לדוגמה*",
      statsYears: "שנות הדרכה",
      statsTreks: "טרקים שהובלו (דוגמה)",
      statsMaxAlt: "גובה שיא קבוע",
      statsRegions: "אזורים מודרכים",
      philosophyEyebrow: "פילוסופיית השביל",
      videoEyebrow: "סרטון היכרות",
      videoBadge: "כתוביות עברית / EN",
      videoAudio: "תצוגה להמחשה",
      videoAlt: "רקע עמק הימלאיה לסרטון ההיכרות עם המדריך",
      videoPlayAria: "תצוגה מקדימה לסרטון היכרות להמחשה",
      certsEyebrow: "הסמכות מאומתות",
      certsTitle: "רישיונות והכשרות",
      certsPlaceholder: "כל המזהים והתאריכים להמחשה",
      certsHeaders: ["הסמכה", "גוף מנפיק", "מזהה / רישיון", "תוקף / רענון", "סטטוס"],
      certsFoot: "*סטטוסים להמחשה בלבד. בהזמנות חיות יוצגו פרטי ההסמכה המאומתים לפני היציאה.",
      departuresEyebrow: "לוח 2027–2028",
      departuresTitle: "יציאות לדוגמה עם המדריך",
      departuresSub: "מספרי מקומות להמחשה · ללא טיימרים מלאכותיים",
      departuresSeatNote: "תצוגת יציאות לדוגמה — לבחירת תאריכים מותאמים השתמשו בפנייה או בבונה המסלולים.",
      departuresBtn: "למסלול",
      reviewsEyebrow: "משוב מטיילים לדוגמה",
      reviewsTitle: "סיפורים להמחשה מהמסלולים",
      reviewsAll: "הכל",
      reviewsFirst: "טרק ראשון",
      reviewsIsraeli: "ישראלים",
      reviewsSolo: "סולו",
      sidebarReply: "מוקד קטמנדו משיב תוך < 2 ש׳",
      sidebarNotice: "פרופיל להמחשה: תיאום ישיר מול יומן המדריך ייפתח לאחר אספקת פרופילים מאומתים.",
      sidebarSlotLabel: "העדפת שיחת היכרות (15 דק׳)",
      sidebarHoldBtn: "פנייה לתיאום עם המדריך",
      sidebarWaBtn: "הודעת היכרות בוואטסאפ",
      sidebarChecks: [
        "ייעוץ חינם — ללא התחייבות או מקדמה",
        "ליווי ותדריך בעברית או באנגלית",
        "שקיפות מלאה בשיוך המדריך",
      ],
      sidebarOtherRegion: "מחפשים אזור אחר?",
      sidebarAllGuides: "לכל המדריכים",
      slots: [
        { id: "gslot-1", day: "א׳ / ג׳", time: "10:00 IST / 13:45 NPT" },
        { id: "gslot-2", day: "שלישי", time: "17:30 IST / 21:15 NPT" },
        { id: "gslot-3", day: "רביעי", time: "09:30 IST / 13:15 NPT" },
        { id: "gslot-4", day: "חמישי", time: "16:00 IST / 19:45 NPT" },
      ],
    },
  },
};

export function getTrustPagesCopy(locale: Locale): TrustPagesCopy {
  return locale === "he" ? he : en;
}
