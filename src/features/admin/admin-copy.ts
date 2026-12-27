import type { Locale } from "@/lib/i18n/config";

export type AdminCopyRole =
  | "ADMIN"
  | "CONTENT_MANAGER"
  | "PRICING_MANAGER"
  | "OPERATIONS"
  | "FINANCE"
  | "VIEWER";

export interface AdminCopy {
  nav: {
    eyebrow: string;
    portalTitle: string;
    commandCenterTag: string;
    viewLiveSite: string;
    quickJumpPlaceholder: string;
    collapseSidebar: string;
    expandSidebar: string;
    openMenu: string;
    groups: {
      operations: string;
      catalogGrowth: string;
      crmIntelligence: string;
    };
    tabs: {
      overview: string;
      enquiries: string;
      quotes: string;
      bookings: string;
      catalog: string;
      seo: string;
      customers: string;
      messages: string;
      reports: string;
    };
    roleLabels: Record<AdminCopyRole, string>;
    switchLanguage: string;
    switchLanguageAria: string;
    signOut: string;
    signOutFailed: string;
  };
  common: {
    all: string;
    noRecords: string;
    view: string;
    whatsapp: string;
    actions: string;
    status: string;
    filter: string;
    trekker: string;
    trekkers: string;
    days: string;
    flexible: string;
    close: string;
    cancel: string;
    done: string;
    readOnlyNote: string;
  };
  overview: {
    metaTitle: string;
    heading: string;
    subheading: string;
    signedInAs: string;
    roleBadgePrefix: string;
    quickLinksTitle: string;
    noSectionsTitle: string;
    noSectionsDesc: string;
    deniedBannerTitle: string;
    deniedBannerDesc: string;
    kpis: {
      totalEnquiries: string;
      pendingEnquiries: string;
      activeQuotes: string;
      acceptedQuotes: string;
      confirmedBookings: string;
      pendingBookings: string;
      publishedTrips: string;
      openDepartures: string;
      collectedRevenue: string;
      outstandingBalance: string;
    };
    sections: {
      enquiriesTitle: string;
      enquiriesDesc: string;
      quotesTitle: string;
      quotesDesc: string;
      bookingsTitle: string;
      bookingsDesc: string;
      catalogTitle: string;
      catalogDesc: string;
      reportsTitle: string;
      reportsDesc: string;
      auditTitle: string;
      auditDesc: string;
      directoryTitle: string;
      directoryDesc: string;
      openWorkspace: string;
      emptyEnquiries: string;
      emptyQuotes: string;
      emptyBookings: string;
      emptyDepartures: string;
      emptyAudit: string;
      seatsLabel: string;
      activeRulesLabel: string;
      totalTripsLabel: string;
      funnelViewsLabel: string;
      funnelBuilderLabel: string;
      funnelConfirmedLabel: string;
      quotedTotalLabel: string;
      customersCardTitle: string;
      customersCardDesc: string;
      messagesCardTitle: string;
      messagesCardDesc: string;
      seoTitle: string;
      seoDesc: string;
      seoScoreLabel: string;
      seoIndexedLabel: string;
      quickActionsTitle: string;
    };
  };
  seo: {
    metaTitle: string;
    heading: string;
    subtitle: string;
    kpis: {
      avgScore: string;
      indexedPages: string;
      noIndexPages: string;
      needsAttention: string;
    };
    filters: {
      all: string;
      STATIC_PAGE: string;
      TRIP: string;
      DESTINATION: string;
      searchPlaceholder: string;
    };
    actions: {
      newOverride: string;
      saveChanges: string;
      saving: string;
      deleteOverride: string;
      deleting: string;
      openSitemap: string;
      openRobots: string;
      cancel: string;
      addCustom: string;
    };
    form: {
      routeKey: string;
      entityType: string;
      entitySlug: string;
      metaTitleEn: string;
      metaTitleHe: string;
      metaDescEn: string;
      metaDescHe: string;
      ogTitleEn: string;
      ogTitleHe: string;
      ogDescEn: string;
      ogDescHe: string;
      ogImageUrl: string;
      canonicalUrl: string;
      keywords: string;
      robotsIndex: string;
      robotsFollow: string;
      structuredData: string;
      galleryPresets: string;
      unconfiguredHeading: string;
      tabEn: string;
      tabHe: string;
      tabTechnical: string;
      charsLabel: string;
      jsonValid: string;
      jsonInvalid: string;
      emptyJson: string;
    };
    preview: {
      serpHeading: string;
      ogHeading: string;
      previewEn: string;
      previewHe: string;
    };
    statuses: {
      OPTIMAL: string;
      NEEDS_ATTENTION: string;
      CRITICAL: string;
    };
    issues: Record<string, string>;
    messages: {
      savedSuccess: string;
      deletedSuccess: string;
      selectPrompt: string;
      noMatches: string;
      confirmDelete: string;
    };
  };
  enquiries: {
    metaTitle: string;
    totalEnquiries: string;
    pendingReview: string;
    quoted: string;
    tableTitle: string;
    statuses: Record<"ALL" | "PENDING" | "REVIEWING" | "QUOTED" | "CLOSED", string>;
    headers: {
      refDate: string;
      leadTraveler: string;
      trekParty: string;
      datesDuration: string;
      status: string;
      actions: string;
    };
    durationDaysSuffix: string;
    whatsappTitle: string;
    whatsappTemplatePrefix: string;
    viewQuoteBtn: string;
    actionsModal: {
      issueQuoteBtn: string;
      issuedTitle: string;
      modalTitle: string;
      baseRateLabel: string;
      durationLabel: string;
      adjustmentLabel: string;
      notesLabel: string;
      issuingBtn: string;
      submitBtn: string;
      invalidPriceError: string;
      issueFailedError: string;
    };
  };
  quotes: {
    metaTitle: string;
    totalQuotes: string;
    activeLocked: string;
    accepted: string;
    expired: string;
    tableTitle: string;
    statuses: Record<
      "ALL" | "ISSUED" | "ACCEPTED" | "CHANGES_REQUESTED" | "REJECTED" | "SUPERSEDED" | "EXPIRED",
      string
    >;
    headers: {
      quoteRefVer: string;
      customer: string;
      trekRoute: string;
      lockedTotal: string;
      status: string;
      actions: string;
    };
    validUntilLabel: string;
    perPaxLabel: string;
    reviseModal: {
      reviseBtn: string;
      revisionSuccessTitle: string;
      revisionSuccessDesc: string;
      viewRevisedBtn: string;
      modalTitle: string;
      baseLabel: string;
      adjustmentLabel: string;
      adjustmentPlaceholder: string;
      adjustmentHint: string;
      notesLabel: string;
      notesPlaceholder: string;
      termsLabel: string;
      defaultTerms: string;
      creatingBtn: string;
      submitBtn: string;
      reviseError: string;
    };
  };
  bookings: {
    metaTitle: string;
    totalBookings: string;
    permitsConfirmed: string;
    pendingDeposit: string;
    paidRevenue: string;
    tableTitle: string;
    statuses: Record<"ALL" | "PENDING_PAYMENT" | "CONFIRMED" | "CANCELLED" | "COMPLETED", string>;
    paymentOptions: Record<"DEPOSIT_ONLY" | "FULL_PAYMENT", string>;
    headers: {
      bookingRefDate: string;
      leadTraveler: string;
      trekRoute: string;
      paidBalance: string;
      status: string;
      actions: string;
    };
    departsLabel: string;
    paidLabel: string;
    balanceLabel: string;
    totalLabel: string;
    refundedLabel: string;
    whatsappTitle: string;
    paymentModal: {
      addPaymentBtn: string;
      successTitle: string;
      successDescPrefix: string;
      successDescSuffix: string;
      modalTitle: string;
      bookingLabel: string;
      amountLabel: string;
      outstandingLabel: string;
      methodLabel: string;
      methods: {
        BANK_WIRE: string;
        CASH: string;
        CREDIT_CARD: string;
      };
      notesLabel: string;
      notesPlaceholder: string;
      savingBtn: string;
      submitBtn: string;
      invalidAmountError: string;
      failedError: string;
    };
    bookingActions: {
      refundBtn: string;
      cancelBtn: string;
      cancelTitle: string;
      refundTitle: string;
      refundAmountLabel: string;
      maxLabel: string;
      reasonLabel: string;
      cancelPlaceholder: string;
      refundPlaceholder: string;
      savingBtn: string;
      confirmCancelBtn: string;
      saveRefundBtn: string;
      cancelFailedError: string;
      refundFailedError: string;
    };
  };
  catalog: {
    metaTitle: string;
    tabs: {
      trips: string;
      departures: string;
      addons: string;
      rules: string;
    };
    statuses: {
      published: string;
      draft: string;
      active: string;
      disabled: string;
    };
    departureStatuses: Record<"OPEN" | "LIMITED" | "FULL" | "CANCELLED", string>;
    ruleTypes: Record<
      "PROMO_CODE" | "GROUP_DISCOUNT" | "SEASONAL_SURCHARGE" | "LOCAL_DISCOUNT",
      string
    >;
    calcMethods: Record<"PERCENTAGE" | "FIXED_CENTS" | "PER_PERSON_CENTS", string>;
    addonTypes: Record<"PER_PERSON" | "PER_GROUP" | "PER_DAY", string>;
    addonCategories: Record<"SERVICE" | "TRANSPORT" | "GEAR" | "LODGING", string>;
    difficulties: Record<"EASY" | "MODERATE" | "CHALLENGING" | "DEMANDING", string>;
    tripsForm: {
      heading: string;
      slugPlaceholder: string;
      titleEnPlaceholder: string;
      titleHePlaceholder: string;
      summaryEnPlaceholder: string;
      summaryHePlaceholder: string;
      daysPlaceholder: string;
      baseUsdPlaceholder: string;
      createBtn: string;
    };
    tripsTable: {
      trip: string;
      region: string;
      duration: string;
      baseUsd: string;
      status: string;
      actions: string;
      publish: string;
      unpublish: string;
      depositSuffix: string;
    };
    departuresForm: {
      seatsPlaceholder: string;
      addBtn: string;
      overridePlaceholder: string;
    };
    departuresTable: {
      trip: string;
      dates: string;
      seats: string;
      capacity: string;
      seatsLeft: string;
      price: string;
      status: string;
      actions: string;
    };
    addonsForm: {
      slugPlaceholder: string;
      nameEnPlaceholder: string;
      nameHePlaceholder: string;
      usdPlaceholder: string;
      addBtn: string;
    };
    addonsTable: {
      addon: string;
      type: string;
      price: string;
      status: string;
      actions: string;
      enable: string;
      disable: string;
    };
    rulesForm: {
      namePlaceholder: string;
      valuePlaceholder: string;
      codePlaceholder: string;
      minTravelersPlaceholder: string;
      maxTravelersPlaceholder: string;
      startDateLabel: string;
      endDateLabel: string;
      stackableLabel: string;
      addBtn: string;
    };
    rulesTable: {
      rule: string;
      type: string;
      value: string;
      status: string;
      actions: string;
      codePrefix: string;
      travelersPrefix: string;
      windowPrefix: string;
      stackable: string;
      centsLabel: string;
    };
    genericError: string;
  };
  customers: {
    metaTitle: string;
    heading: string;
    searchPlaceholder: string;
    filterBtn: string;
    headers: {
      customer: string;
      enquiries: string;
      quotes: string;
      bookings: string;
      totalPaid: string;
      outstanding: string;
    };
  };
  messages: {
    metaTitle: string;
    automatedTriggers: string;
    activeTemplates: string;
    uniqueTrekkers: string;
    metaActiveTitle: string;
    metaActiveDesc: string;
    auditModeTitle: string;
    auditModeDesc: string;
    tableTitle: string;
    storeBadge: string;
    headers: {
      recipientPhone: string;
      triggerEvent: string;
      templateContent: string;
      provider: string;
      status: string;
      action: string;
    };
    templatePrefix: string;
    statuses: Record<"SENT_MOCK" | "SENT" | "DELIVERED" | "READ" | "FAILED", string>;
    providers: {
      AUDIT_MODE: string;
      META_CLOUD: string;
    };
    openChatBtn: string;
  };
  reports: {
    metaTitle: string;
    heading: string;
    subtitle: string;
    ranges: {
      all: string;
      "30d": string;
      "7d": string;
    };
    kpis: {
      collectedRevenue: string;
      outstandingBalance: string;
      viewToBookFunnel: string;
      quotesAndInquiries: string;
    };
    funnel: {
      heading: string;
      subtitle: string;
      stepPrefix: string;
      convSuffix: string;
      stepNames: Record<string, string>;
    };
    routes: {
      heading: string;
      subtitle: string;
      headers: {
        trekRoute: string;
        views: string;
        quotes: string;
        bookings: string;
        collected: string;
      };
    };
    addons: {
      heading: string;
      subtitle: string;
      empty: string;
      requestedPrefix: string;
      timeSingular: string;
      timePlural: string;
    };
    audit: {
      heading: string;
      entriesSuffix: string;
      empty: string;
      headers: {
        timestamp: string;
        actor: string;
        role: string;
        action: string;
        entity: string;
      };
    };
    exportBtn: string;
  };
}

