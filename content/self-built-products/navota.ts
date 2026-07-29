import { NumberedItem } from "./types";

// Every string below is supplied verbatim by Priya, do not rewrite,
// summarize, or embellish. Only responsive line breaks/typography may vary.
//
// STATUS: corrected report supplied and verified, all three scenarios now
// reconcile between the page-1 summary and the itemized jurisdiction
// detail (each within $1, i.e. rounding only). Hero, report-detail
// gallery, and the "View sample report" link are now live.

export const navota = {
  breadcrumb: ["Product Management", "Self-Built Products", "Navota"],

  hero: {
    eyebrow: "SELF-BUILT PRODUCT",
    title: "NAVOTA",
    tagline: "Film incentive analysis built for production decisions, not headline percentages.",
    intro: [
      "Navota is a decision-support tool for film and television producers comparing incentive strategies before locking a production plan. It turns project details, including budget, shoot length, union status, local hiring, transferability, and recovery priorities, into comparable jurisdiction scenarios, estimated net recovery, timing, and compliance risks.",
      "I conceived and built the prototype to address a specific failure in production planning: the advertised incentive rate rarely tells a producer what the incentive will actually be worth after qualifying-spend rules, exclusions, bonuses, transfer discounts, broker fees, recovery timelines, and filing requirements."
    ],
    meta: {
      role: "Product concept, domain research, UX, report design, and AI-assisted build",
      format: "Decision-support web application and report generator",
      status: "Self-built prototype",
      primaryOutput: "Comparative film-incentive analysis report"
    },
    image: {
      primarySrc: "/images/navota/report-page-1.jpg",
      secondarySrc: "/images/navota/report-page-2.jpg",
      alt: "Two-page Navota incentive-analysis report showing a production overview, scenario comparison, jurisdiction economics, recovery timing, risk flags, and source verification."
    }
  },

  whyIMadeIt: {
    heading: "WHY I MADE IT",
    body: [
      "Film incentives can determine where a production shoots, how a budget is allocated, and whether a project becomes financially viable. Yet the information is usually published jurisdiction by jurisdiction, while the actual decision has to be made project by project.",
      "A producer does not simply need to know that a state or country advertises a 25% or 40% credit. They need to know which parts of their budget qualify, what is excluded, whether the credit is refundable or transferable, what it may sell for, how long recovery could take, and which deadlines could eliminate the benefit entirely.",
      "The headline rate is often the easiest number to find and the least useful number for making the decision."
    ],
    pullQuote: "The real question is not \u201CWhich jurisdiction offers the largest credit?\u201D It is \u201CWhat will this production actually recover, when, and at what risk?\u201D"
  },

  productDecision: {
    heading: "START WITH THE PRODUCTION, NOT THE JURISDICTION",
    body: [
      "Most incentive research begins with a location and explains the program available there. Navota reverses that structure.",
      "The product begins with the production itself: what is being made, how much it costs, how long it will shoot, who will be hired, how the production can divide its work, whether credits need to be transferred, and how quickly the money needs to return.",
      "Those inputs allow Navota to compare locations in the context of the same project rather than presenting a directory of disconnected programs.",
      "The product is therefore not designed to answer, \u201CWhat is the Georgia credit?\u201D It is designed to answer, \u201CWhat happens to this particular production if part of it moves to Georgia?\u201D"
    ],
    calloutLabel: "KEY PRODUCT DECISION",
    callout: "Model the project first. Apply the incentive rules second."
  },

  intake: {
    heading: "THE INTAKE",
    body: [
      "The intake translates a production plan into the variables that materially affect incentive eligibility and recovery.",
      "The initial prototype asks for information such as production type, total budget, principal-photography length, union status, expected local hiring, preferred credit mechanism, and the production's recovery timeline.",
      "The goal is not to reproduce an entire film budget inside the form. It is to collect enough structured context to produce useful scenarios while keeping the initial analysis accessible."
    ],
    categories: [
      { number: "01", heading: "PROJECT", body: "Production title and production type" },
      { number: "02", heading: "SCALE", body: "Total budget and principal-photography length" },
      { number: "03", heading: "LABOR", body: "Union status and expected local-crew percentage" },
      { number: "04", heading: "LIQUIDITY", body: "Preference for refundable, transferable, or otherwise monetizable credits" },
      { number: "05", heading: "TIMING", body: "How quickly the production needs to recover the incentive after wrap" },
      { number: "06", heading: "PLANNING PRIORITIES", body: "Existing location assumptions and the production's willingness to consider alternatives" }
    ] as NumberedItem[],
    visual: {
      src: "/images/navota/intake-project-basics.png",
      alt: "Navota intake form collecting production type, budget, shoot length, labor assumptions, credit preferences, and recovery priorities."
    }
  },

  howItWorks: {
    heading: "HOW IT WORKS",
    intro: "Navota turns the intake into a sequence of comparable planning decisions. The product is designed to show not only which scenario produces the strongest estimated recovery, but why.",
    steps: [
      { number: "01", heading: "DEFINE THE PRODUCTION", body: "Capture the scale, format, schedule, labor structure, and financial priorities of the project." },
      { number: "02", heading: "IDENTIFY ELIGIBLE JURISDICTIONS", body: "Match the production profile against relevant incentive programs and eligibility conditions." },
      { number: "03", heading: "ESTIMATE QUALIFYING SPEND", body: "Separate the portions of the budget that may qualify from excluded or location-specific costs." },
      { number: "04", heading: "BUILD COMPARABLE SCENARIOS", body: "Create an anchored plan, a practical optimization, and a more ambitious alternative." },
      { number: "05", heading: "CALCULATE RECOVERY", body: "Estimate gross credit, transfer or broker effects, net cash recovery, and the remaining production cost." },
      { number: "06", heading: "SURFACE RISK", body: "Flag deadlines, thresholds, exclusions, cultural tests, local-hire requirements, and other conditions that could affect qualification." },
      { number: "07", heading: "VERIFY THE BASIS", body: "Identify the primary program sources, the date checked, and the confidence level of each assumption." }
    ] as NumberedItem[]
  },

  threeScenarios: {
    heading: "THREE SCENARIOS, NOT ONE ANSWER",
    body: [
      "A production-location decision rarely has one objectively correct answer. The highest theoretical credit may require an impractical allocation, introduce additional compliance, delay recovery, or conflict with the creative and logistical plan.",
      "Navota therefore presents three scenarios rather than a single recommendation."
    ],
    scenarios: [
      { number: "01", heading: "ANCHORED PLAN", body: "Reflects the production's existing assumptions and shows the likely incentive outcome without materially changing the plan." },
      { number: "02", heading: "OPTIMISED PLAN", body: "Reallocates eligible work where a realistic change could improve net recovery without turning the production into an entirely different operation." },
      { number: "03", heading: "BLUE SKY", body: "Tests a more aggressive allocation to reveal the upper edge of the opportunity and the tradeoffs required to reach it." }
    ] as NumberedItem[],
    closing: "The comparison makes the distance between the current plan and the theoretical upside visible. The producer can then decide whether the additional recovery is worth the operational change.",
    visual: {
      src: "/images/navota/anchored-plan-step.png",
      alt: "Navota product screen for selecting jurisdictions and setting a budget split, with a note that Navota auto-generates the Optimised and Blue Sky scenarios from the plan.",
      caption: "An actual product screen: the anchored plan a producer sets directly generates the other two scenarios automatically."
    }
  },

  reportMakesVisible: {
    heading: "WHAT THE REPORT MAKES VISIBLE",
    body: [
      "The report is designed to separate the numbers that are often collapsed into one advertised percentage.",
      "It shows the production-level result first, then allows the reader to inspect the assumptions underneath it."
    ],
    categories: [
      { heading: "NET RECOVERY", body: "The estimated cash value remaining after the relevant transfer discount, broker cost, or refund mechanism." },
      { heading: "NET PRODUCTION COST", body: "The remaining production cost after estimated incentive recovery." },
      { heading: "QUALIFYING SPEND", body: "The part of the allocated budget expected to satisfy the jurisdiction's program rules." },
      { heading: "RECOVERY TIMING", body: "An estimate of when the production may receive or monetize the benefit after wrap." },
      { heading: "BONUS CONDITIONS", body: "Additional value tied to requirements such as local hiring, promotional placement, or other program-specific thresholds." },
      { heading: "COMPLIANCE FLAGS", body: "Deadlines, exclusions, minimum-spend rules, certification requirements, and other risks that could invalidate or reduce the incentive." },
      { heading: "SOURCE CONFIDENCE", body: "The primary source, verification date, and confidence level supporting each program assumption." }
    ],
    pullQuote: "A useful financial tool should expose the assumptions underneath the answer."
  },

  exampleReport: {
    heading: "THE REPORT AS A DECISION DOCUMENT",
    body: [
      "The example report models an $18 million feature film with 42 days of principal photography and compares an anchored, optimised, and blue-sky production plan across U.S. and United Kingdom jurisdictions.",
      "The first page is intended for the decision-maker. It summarizes the project, places the scenarios beside one another, and makes the estimated recovery and remaining production cost immediately comparable.",
      "The second page is intended for scrutiny. It breaks the selected scenario into jurisdiction-level economics, bonus conditions, transfer mechanics, estimated receipt timing, compliance risks, and source verification.",
      "The report does not hide complexity, but it gives that complexity an order."
    ],
    gallery: [
      { src: "/images/navota/report-page-1.jpg", alt: "Navota report page 1: production overview and scenario comparison across the anchored, optimised, and blue-sky plans." },
      { src: "/images/navota/report-page-2.jpg", alt: "Navota report detail showing jurisdiction-level qualifying spend, credit mechanisms, estimated recovery timing, compliance warnings, positive conditions, and verified source records." },
      { src: "/images/navota/report-page-3.jpg", alt: "Navota report page 3: blue-sky scenario jurisdiction detail and closing planning-purposes disclaimer." }
    ],
    caption: "The detailed layer explains how the comparison was calculated and what could still change the result.",
    sampleReportUrl: "/navota-example-report.pdf",
    sampleReportLabel: "VIEW SAMPLE REPORT"
  },

  trust: {
    heading: "TRUST IS PART OF THE PRODUCT",
    body: [
      "Film incentives sit at the intersection of legislation, production accounting, government administration, and changing market conditions. A polished answer without visible provenance would be more dangerous than useful.",
      "Navota therefore treats confidence, verification date, source type, and compliance risk as product information rather than legal fine print.",
      "The report distinguishes between values verified against primary government or film-commission sources and estimates affected by market conditions, such as the price of transferring a credit.",
      "It also makes the boundary of the product explicit. Navota can structure a decision, reveal assumptions, and identify questions that require professional confirmation. It cannot certify final eligibility or replace an entertainment CPA, attorney, film commission, or revenue authority."
    ],
    calloutLabel: "PRODUCT BOUNDARY",
    callout: "Planning intelligence, not filing advice.",
    qualification: "Navota is intended for pre-production planning only. It does not provide tax, legal, accounting, or financial advice. Final eligibility and qualifying spend must be confirmed by qualified professionals and the relevant program authorities."
  },

  coreTradeoff: {
    heading: "USEFUL BEFORE PERFECT",
    body: [
      "A complete incentive determination can require line-level budget analysis, legal interpretation, payroll records, residency information, vendor documentation, application history, and a post-production audit.",
      "Requiring all of that before showing any value would turn Navota into a filing system and make early comparison impractical.",
      "The prototype instead produces a structured planning estimate from the information available before production is locked. It makes assumptions visible, assigns confidence, and tells the user where professional verification is still required.",
      "The tradeoff is deliberate: provide enough rigor to improve the location decision without pretending that an early-stage model is a final tax filing."
    ]
  },

  whyThisFitMe: {
    heading: "WHY THIS PROBLEM FIT ME",
    body: [
      "My background sits across film, product management, and AI production software. I have worked on tools for film budgeting and scheduling, spoken directly with filmmakers and enterprise production teams, and seen how quickly a seemingly simple production decision becomes a chain of financial, logistical, and compliance questions.",
      "Navota extends that experience into a different part of pre-production. The product is not about replacing the people who understand incentives most deeply. It is about helping a production ask better questions before the expensive decisions harden."
    ]
  },

  whatIdTestNext: {
    heading: "WHAT I WOULD TEST NEXT",
    intro: "The prototype's next challenge is not producing more information. It is determining which information helps a producer make a better decision and which merely makes the report look more authoritative.",
    questions: [
      { number: "01", heading: "", body: "Do producers understand the difference between gross credit and estimated net cash recovery without additional explanation?" },
      { number: "02", heading: "", body: "Does the three-scenario structure make the decision clearer, or does it create unnecessary choice?" },
      { number: "03", heading: "", body: "Which assumptions do producers need to edit directly before they trust the comparison?" },
      { number: "04", heading: "", body: "Do compliance and timing flags materially change the preferred production location?" },
      { number: "05", heading: "", body: "How should Navota communicate uncertainty when program rules are verified but transfer prices, processing times, or final qualifying spend remain variable?" }
    ] as NumberedItem[],
    qualification: "These are proposed validation questions, not claims about completed user research or product performance."
  },

  whatILearned: {
    heading: "WHAT I LEARNED",
    body: [
      "Building Navota clarified that decision support depends on making tradeoffs legible, not simply producing a recommendation. A jurisdiction with the highest headline incentive can still be the wrong choice once timing, qualifying spend, pre-certification, labor, and recovery constraints are visible. The product needed to show why a scenario worked, not just rank it."
    ]
  },

  nav: {
    back: { label: "BACK TO PRODUCT MANAGEMENT", href: "/product-management" },
    previous: { label: "ORDINARY PLEASURES", href: "/product-management/ordinary-pleasures" }
  }
};