const enCopy: AdminCopy = {
  nav: {
    eyebrow: "Kathmandu Operations Desk",
    portalTitle: "Operations & Admin",
    commandCenterTag: "Operations OS",
    viewLiveSite: "View Live Site",
    quickJumpPlaceholder: "Jump to module...",
    collapseSidebar: "Collapse menu",
    expandSidebar: "Expand menu",
    openMenu: "Open menu",
    groups: {
      operations: "Operations",
      catalogGrowth: "Catalog & Growth",
      crmIntelligence: "CRM & Intelligence",
    },
    tabs: {
      overview: "Overview",
      enquiries: "Customer Enquiries",
      quotes: "Quotations",
      bookings: "Bookings & Payments",
      catalog: "Catalog & Rules",
      seo: "SEO & Search",
      customers: "Customers",
      messages: "WhatsApp & AI Log",
      reports: "Reports & Funnel",
    },
    roleLabels: {
      ADMIN: "System Admin",
      CONTENT_MANAGER: "Content Manager",
      PRICING_MANAGER: "Pricing Manager",
      OPERATIONS: "Operations Desk",
      FINANCE: "Finance & Audit",
      VIEWER: "Read-Only Viewer",
    },
    switchLanguage: "עברית",
    switchLanguageAria: "Switch admin interface to Hebrew",
    signOut: "Sign out",
    signOutFailed: "Could not end the session. Please try again.",
  },
  common: {
    all: "All",
    noRecords: "No records found.",
    view: "View",
    whatsapp: "WhatsApp",
    actions: "Actions",
    status: "Status",
    filter: "Filter",
    trekker: "Trekker",
    trekkers: "Trekkers",
    days: "days",
    flexible: "Flexible",
    close: "Done",
    cancel: "Cancel",
    done: "Done",
    readOnlyNote: "Read-only role",
  },
  overview: {
    metaTitle: "Operations Overview | Shalom Treks Admin",
    heading: "Kathmandu Operations Overview",
    subheading:
      "Role-scoped summary of active enquiries, locked quotations, permit bookings, catalog health, and audit activity.",
    signedInAs: "Signed in as",
    roleBadgePrefix: "Role",
    quickLinksTitle: "Permitted Workspaces",
    noSectionsTitle: "No operational sections assigned",
    noSectionsDesc:
      "Your current role does not grant access to operational queues. Contact an administrator if you need additional permissions.",
    deniedBannerTitle: "Access restricted for your role",
    deniedBannerDesc:
      "You were redirected to the Operations Overview because your assigned staff role does not have permission to view that section.",
    kpis: {
      totalEnquiries: "Total Enquiries",
      pendingEnquiries: "Pending Review",
      activeQuotes: "Active Quotes",
      acceptedQuotes: "Accepted Quotes",
      confirmedBookings: "Confirmed Permits",
      pendingBookings: "Awaiting Deposit",
      publishedTrips: "Published Routes",
      openDepartures: "Open Departures",
      collectedRevenue: "Collected Revenue",
      outstandingBalance: "Outstanding Balance",
    },
    sections: {
      enquiriesTitle: "Recent Enquiries",
      enquiriesDesc: "Latest custom and trip-builder requests awaiting review.",
      quotesTitle: "Recent Quotations",
      quotesDesc: "Issued and accepted minor-unit quotation snapshots.",
      bookingsTitle: "Recent Bookings",
      bookingsDesc: "Active trek reservations and deposit collection status.",
      catalogTitle: "Upcoming Departures & Catalog",
      catalogDesc: "Scheduled group departures and active pricing configuration.",
      reportsTitle: "Financial & Funnel Snapshot",
      reportsDesc: "Aggregated USD ledger totals and conversion milestones.",
      auditTitle: "Recent Audit Trail",
      auditDesc: "Latest staff mutations recorded for operational accountability.",
      directoryTitle: "Additional Permitted Tools",
      directoryDesc: "Direct access to customer profiles and dispatch logs.",
      openWorkspace: "Open workspace",
      emptyEnquiries: "No enquiries recorded yet.",
      emptyQuotes: "No quotations issued yet.",
      emptyBookings: "No bookings recorded yet.",
      emptyDepartures: "No upcoming open departures scheduled.",
      emptyAudit: "No audit events recorded yet.",
      seatsLabel: "seats booked",
      activeRulesLabel: "Active Pricing Rules",
      totalTripsLabel: "Total Catalog Routes",
      funnelViewsLabel: "Trip Views",
      funnelBuilderLabel: "Builder Steps",
      funnelConfirmedLabel: "Confirmed Bookings",
      quotedTotalLabel: "Total Quoted Volume",
      customersCardTitle: "Customer Directory",
      customersCardDesc: "View traveler profiles, enquiries, quotes, and balances.",
      messagesCardTitle: "WhatsApp & AI Audit Log",
      messagesCardDesc: "Inspect automated message triggers and delivery state.",
      seoTitle: "SEO & Search Health",
      seoDesc: "Bilingual metadata coverage, indexing controls, and SERP previews.",
      seoScoreLabel: "Avg SEO Score",
      seoIndexedLabel: "Indexed Routes",
      quickActionsTitle: "Quick Actions",
    },
  },
  seo: {
    metaTitle: "Operations Admin: SEO & Search Command Center | Shalom Treks",
    heading: "SEO & Search Command Center",
    subtitle:
      "Manage bilingual EN/HE meta tags, OpenGraph cards, robots directives, JSON-LD structured data, and live sitemap output.",
    kpis: {
      avgScore: "Average Health Score",
      indexedPages: "Indexed Pages",
      noIndexPages: "No-Index Rules",
      needsAttention: "Needs Attention",
    },
    filters: {
      all: "All",
      STATIC_PAGE: "Core Pages",
      TRIP: "Trips",
      DESTINATION: "Destinations",
      searchPlaceholder: "Search route key or title...",
    },
    actions: {
      newOverride: "New SEO Override",
      saveChanges: "Save SEO Settings",
      saving: "Saving...",
      deleteOverride: "Delete Override",
      deleting: "Deleting...",
      openSitemap: "View sitemap.xml",
      openRobots: "View robots.txt",
      cancel: "Cancel",
      addCustom: "Configure",
    },
    form: {
      routeKey: "Route Key",
      entityType: "Entity Type",
      entitySlug: "Entity Slug (optional)",
      metaTitleEn: "Meta Title (English)",
      metaTitleHe: "Meta Title (Hebrew)",
      metaDescEn: "Meta Description (English)",
      metaDescHe: "Meta Description (Hebrew)",
      ogTitleEn: "OG Title (English, optional)",
      ogTitleHe: "OG Title (Hebrew, optional)",
      ogDescEn: "OG Description (English, optional)",
      ogDescHe: "OG Description (Hebrew, optional)",
      ogImageUrl: "OpenGraph Image URL / Path",
      canonicalUrl: "Canonical URL Override (optional)",
      keywords: "Keywords (comma-separated)",
      robotsIndex: "Allow Search Indexing (index)",
      robotsFollow: "Allow Link Following (follow)",
      structuredData: "Structured Data (JSON-LD)",
      galleryPresets: "Brand 3D & Photo Presets",
      unconfiguredHeading: "Quick-Add Unconfigured Trips & Destinations",
      tabEn: "English (LTR)",
      tabHe: "Hebrew (RTL)",
      tabTechnical: "Robots & Schema",
      charsLabel: "chars",
      jsonValid: "Valid JSON-LD",
      jsonInvalid: "Invalid JSON syntax",
      emptyJson: "No custom schema set",
    },
    preview: {
      serpHeading: "Live Google SERP Preview",
      ogHeading: "OpenGraph Social Share Preview",
      previewEn: "EN",
      previewHe: "HE",
    },
    statuses: {
      OPTIMAL: "Optimal",
      NEEDS_ATTENTION: "Needs Attention",
      CRITICAL: "Critical",
    },
    issues: {
      TITLE_EN_SHORT: "EN title under 30 chars",
      TITLE_EN_LONG: "EN title over 65 chars",
      TITLE_HE_SHORT: "HE title under 20 chars",
      TITLE_HE_LONG: "HE title over 65 chars",
      DESC_EN_SHORT: "EN description under 80 chars",
      DESC_EN_LONG: "EN description over 165 chars",
      DESC_HE_SHORT: "HE description under 60 chars",
      DESC_HE_LONG: "HE description over 165 chars",
      OG_IMAGE_MISSING: "Missing OpenGraph image",
      OG_IMAGE_INVALID: "Invalid OpenGraph image URL",
      CANONICAL_INVALID: "Invalid canonical URL",
      JSON_LD_INVALID: "Invalid JSON-LD syntax",
      NOINDEX_ENABLED: "Excluded from indexing (noindex)",
    },
    messages: {
      savedSuccess: "SEO metadata saved and public routes revalidated.",
      deletedSuccess: "SEO override removed.",
      selectPrompt: "Select a route on the left or create a new SEO override.",
      noMatches: "No SEO entries match the current filter.",
      confirmDelete: "Delete this SEO override? The page will fall back to static defaults.",
    },
  },
  enquiries: {
    metaTitle: "Operations Admin: Customer Enquiries | Shalom Treks",
    totalEnquiries: "Total Enquiries",
    pendingReview: "Pending Review",
    quoted: "Quoted",
    tableTitle: "Customer Enquiries",
    statuses: {
      ALL: "All",
      PENDING: "Pending",
      REVIEWING: "Reviewing",
      QUOTED: "Quoted",
      CLOSED: "Closed",
    },
    headers: {
      refDate: "Ref & Date",
      leadTraveler: "Lead Traveler",
      trekParty: "Trek & Party",
      datesDuration: "Dates & Duration",
      status: "Status",
      actions: "Actions",
    },
    durationDaysSuffix: "days duration",
    whatsappTitle: "Chat on WhatsApp",
    whatsappTemplatePrefix: "Shalom",
    viewQuoteBtn: "Quote",
    actionsModal: {
      issueQuoteBtn: "Issue Quote",
      issuedTitle: "Quotation Issued",
      modalTitle: "Issue Formal Quote",
      baseRateLabel: "Base Rate / Person (USD)",
      durationLabel: "Duration (Days)",
      adjustmentLabel: "Manual Adjustment (USD, e.g. -50 or 100)",
      notesLabel: "Notes / Terms",
      issuingBtn: "Issuing...",
      submitBtn: "Lock & Issue Quote",
      invalidPriceError: "Enter a valid positive base price in USD.",
      issueFailedError: "Failed to issue quotation",
    },
  },
  quotes: {
    metaTitle: "Operations Admin: Quotations & Revisions | Shalom Treks",
    totalQuotes: "Total Quotes",
    activeLocked: "Active / Locked",
    accepted: "Accepted",
    expired: "Expired",
    tableTitle: "Quotations",
    statuses: {
      ALL: "All",
      ISSUED: "Issued",
      ACCEPTED: "Accepted",
      CHANGES_REQUESTED: "Changes Requested",
      REJECTED: "Declined",
      SUPERSEDED: "Superseded",
      EXPIRED: "Expired",
    },
    headers: {
      quoteRefVer: "Quote Ref & Ver",
      customer: "Customer",
      trekRoute: "Trek Route",
      lockedTotal: "Locked Total",
      status: "Status",
      actions: "Actions",
    },
    validUntilLabel: "Valid until:",
    perPaxLabel: "/ pax",
    reviseModal: {
      reviseBtn: "Revise",
      revisionSuccessTitle: "Revision Issued Successfully!",
      revisionSuccessDesc: "New official version created:",
      viewRevisedBtn: "View Revised Quote",
      modalTitle: "Issue Revised Quote Version",
      baseLabel: "Base:",
      adjustmentLabel: "Adjustment Amount (+ for charge, - for discount)",
      adjustmentPlaceholder: "e.g. -50.00",
      adjustmentHint:
        "Enter -50 for a $50 courtesy discount, or 25 for an extra service.",
      notesLabel: "Revision Internal Notes",
      notesPlaceholder:
        "Reason for revision (e.g., Added complimentary Kathmandu airport transfer)",
      termsLabel: "Updated Terms",
      defaultTerms:
        "Guaranteed locked pricing valid for 14 days. 20% deposit confirms mountain permit issuance and guide allocation.",
      creatingBtn: "Creating...",
      submitBtn: "Save & Issue New Version",
      reviseError: "Failed to create revised quotation version",
    },
  },
  bookings: {
    metaTitle: "Operations Admin: Bookings & Payments | Shalom Treks",
    totalBookings: "Total Bookings",
    permitsConfirmed: "Permits Confirmed",
    pendingDeposit: "Pending Deposit",
    paidRevenue: "Paid Revenue",
    tableTitle: "Bookings & Payments",
    statuses: {
      ALL: "All",
      PENDING_PAYMENT: "Awaiting Deposit",
      CONFIRMED: "Confirmed",
      CANCELLED: "Cancelled",
      COMPLETED: "Completed",
    },
    paymentOptions: {
      DEPOSIT_ONLY: "20% Deposit",
      FULL_PAYMENT: "Full Payment",
    },
    headers: {
      bookingRefDate: "Booking Ref & Date",
      leadTraveler: "Lead Traveler",
      trekRoute: "Trek Route",
      paidBalance: "Paid / Balance",
      status: "Status",
      actions: "Actions",
    },
    departsLabel: "Departs:",
    paidLabel: "Paid:",
    balanceLabel: "Balance:",
    totalLabel: "Total:",
    refundedLabel: "Refunded:",
    whatsappTitle: "WhatsApp Concierge",
    paymentModal: {
      addPaymentBtn: "Add Payment",
      successTitle: "Payment Recorded!",
      successDescPrefix: "Booking",
      successDescSuffix: "balance has been updated.",
      modalTitle: "Record Received Payment",
      bookingLabel: "Booking:",
      amountLabel: "Amount Received",
      outstandingLabel: "Current outstanding balance:",
      methodLabel: "Payment Method",
      methods: {
        BANK_WIRE: "Bank Wire Transfer (SWIFT / Nabil Bank)",
        CASH: "Cash at Kathmandu Thamel Office",
        CREDIT_CARD: "Credit Card (POS Terminal)",
      },
      notesLabel: "Internal Notes / Transaction Reference",
      notesPlaceholder: "e.g. SWIFT Ref #98721 from Bank Leumi",
      savingBtn: "Recording...",
      submitBtn: "Save Payment",
      invalidAmountError: "Please enter a valid positive payment amount.",
      failedError: "Failed to record manual payment",
    },
    bookingActions: {
      refundBtn: "Refund",
      cancelBtn: "Cancel",
      cancelTitle: "Cancel Booking",
      refundTitle: "Record Refund",
      refundAmountLabel: "Refund Amount (USD)",
      maxLabel: "Max",
      reasonLabel: "Reason *",
      cancelPlaceholder: "Customer requested cancellation / flight delay...",
      refundPlaceholder: "Partial refund for cancelled domestic flight...",
      savingBtn: "Saving...",
      confirmCancelBtn: "Confirm Cancellation",
      saveRefundBtn: "Save Refund Record",
      cancelFailedError: "Cancellation failed",
      refundFailedError: "Refund recording failed",
    },
  },
  catalog: {
    metaTitle: "Operations Admin: Catalog, Departures & Pricing Rules | Shalom Treks",
    tabs: {
      trips: "Trips",
      departures: "Departures",
      addons: "Add-ons",
      rules: "Pricing Rules",
    },
    statuses: {
      published: "Published",
      draft: "Draft",
      active: "Active",
      disabled: "Disabled",
    },
    departureStatuses: {
      OPEN: "Open",
      LIMITED: "Limited",
      FULL: "Full",
      CANCELLED: "Cancelled",
    },
    ruleTypes: {
      PROMO_CODE: "Promo Code",
      GROUP_DISCOUNT: "Group Discount",
      SEASONAL_SURCHARGE: "Seasonal Surcharge",
      LOCAL_DISCOUNT: "Local Discount",
    },
    calcMethods: {
      PERCENTAGE: "Percentage (%)",
      FIXED_CENTS: "Fixed (Cents)",
      PER_PERSON_CENTS: "Per Person (Cents)",
    },
    addonTypes: {
      PER_PERSON: "Per Person",
      PER_GROUP: "Per Group",
      PER_DAY: "Per Day",
    },
    addonCategories: {
      SERVICE: "Service",
      TRANSPORT: "Transport",
      GEAR: "Gear",
      LODGING: "Lodging",
    },
    difficulties: {
      EASY: "Easy",
      MODERATE: "Moderate",
      CHALLENGING: "Challenging",
      DEMANDING: "Demanding",
    },
    tripsForm: {
      heading: "Add New Trek / Tour",
      slugPlaceholder: "Slug (e.g. manaslu-circuit)",
      titleEnPlaceholder: "Title (English)",
      titleHePlaceholder: "Title (Hebrew)",
      summaryEnPlaceholder: "Summary (English)",
      summaryHePlaceholder: "Summary (Hebrew)",
      daysPlaceholder: "Days",
      baseUsdPlaceholder: "Base USD",
      createBtn: "Create Trip",
    },
    tripsTable: {
      trip: "Trip",
      region: "Region",
      duration: "Duration",
      baseUsd: "Base USD",
      status: "Status",
      actions: "Actions",
      publish: "Publish",
      unpublish: "Unpublish",
      depositSuffix: "dep",
    },
    departuresForm: {
      seatsPlaceholder: "Seats",
      addBtn: "Add Departure",
      overridePlaceholder: "Optional Price Override (USD)",
    },
    departuresTable: {
      trip: "Trip",
      dates: "Dates",
      seats: "Seats",
      capacity: "Capacity",
      seatsLeft: "left",
      price: "Price",
      status: "Status",
      actions: "Actions",
    },
    addonsForm: {
      slugPlaceholder: "Slug (e.g. satellite-phone)",
      nameEnPlaceholder: "Name (EN)",
      nameHePlaceholder: "Name (HE)",
      usdPlaceholder: "USD",
      addBtn: "Add Add-on",
    },
    addonsTable: {
      addon: "Add-on",
      type: "Type",
      price: "Price",
      status: "Status",
      actions: "Actions",
      enable: "Enable",
      disable: "Disable",
    },
    rulesForm: {
      namePlaceholder: "Rule Name",
      valuePlaceholder: "Value (% or cents)",
      codePlaceholder: "Code (if promo)",
      minTravelersPlaceholder: "Min Travelers",
      maxTravelersPlaceholder: "Max Travelers",
      startDateLabel: "Season Start",
      endDateLabel: "Season End",
      stackableLabel: "Stackable",
      addBtn: "Add Rule",
    },
    rulesTable: {
      rule: "Rule",
      type: "Type",
      value: "Value",
      status: "Status",
      actions: "Actions",
      codePrefix: "Code:",
      travelersPrefix: "Pax:",
      windowPrefix: "Dates:",
      stackable: "Stackable",
      centsLabel: "cents",
    },
    genericError: "Operation failed",
  },
  customers: {
    metaTitle: "Operations Admin: Customers | Shalom Treks",
    heading: "Customers",
    searchPlaceholder: "Search name, email, phone...",
    filterBtn: "Filter",
    headers: {
      customer: "Customer",
      enquiries: "Enquiries",
      quotes: "Quotes",
      bookings: "Bookings",
      totalPaid: "Total Paid (USD)",
      outstanding: "Outstanding",
    },
  },
  messages: {
    metaTitle: "Operations Admin: WhatsApp & AI Audit | Shalom Treks",
    automatedTriggers: "Automated Triggers",
    activeTemplates: "Active Templates",
    uniqueTrekkers: "Unique Trekkers",
    metaActiveTitle: "Meta Cloud API active:",
    metaActiveDesc:
      "Messages dispatch via Meta WhatsApp Cloud API and persist to the database audit log.",
    auditModeTitle: "Audit log mode (AUDIT_MODE):",
    auditModeDesc:
      "Meta Cloud credentials are not configured — messages are persisted to the database audit log without simulating external delivery.",
    tableTitle: "WhatsApp Dispatch Audit Log",
    storeBadge: "Idempotent Verification Store",
    headers: {
      recipientPhone: "Recipient & Phone",
      triggerEvent: "Trigger Event",
      templateContent: "Template & Content",
      provider: "Provider Mode",
      status: "Status",
      action: "Action",
    },
    templatePrefix: "Template:",
    statuses: {
      SENT_MOCK: "Recorded (Audit Mode)",
      SENT: "Sent",
      DELIVERED: "Delivered",
      READ: "Read",
      FAILED: "Failed",
    },
    providers: {
      AUDIT_MODE: "AUDIT_MODE",
      META_CLOUD: "META_CLOUD",
    },
    openChatBtn: "Open Chat",
  },
  reports: {
    metaTitle: "Operations Admin: Funnel & Financial Reports | Shalom Treks",
    heading: "Operational Reports & Conversion Funnel",
    subtitle:
      "Authoritative Minor-Unit Financials & Privacy-Preserving Event Funnel",
    ranges: {
      all: "All time",
      "30d": "30 days",
      "7d": "7 days",
    },
    kpis: {
      collectedRevenue: "Total Collected Revenue",
      outstandingBalance: "Outstanding Balance",
      viewToBookFunnel: "View-to-Book Funnel",
      quotesAndInquiries: "Quotes & Inquiries",
    },
    funnel: {
      heading: "Customer Journey Conversion Funnel",
      subtitle:
        "Progression from discovery to locked quote and confirmed permit payment.",
      stepPrefix: "Step",
      convSuffix: "Conv",
      stepNames: {
        "Trip Catalog Views": "Trip Catalog Views",
        "Trip Builder Invocations": "Trip Builder Invocations",
        "Enquiries & Quote Requests": "Enquiries & Quote Requests",
        "Accepted Quotations": "Accepted Quotations",
        "Confirmed Mountain Bookings": "Confirmed Mountain Bookings",
      },
    },
    routes: {
      heading: "Route Demand & Revenue Breakdown",
      subtitle: "Performance per trekking journey in catalog.",
      headers: {
        trekRoute: "Trek Route",
        views: "Views",
        quotes: "Quotes",
        bookings: "Bookings",
        collected: "Collected (USD)",
      },
    },
    addons: {
      heading: "Service Upgrades Demand",
      subtitle: "Most requested traveler customizations.",
      empty: "No add-on requests recorded yet.",
      requestedPrefix: "Requested",
      timeSingular: "time",
      timePlural: "times",
    },
    audit: {
      heading: "Admin Audit Log (Latest 25)",
      entriesSuffix: "entries",
      empty: "No admin mutations logged yet.",
      headers: {
        timestamp: "Timestamp",
        actor: "Actor",
        role: "Role",
        action: "Action",
        entity: "Entity",
      },
    },
    exportBtn: "Export Operational CSV",
  },
};

const heCopy: AdminCopy = {
  nav: {
    eyebrow: "מרכז תפעול קטמנדו",
    portalTitle: "ניהול ותפעול",
    commandCenterTag: "מערכת תפעול",
    viewLiveSite: "לאתר הציבורי",
    quickJumpPlaceholder: "מעבר מהיר למודול...",
    collapseSidebar: "כיווץ תפריט",
    expandSidebar: "הרחבת תפריט",
    openMenu: "פתיחת תפריט",
    groups: {
      operations: "תפעול והזמנות",
      catalogGrowth: "קטלוג וצמיחה",
      crmIntelligence: "לקוחות ובקרה",
    },
    tabs: {
      overview: "סקירה כללית",
      enquiries: "פניות מותאמות",
      quotes: "הצעות מחיר",
      bookings: "הזמנות ותשלומים",
      catalog: "קטלוג ומחירון",
      seo: "SEO וחיפוש",
      customers: "לקוחות",
      messages: "יומן וואטסאפ ו-AI",
      reports: "דוחות ומשפך",
    },
    roleLabels: {
      ADMIN: "מנהל מערכת",
      CONTENT_MANAGER: "מנהל תוכן",
      PRICING_MANAGER: "מנהל תמחור",
      OPERATIONS: "צוות תפעול",
      FINANCE: "כספים וביקורת",
      VIEWER: "צפייה בלבד",
    },
    switchLanguage: "English",
    switchLanguageAria: "החלפת שפת ממשק הניהול לאנגלית",
    signOut: "התנתקות",
    signOutFailed: "לא ניתן לסיים את החיבור כעת. נסו שוב.",
  },
  common: {
    all: "הכל",
    noRecords: "לא נמצאו רשומות.",
    view: "צפייה",
    whatsapp: "וואטסאפ",
    actions: "פעולות",
    status: "סטטוס",
    filter: "סינון",
    trekker: "מטייל",
    trekkers: "מטיילים",
    days: "ימים",
    flexible: "גמיש",
    close: "סיום",
    cancel: "ביטול",
    done: "סיום",
    readOnlyNote: "הרשאת צפייה בלבד",
  },
  overview: {
    metaTitle: "סקירת תפעול | ניהול שלום טרקס",
    heading: "מרכז בקרה ותפעול — קטמנדו",
    subheading:
      "תמונת מצב מותאמת הרשאות של פניות פתוחות, הצעות מחיר נעולות, הזמנות, יציאות קרובות ויומן ביקורת.",
    signedInAs: "מחובר/ת בתור",
    roleBadgePrefix: "תפקיד",
    quickLinksTitle: "סביבות עבודה מורשות",
    noSectionsTitle: "לא הוקצו אזורי תפעול",
    noSectionsDesc:
      "תפקידך הנוכחי אינו כולל גישה לתורי תפעול. יש לפנות למנהל המערכת להרחבת הרשאות.",
    deniedBannerTitle: "הגישה לאזור המבוקש מוגבלת לתפקידך",
    deniedBannerDesc:
      "הופנית חזרה לסקירה הכללית מכיוון שלתפקיד הצוות שלך אין הרשאת צפייה בסביבת העבודה המבוקשת.",
    kpis: {
      totalEnquiries: "סה״כ פניות",
      pendingEnquiries: "ממתינות לטיפול",
      activeQuotes: "הצעות פעילות",
      acceptedQuotes: "הצעות שאושרו",
      confirmedBookings: "אישורי הרים מאושרים",
      pendingBookings: "ממתינות למקדמה",
      publishedTrips: "מסלולים מפורסמים",
      openDepartures: "יציאות פתוחות",
      collectedRevenue: "הכנסות שנגבו",
      outstandingBalance: "יתרה לגבייה",
    },
    sections: {
      enquiriesTitle: "פניות אחרונות",
      enquiriesDesc: "בקשות מותאמות אחרונות הממתינות לסקירת צוות.",
      quotesTitle: "הצעות מחיר אחרונות",
      quotesDesc: "צילומי מחיר נעולים בדולרים שהונפקו או אושרו.",
      bookingsTitle: "הזמנות אחרונות",
      bookingsDesc: "שריון מסלולים פעיל וסטטוס גביית מקדמות.",
      catalogTitle: "יציאות קרובות וקטלוג",
      catalogDesc: "תאריכי יציאה קבוצתיים קרובים ומצב כללי תמחור.",
      reportsTitle: "תמצית פיננסית ומשפך",
      reportsDesc: "סיכומי יומן פיננסי מצטברים ושלבי המרה.",
      auditTitle: "יומן ביקורת אחרון",
      auditDesc: "פעולות צוות אחרונות שתועדו לצורכי בקרה.",
      directoryTitle: "כלים נוספים בהרשאה",
      directoryDesc: "גישה ישירה לכרטיסי לקוחות וליומני הודעות.",
      openWorkspace: "פתח סביבת עבודה",
      emptyEnquiries: "טרם נרשמו פניות.",
      emptyQuotes: "טרם הונפקו הצעות מחיר.",
      emptyBookings: "טרם נרשמו הזמנות.",
      emptyDepartures: "אין יציאות פתוחות מתוכננות בקרוב.",
      emptyAudit: "טרם נרשמו פעולות ביומן הביקורת.",
      seatsLabel: "מקומות מוזמנים",
      activeRulesLabel: "כללי תמחור פעילים",
      totalTripsLabel: "סה״כ מסלולים בקטלוג",
      funnelViewsLabel: "צפיות במסלולים",
      funnelBuilderLabel: "צעדי בונה המסלול",
      funnelConfirmedLabel: "הזמנות מאושרות",
      quotedTotalLabel: "סה״כ נפח הצעות",
      customersCardTitle: "אינדקס לקוחות",
      customersCardDesc: "צפייה בפרטי מטיילים, פניות, הצעות ויתרות.",
      messagesCardTitle: "יומן וואטסאפ ו-AI",
      messagesCardDesc: "בדיקת שליחות מתוזמנות וסטטוס תיעוד הודעות.",
      seoTitle: "בריאות SEO וחיפוש",
      seoDesc: "כיסוי מטא־תגיות דו־לשוני, הגדרות אינדוקס ותצוגות SERP.",
      seoScoreLabel: "ציון SEO ממוצע",
      seoIndexedLabel: "עמודים מאונדקסים",
      quickActionsTitle: "פעולות מהירות",
    },
  },
  seo: {
    metaTitle: "ניהול תפעול: מרכז בקרת SEO וחיפוש | שלום טרקס",
    heading: "מרכז בקרת SEO וחיפוש",
    subtitle:
      "ניהול מטא־תגיות דו־לשוניות (אנגלית/עברית), כרטיסי שיתוף OpenGraph, הנחיות robots, סכמות JSON-LD ומפת אתר חיה.",
    kpis: {
      avgScore: "ציון בריאות ממוצע",
      indexedPages: "עמודים מאונדקסים",
      noIndexPages: "הגדרות No-Index",
      needsAttention: "דורשים שיפור",
    },
    filters: {
      all: "הכל",
      STATIC_PAGE: "עמודי ליבה",
      TRIP: "מסלולים",
      DESTINATION: "יעדים",
      searchPlaceholder: "חיפוש מזהה נתיב או כותרת...",
    },
    actions: {
      newOverride: "הגדרת SEO חדשה",
      saveChanges: "שמירת הגדרות SEO",
      saving: "שומר...",
      deleteOverride: "מחיקת הגדרה",
      deleting: "מוחק...",
      openSitemap: "פתיחת sitemap.xml",
      openRobots: "פתיחת robots.txt",
      cancel: "ביטול",
      addCustom: "הגדרה",
    },
    form: {
      routeKey: "מזהה נתיב (Route Key)",
      entityType: "סוג ישות",
      entitySlug: "סלאג ישות (אופציונלי)",
      metaTitleEn: "כותרת מטא (אנגלית)",
      metaTitleHe: "כותרת מטא (עברית)",
      metaDescEn: "תיאור מטא (אנגלית)",
      metaDescHe: "תיאור מטא (עברית)",
      ogTitleEn: "כותרת OG (אנגלית, אופציונלי)",
      ogTitleHe: "כותרת OG (עברית, אופציונלי)",
      ogDescEn: "תיאור OG (אנגלית, אופציונלי)",
      ogDescHe: "תיאור OG (עברית, אופציונלי)",
      ogImageUrl: "תמונת OpenGraph (קישור או נתיב)",
      canonicalUrl: "קישור Canonical מותאם (אופציונלי)",
      keywords: "מילות מפתח (מופרדות בפסיק)",
      robotsIndex: "אפשר אינדוקס במנועי חיפוש (index)",
      robotsFollow: "אפשר מעקב קישורים (follow)",
      structuredData: "נתונים מובנים (JSON-LD)",
      galleryPresets: "מאגר תמונות ודגמי 3D",
      unconfiguredHeading: "הוספה מהירה למסלולים ויעדים ללא הגדרה",
      tabEn: "אנגלית (LTR)",
      tabHe: "עברית (RTL)",
      tabTechnical: "רובוטים וסכמה",
      charsLabel: "תווים",
      jsonValid: "JSON-LD תקין",
      jsonInvalid: "תחביר JSON שגוי",
      emptyJson: "לא הוגדרה סכמה",
    },
    preview: {
      serpHeading: "תצוגה מקדימה של תוצאת Google",
      ogHeading: "תצוגה מקדימה לשיתוף חברתי (OG)",
      previewEn: "EN",
      previewHe: "HE",
    },
    statuses: {
      OPTIMAL: "מצוין",
      NEEDS_ATTENTION: "דורש שיפור",
      CRITICAL: "קריטי",
    },
    issues: {
      TITLE_EN_SHORT: "כותרת EN קצרה מ-30 תווים",
      TITLE_EN_LONG: "כותרת EN ארוכה מ-65 תווים",
      TITLE_HE_SHORT: "כותרת HE קצרה מ-20 תווים",
      TITLE_HE_LONG: "כותרת HE ארוכה מ-65 תווים",
      DESC_EN_SHORT: "תיאור EN קצר מ-80 תווים",
      DESC_EN_LONG: "תיאור EN ארוך מ-165 תווים",
      DESC_HE_SHORT: "תיאור HE קצר מ-60 תווים",
      DESC_HE_LONG: "תיאור HE ארוך מ-165 תווים",
      OG_IMAGE_MISSING: "חסרה תמונת OpenGraph",
      OG_IMAGE_INVALID: "קישור תמונת OpenGraph לא תקין",
      CANONICAL_INVALID: "קישור Canonical לא תקין",
      JSON_LD_INVALID: "תחביר JSON-LD לא תקין",
      NOINDEX_ENABLED: "מוחרג מאינדוקס (noindex)",
    },
    messages: {
      savedSuccess: "הגדרות ה-SEO נשמרו והעמודים הציבוריים עודכנו.",
      deletedSuccess: "הגדרת ה-SEO נמחקה.",
      selectPrompt: "בחרו נתיב מהרשימה או צרו הגדרת SEO חדשה.",
      noMatches: "לא נמצאו הגדרות SEO התואמות לסינון.",
      confirmDelete: "למחוק הגדרה זו? העמוד יחזור לערכי ברירת המחדל.",
    },
  },
  enquiries: {
    metaTitle: "ניהול תפעול: פניות לקוחות | שלום טרקס",
    totalEnquiries: "סה״כ פניות",
    pendingReview: "ממתינות לסקירה",
    quoted: "הוצעו מחירים",
    tableTitle: "פניות מותאמות",
    statuses: {
      ALL: "הכל",
      PENDING: "ממתין",
      REVIEWING: "בבדיקה",
      QUOTED: "נשלחה הצעה",
      CLOSED: "סגור",
    },
    headers: {
      refDate: "אסמכתא ותאריך",
      leadTraveler: "איש קשר",
      trekParty: "מסלול והרכב",
      datesDuration: "תאריכים ומשך",
      status: "סטטוס",
      actions: "פעולות",
    },
    durationDaysSuffix: "ימי מסלול",
    whatsappTitle: "שיחה בוואטסאפ",
    whatsappTemplatePrefix: "שלום",
    viewQuoteBtn: "הצעה",
    actionsModal: {
      issueQuoteBtn: "הפקת הצעה",
      issuedTitle: "הצעת המחיר הונפקה",
      modalTitle: "הנפקת הצעת מחיר רשמית",
      baseRateLabel: "מחיר בסיס לאדם (USD)",
      durationLabel: "משך המסלול (ימים)",
      adjustmentLabel: "התאמה ידנית (USD, לדוגמה ‎-50 או 100)",
      notesLabel: "הערות / תנאים",
      issuingBtn: "מנפיק...",
      submitBtn: "נעל והנפק הצעה",
      invalidPriceError: "יש להזין מחיר בסיס חיובי תקין בדולרים.",
      issueFailedError: "הפקת הצעת המחיר נכשלה",
    },
  },
  quotes: {
    metaTitle: "ניהול תפעול: הצעות מחיר וגרסאות | שלום טרקס",
    totalQuotes: "סה״כ הצעות",
    activeLocked: "פעילות / נעולות",
    accepted: "אושרו",
    expired: "פגו תוקף",
    tableTitle: "הצעות מחיר",
    statuses: {
      ALL: "הכל",
      ISSUED: "הונפקה",
      ACCEPTED: "אושרה",
      CHANGES_REQUESTED: "נדרשים שינויים",
      REJECTED: "נדחתה",
      SUPERSEDED: "הוחלפה",
      EXPIRED: "פג תוקף",
    },
    headers: {
      quoteRefVer: "אסמכתא וגרסה",
      customer: "לקוח",
      trekRoute: "מסלול",
      lockedTotal: "סה״כ נעול",
      status: "סטטוס",
      actions: "פעולות",
    },
    validUntilLabel: "בתוקף עד:",
    perPaxLabel: "לאדם",
    reviseModal: {
      reviseBtn: "עדכון גרסה",
      revisionSuccessTitle: "גרסה מעודכנת הונפקה בהצלחה!",
      revisionSuccessDesc: "אסמכתא רשמית חדשה נוצרה:",
      viewRevisedBtn: "צפייה בהצעה המעודכנת",
      modalTitle: "הנפקת גרסת הצעה חדשה",
      baseLabel: "בסיס:",
      adjustmentLabel: "סכום התאמה (חיובי לתוספת, שלילי להנחה)",
      adjustmentPlaceholder: "לדוגמה ‎-50.00",
      adjustmentHint:
        "הזינו ‎-50 להנחת שירות של $50 או 25 לתוספת שירות מיוחד.",
      notesLabel: "הערות פנימיות לגרסה",
      notesPlaceholder:
        "סיבת העדכון (למשל: הוספת איסוף חינם משדה התעופה בקטמנדו)",
      termsLabel: "תנאים מעודכנים",
      defaultTerms:
        "תמחור נעול ומובטח ל-14 ימים. מקדמה של 20% מאשרת הנפקת אישורי הרים ושריון מדריך.",
      creatingBtn: "יוצר גרסה...",
      submitBtn: "שמור והנפק גרסה חדשה",
      reviseError: "יצירת הגרסה המעודכנת נכשלה",
    },
  },
  bookings: {
    metaTitle: "ניהול תפעול: הזמנות ותשלומים | שלום טרקס",
    totalBookings: "סה״כ הזמנות",
    permitsConfirmed: "אישורי הרים מאושרים",
    pendingDeposit: "ממתינות למקדמה",
    paidRevenue: "הכנסות ששולמו",
    tableTitle: "הזמנות ותשלומים",
    statuses: {
      ALL: "הכל",
      PENDING_PAYMENT: "ממתין למקדמה",
      CONFIRMED: "מאושר",
      CANCELLED: "בוטל",
      COMPLETED: "הושלם",
    },
    paymentOptions: {
      DEPOSIT_ONLY: "מקדמה 20%",
      FULL_PAYMENT: "תשלום מלא",
    },
    headers: {
      bookingRefDate: "אסמכתא ותאריך",
      leadTraveler: "מטייל מוביל",
      trekRoute: "מסלול",
      paidBalance: "שולם / יתרה",
      status: "סטטוס",
      actions: "פעולות",
    },
    departsLabel: "יציאה:",
    paidLabel: "שולם:",
    balanceLabel: "יתרה:",
    totalLabel: "סה״כ:",
    refundedLabel: "הוחזר:",
    whatsappTitle: "קשר ישיר בוואטסאפ",
    paymentModal: {
      addPaymentBtn: "רישום תשלום",
      successTitle: "התשלום נרשם בהצלחה!",
      successDescPrefix: "יתרת הזמנה",
      successDescSuffix: "עודכנה במערכת.",
      modalTitle: "רישום תשלום שהתקבל",
      bookingLabel: "הזמנה:",
      amountLabel: "סכום שהתקבל",
      outstandingLabel: "יתרה פתוחה נוכחית:",
      methodLabel: "אמצעי תשלום",
      methods: {
        BANK_WIRE: "העברה בנקאית (SWIFT / Nabil Bank)",
        CASH: "מזומן במשרד בתאמל, קטמנדו",
        CREDIT_CARD: "כרטיס אשראי (מסוף במשרד)",
      },
      notesLabel: "הערות פנימיות / מספר אסמכתא",
      notesPlaceholder: "לדוגמה: העברת SWIFT #98721 מבנק לאומי",
      savingBtn: "רושם תשלום...",
      submitBtn: "שמור תשלום",
      invalidAmountError: "יש להזין סכום תשלום חיובי תקין.",
      failedError: "רישום התשלום הידני נכשל",
    },
    bookingActions: {
      refundBtn: "החזר כספי",
      cancelBtn: "ביטול הזמנה",
      cancelTitle: "ביטול הזמנה",
      refundTitle: "תיעוד החזר כספי",
      refundAmountLabel: "סכום להחזר (USD)",
      maxLabel: "מקסימום",
      reasonLabel: "סיבה *",
      cancelPlaceholder: "ביטול לבקשת הלקוח / שינוי טיסות...",
      refundPlaceholder: "החזר חלקי עקב ביטול טיסת פנים...",
      savingBtn: "שומר...",
      confirmCancelBtn: "אשר ביטול הזמנה",
      saveRefundBtn: "שמור תיעוד החזר",
      cancelFailedError: "ביטול ההזמנה נכשל",
      refundFailedError: "תיעוד ההחזר נכשל",
    },
  },
  catalog: {
    metaTitle: "ניהול תפעול: קטלוג, יציאות וכללי תמחור | שלום טרקס",
    tabs: {
      trips: "מסלולים",
      departures: "תאריכי יציאה",
      addons: "תוספות ושדרוגים",
      rules: "כללי תמחור",
    },
    statuses: {
      published: "מפורסם",
      draft: "טיוטה",
      active: "פעיל",
      disabled: "מושבת",
    },
    departureStatuses: {
      OPEN: "פתוח",
      LIMITED: "מוגבל",
      FULL: "מלא",
      CANCELLED: "בוטל",
    },
    ruleTypes: {
      PROMO_CODE: "קוד קופון",
      GROUP_DISCOUNT: "הנחת קבוצה",
      SEASONAL_SURCHARGE: "תוספת עונה",
      LOCAL_DISCOUNT: "הנחת מקומיים",
    },
    calcMethods: {
      PERCENTAGE: "אחוזים (%)",
      FIXED_CENTS: "סכום קבוע (סנטים)",
      PER_PERSON_CENTS: "לאדם (סנטים)",
    },
    addonTypes: {
      PER_PERSON: "לאדם",
      PER_GROUP: "לקבוצה",
      PER_DAY: "ליום",
    },
    addonCategories: {
      SERVICE: "שירות",
      TRANSPORT: "תחבורה",
      GEAR: "ציוד",
      LODGING: "לינה",
    },
    difficulties: {
      EASY: "קל",
      MODERATE: "בינוני",
      CHALLENGING: "מאתגר",
      DEMANDING: "תובעני",
    },
    tripsForm: {
      heading: "הוספת טרק / טיול חדש",
      slugPlaceholder: "מזהה URL (לדוגמה manaslu-circuit)",
      titleEnPlaceholder: "שם המסלול (אנגלית)",
      titleHePlaceholder: "שם המסלול (עברית)",
      summaryEnPlaceholder: "תקציר (אנגלית)",
      summaryHePlaceholder: "תקציר (עברית)",
      daysPlaceholder: "ימים",
      baseUsdPlaceholder: "בסיס USD",
      createBtn: "צור מסלול",
    },
    tripsTable: {
      trip: "מסלול",
      region: "אזור",
      duration: "משך",
      baseUsd: "בסיס USD",
      status: "סטטוס",
      actions: "פעולות",
      publish: "פרסם",
      unpublish: "הורד מפרסום",
      depositSuffix: "מקדמה",
    },
    departuresForm: {
      seatsPlaceholder: "מקומות",
      addBtn: "הוסף יציאה",
      overridePlaceholder: "מחיר עוקף אופציונלי (USD)",
    },
    departuresTable: {
      trip: "מסלול",
      dates: "תאריכים",
      seats: "מקומות",
      capacity: "תפוסה",
      seatsLeft: "פנויים",
      price: "מחיר",
      status: "סטטוס",
      actions: "פעולות",
    },
    addonsForm: {
      slugPlaceholder: "מזהה (לדוגמה satellite-phone)",
      nameEnPlaceholder: "שם (אנגלית)",
      nameHePlaceholder: "שם (עברית)",
      usdPlaceholder: "USD",
      addBtn: "הוסף תוספת",
    },
    addonsTable: {
      addon: "תוספת",
      type: "חיוב",
      price: "מחיר",
      status: "סטטוס",
      actions: "פעולות",
      enable: "הפעל",
      disable: "השבת",
    },
    rulesForm: {
      namePlaceholder: "שם הכלל",
      valuePlaceholder: "ערך (% או סנטים)",
      codePlaceholder: "קוד (עבור קופון)",
      minTravelersPlaceholder: "מינימום מטיילים",
      maxTravelersPlaceholder: "מקסימום מטיילים",
      startDateLabel: "תחילת עונה",
      endDateLabel: "סיום עונה",
      stackableLabel: "ניתן לצבירה",
      addBtn: "הוסף כלל",
    },
    rulesTable: {
      rule: "כלל תמחור",
      type: "סוג",
      value: "ערך",
      status: "סטטוס",
      actions: "פעולות",
      codePrefix: "קוד:",
      travelersPrefix: "נוסעים:",
      windowPrefix: "תאריכים:",
      stackable: "ניתן לצבירה",
      centsLabel: "סנטים",
    },
    genericError: "הפעולה נכשלה",
  },
  customers: {
    metaTitle: "ניהול תפעול: לקוחות | שלום טרקס",
    heading: "לקוחות",
    searchPlaceholder: "חיפוש שם, אימייל, טלפון...",
    filterBtn: "סינון",
    headers: {
      customer: "לקוח",
      enquiries: "פניות",
      quotes: "הצעות",
      bookings: "הזמנות",
      totalPaid: "שולם (USD)",
      outstanding: "יתרה פתוחה",
    },
  },
  messages: {
    metaTitle: "ניהול תפעול: יומן וואטסאפ ו-AI | שלום טרקס",
    automatedTriggers: "אירועי שליחה אוטומטיים",
    activeTemplates: "תבניות פעילות",
    uniqueTrekkers: "מטיילים ייחודיים",
    metaActiveTitle: "חיבור Meta Cloud API פעיל:",
    metaActiveDesc:
      "הודעות נשלחות דרך Meta WhatsApp Cloud API ונשמרות ביומן הביקורת במסד הנתונים.",
    auditModeTitle: "מצב יומן ביקורת (AUDIT_MODE):",
    auditModeDesc:
      "אסימוני Meta Cloud אינם מוגדרים — הודעות מתועדות במסד הנתונים לצורכי ביקורת ללא הדמיית מסירה חיצונית.",
    tableTitle: "יומן שליחת הודעות וואטסאפ",
    storeBadge: "מאגר אימות אידמפוטנטי",
    headers: {
      recipientPhone: "נמען וטלפון",
      triggerEvent: "אירוע מפעיל",
      templateContent: "תבנית ותוכן",
      provider: "מצב ספק",
      status: "סטטוס",
      action: "פעולה",
    },
    templatePrefix: "תבנית:",
    statuses: {
      SENT_MOCK: "נרשם (מצב ביקורת)",
      SENT: "נשלח",
      DELIVERED: "נמסר",
      READ: "נקרא",
      FAILED: "נכשל",
    },
    providers: {
      AUDIT_MODE: "AUDIT_MODE",
      META_CLOUD: "META_CLOUD",
    },
    openChatBtn: "פתיחת שיחה",
  },
  reports: {
    metaTitle: "ניהול תפעול: דוחות ומשפך המרה | שלום טרקס",
    heading: "דוחות תפעול ומשפך המרה",
    subtitle: "נתונים פיננסיים מדויקים ביחידות מינוריות ומשפך אירועים מאובטח",
    ranges: {
      all: "כל הזמנים",
      "30d": "30 ימים",
      "7d": "7 ימים",
    },
    kpis: {
      collectedRevenue: "סה״כ הכנסות שנגבו",
      outstandingBalance: "יתרה לגבייה",
      viewToBookFunnel: "שיעור המרה מצפייה להזמנה",
      quotesAndInquiries: "הצעות שהונפקו",
    },
    funnel: {
      heading: "משפך המרת מסע לקוח",
      subtitle: "מעקב מגילוי המסלול ועד הצעת מחיר נעולה והזמנת אישורי הרים.",
      stepPrefix: "שלב",
      convSuffix: "המרה",
      stepNames: {
        "Trip Catalog Views": "צפיות בקטלוג המסלולים",
        "Trip Builder Invocations": "פתיחות בונה המסלול",
        "Enquiries & Quote Requests": "פניות ובקשות להצעת מחיר",
        "Accepted Quotations": "הצעות מחיר שאושרו",
        "Confirmed Mountain Bookings": "הזמנות מאושרות",
      },
    },
    routes: {
      heading: "ביקוש והכנסות לפי מסלול",
      subtitle: "ביצועים תפעוליים לכל מסלול בקטלוג.",
      headers: {
        trekRoute: "מסלול",
        views: "צפיות",
        quotes: "הצעות",
        bookings: "הזמנות",
        collected: "נגבה (USD)",
      },
    },
    addons: {
      heading: "ביקוש לשדרוגים ותוספות",
      subtitle: "התוספות המבוקשות ביותר בהזמנות.",
      empty: "טרם נרשמו בקשות לתוספות.",
      requestedPrefix: "נבחר",
      timeSingular: "פעם אחת",
      timePlural: "פעמים",
    },
    audit: {
      heading: "יומן ביקורת תפעולי (25 אחרונים)",
      entriesSuffix: "רשומות",
      empty: "טרם נרשמו פעולות ניהול ביומן הביקורת.",
      headers: {
        timestamp: "זמן",
        actor: "מבצע",
        role: "תפקיד",
        action: "פעולה",
        entity: "ישות",
      },
    },
    exportBtn: "ייצוא דו״ח תפעולי ל-CSV",
  },
};

export const ADMIN_COPY: Record<Locale, AdminCopy> = {
  en: enCopy,
  he: heCopy,
};

export function getAdminCopy(locale: Locale): AdminCopy {
  return ADMIN_COPY[locale];
}
