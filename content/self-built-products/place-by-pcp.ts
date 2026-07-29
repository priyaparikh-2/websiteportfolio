import { NumberedItem } from "./types";

// Every string below is supplied verbatim by Priya, do not rewrite,
// summarize, or embellish. Only responsive line breaks/typography may vary.
//
// The settings/extension-configuration screenshot is intentionally never
// used anywhere in this file or the page, excluded per explicit instruction.
// The "Add to Studio" modal screenshot was supplied but not assigned to any
// section by the spec, so it's held back rather than force-fit somewhere.

export const placeByPcpCard = {
  slug: "place-by-pcp",
  name: "place by pcp",
  tagline: "A shared, living workspace for selections, inspiration, and client decisions.",
  metaLine: "SELF-BUILT PRODUCT · INTERIOR DESIGN · CLIENT COLLABORATION",
  cardImage: {
    src: "/images/place-by-pcp/studio-view.png",
    alt: "The place by pcp Studio view showing navigation, room filters, and a masonry moodboard of interiors and products."
  }
};

export const placeByPcp = {
  breadcrumb: ["Product Management", "Self-Built Products", "place by pcp"],

  logo: { src: "/images/place-by-pcp/logo.png", alt: "place by pcp wordmark beside a sketched chair illustration." },

  hero: {
    eyebrow: "SELF-BUILT PRODUCT",
    title: "place by pcp",
    tagline: "A shared, living workspace for selections, inspiration, and client decisions.",
    intro: [
      "place by pcp is a collaborative interior-design platform I built for a live residential project. It replaces a workflow scattered across WhatsApp, email, Pinterest, spreadsheets, product tabs, and static presentations with one shared environment.",
      "The product is designed around the actual social structure of a high-touch home project: a designer managing the work, primary clients making decisions, and family stakeholders who want visibility and a voice without turning every opinion into an edit."
    ],
    meta: {
      role: "Product concept, product management, UX, visual design, and AI-assisted development",
      format: "Client-facing web application and Chrome extension",
      status: "Live client prototype",
      productAreas: "Workflow design, collaboration, sourcing, budgeting, and curation"
    },
    images: {
      selections: { src: "/images/place-by-pcp/selections-grid.png", alt: "" },
      studio: { src: "/images/place-by-pcp/studio-view.png", alt: "" }
    },
    combinedAlt: "Two place by pcp screens showing the structured product-selection registry and the visual per-room Studio moodboard.",
    caption: "The product separates structured decision-making from visual exploration while keeping both inside the same project."
  },

  whyIMadeIt: {
    heading: "WHY I MADE IT",
    body: [
      "The middle of an interior-design project is strangely difficult to see.",
      "A product may begin as a browser tab, move into a WhatsApp thread, appear on a Pinterest board, enter a spreadsheet, and eventually become a line in a presentation. The image, price, room, status, client reaction, and design rationale rarely remain connected.",
      "That fragmentation creates work for the designer and uncertainty for the client. Links disappear. Decisions lose context. Budgets become stale. The client sees polished presentations but not the living process that produced them.",
      "I built place by pcp to make that process visible, organized, and collaborative without reducing it to a project-management dashboard."
    ],
    pullQuote: "The product is not a better spreadsheet. It is a shared memory of the design process."
  },

  productDecision: {
    heading: "SEPARATE INSPIRATION FROM COMMITMENT",
    body: [
      "The central product decision was to recognize that inspiration and selection are related, but they are not the same activity.",
      "A moodboard is emotional, associative, and unfinished. A product registry is structured, financial, and increasingly consequential. Combining them into one interface would make the moodboard feel administrative and the registry feel imprecise.",
      "I therefore designed two connected modes."
    ],
    modes: [
      { number: "01", heading: "SELECTIONS", body: "The functional layer of the project. Products are organized by room, category, vendor, price, status, priority, and purchasing information. Clients can browse, compare, react, and understand how individual objects affect the broader budget." },
      { number: "02", heading: "STUDIO", body: "The visual and emotional layer. Room imagery, reference interiors, existing pieces, materials, and product inspiration live in a more atmospheric masonry layout. Studio is intended to feel like a private editorial space rather than a database." }
    ] as NumberedItem[],
    closing: "An inspiration item can move into Selections when it becomes a serious candidate. A selected product can remain visible inside Studio when it contributes to the room's visual direction. The two modes remain distinct without becoming disconnected.",
    calloutLabel: "KEY PRODUCT DECISION",
    callout: "Give emotional exploration and operational decision-making different interfaces."
  },

  captureWhereSourcing: {
    heading: "CAPTURE WHERE SOURCING ALREADY HAPPENS",
    body: [
      "The primary input mechanism is a Chrome extension.",
      "Interior sourcing already happens across vendor websites, so asking the designer to copy every product into a separate form would recreate the administrative work the product was meant to remove.",
      "The extension reads product information from the page, pre-populates the available fields, and allows the designer to review the result before saving it directly into the project registry."
    ],
    captureList: ["Product name", "Price", "Vendor", "Product image", "Dimensions", "Material", "Color", "Product URL"],
    afterCaptureList: "The designer then assigns the item to a room, category, status, and priority.",
    technicalDetail: "Product extraction uses a combination of structured page data and fallback heuristics, including JSON-LD, Shopify data, Next.js page data, and DOM inspection.",
    duplicateDetail: "Before saving, duplicate detection checks for an exact URL match and high title similarity. The designer can review the warning and still choose to add the item when the apparent duplicate is intentional."
  },

  workflowVisual: {
    detect: { src: "/images/place-by-pcp/extension-detect.png", alt: "An Arhaus product page with the place by pcp Chrome extension active in the browser." },
    form: { src: "/images/place-by-pcp/extension-form.png", alt: "The place by pcp extension displaying an extracted product image, name, price, vendor, room, category, status, and priority fields." },
    caption: "The extension turns a product page into a structured selection without forcing the designer to leave the sourcing workflow.",
    steps: [
      { number: "01", heading: "BROWSE", body: "The designer sources products on existing vendor websites." },
      { number: "02", heading: "EXTRACT", body: "The extension identifies the available product information." },
      { number: "03", heading: "REVIEW", body: "The designer corrects or completes the metadata." },
      { number: "04", heading: "CLASSIFY", body: "The item receives a room, category, status, and priority." },
      { number: "05", heading: "SAVE", body: "The product is written directly into the shared registry." }
    ] as NumberedItem[]
  },

  livingRegistry: {
    heading: "THE LIVING REGISTRY",
    body: [
      "Selections is the operational center of the platform.",
      "Every product remains connected to the information needed to understand and act on it: where it belongs, what it costs, who sells it, whether it is only inspiration or under serious consideration, whether it has been ordered, and how the client has responded.",
      "Users can move between a visual grid and a compact table without changing the underlying data.",
      "The grid supports visual comparison and browsing. The table supports budgeting, review, and export."
    ],
    capabilities: [
      { heading: "ROOM FILTERING", body: "The same room list is used across the extension, Selections, and Studio. Rooms are stored centrally rather than hardcoded into each interface." },
      { heading: "DYNAMIC BUDGET TOTALS", body: "The displayed budget updates according to the currently visible room or selection set." },
      { heading: "STATUS AND PRIORITY", body: "Items can move through states such as Inspiration, Considering, Shortlisted, and Ordered while retaining a separate level of purchasing priority." },
      { heading: "CLIENT REACTIONS", body: "Clients and family stakeholders can express a lightweight preference without replacing the designer's structured decision process." },
      { heading: "ARCHIVE AND RECOVERY", body: "Items can be removed from the active project without being permanently destroyed, then restored when required." },
      { heading: "EXPORT", body: "The table view can be downloaded as CSV or Excel for purchasing, review, or external coordination." }
    ]
  },

  structureVisual: {
    editor: { src: "/images/place-by-pcp/item-editor.png", alt: "The place by pcp item editor showing product details, classification, status, priority, archive, and delete controls." },
    table: { src: "/images/place-by-pcp/table-export.png", alt: "The place by pcp table view showing room, category, vendor, price, quantity, status, priority, and export controls." },
    caption: "The same selection can be experienced visually, edited in detail, or reviewed as structured project data."
  },

  participation: {
    heading: "PARTICIPATION WITHOUT CHAOS",
    body: [
      "A residential project can involve more people than the person formally hiring the designer.",
      "Partners, parents, siblings, and other family members may have meaningful opinions, but giving every participant full editing authority would weaken the curated workflow and make accountability unclear.",
      "I designed the access model around different levels of participation."
    ],
    roles: [
      { heading: "ADMIN", body: "The designer can view and edit selections, manage rooms, archive or delete records, configure the project, and see budget information." },
      { heading: "CLIENT", body: "The primary client can view the complete project, participate in decisions, and access the budget and collaborative tools." },
      { heading: "GUEST", body: "Family stakeholders can browse, react, post notes, and share inspiration without changing structured product records or viewing information that should remain restricted." }
    ],
    closing: "The goal was not to remove family participation. It was to give that participation a form that did not allow the design process to become directionless.",
    calloutLabel: "KEY PRODUCT DECISION",
    callout: "Visibility should be broad. Editing authority should not be."
  },

  conversationContext: {
    heading: "KEEPING CONVERSATION IN CONTEXT",
    body: [
      "Design communication does not consist only of formal approvals.",
      "Clients send Instagram posts, Pinterest links, videos, products, observations, and half-formed ideas. These fragments are often useful, but they become difficult to interpret once they are separated from the room or decision that prompted them.",
      "The Notes & Links layer keeps that informal communication inside the project.",
      "Users can share a URL, add a note, associate it with a room, react, and reply directly to a message. The feature is intentionally lightweight. It is not meant to replace every form of communication; it is meant to keep design-specific communication attached to the design work."
    ]
  },

  studioExperience: {
    heading: "STUDIO AS AN EXPERIENCE",
    body: [
      "Studio is deliberately less dense than Selections.",
      "At rest, the interface gives priority to the images. Product and reference metadata appears only when it becomes useful, keeping the room's atmosphere from being overwhelmed by labels and controls.",
      "Inspiration can be uploaded directly or added through a URL. Items already marked as inspiration in Selections can also surface inside Studio, while promising Studio items can move into the purchasing workflow.",
      "The background adapts to the imagery within the selected room, allowing each space to develop its own visual tone."
    ],
    closing: "The purpose of Studio is not to make the product prettier. It is to preserve the emotional form of the design process alongside the financial and operational form.",
    visual: {
      src: "/images/place-by-pcp/studio-view.png",
      alt: "The place by pcp Studio view showing a per-room masonry moodboard of interiors, furniture, lighting, and selected products.",
      caption: "Studio preserves the visual and associative side of the project without mixing it into the structured product registry."
    }
  },

  buildChoices: {
    heading: "BUILD CHOICES",
    intro: "I chose the product architecture for the scale and reality of the project rather than treating the prototype as a miniature enterprise platform.",
    stack: [
      { label: "FRONTEND", value: "HTML, CSS, and vanilla JavaScript", body: "Chosen for speed, direct control, and a small codebase without a framework dependency." },
      { label: "DATA", value: "Airtable", body: "Used as the shared source of truth for selections, rooms, inspiration, notes, reactions, and project history. Airtable also gives a non-technical designer direct visibility into the underlying records." },
      { label: "UPLOADS", value: "Cloudinary", body: "Used for room imagery, moodboards, and other uploaded visual assets." },
      { label: "CAPTURE", value: "Chrome Extension, Manifest V3", body: "Used to bring product data into the platform from vendor websites." },
      { label: "DEPLOYMENT", value: "GitHub and Vercel", body: "Changes move through a staging branch and preview environment before reaching the client-facing build." }
    ],
    closing: "The architecture is intentionally practical. It allowed me to build, test, and operate a real client workflow without creating infrastructure that the current product did not need."
  },

  productBoundary: {
    heading: "A CLIENT PROTOTYPE, NOT YET A PLATFORM",
    body: [
      "place by pcp was built for one trusted residential project, and some of its current choices reflect that scale.",
      "The present build uses lightweight persistent access appropriate to a small known user group. A multi-client commercial product would require stronger authentication, project-level data isolation, more formal permission enforcement, and a client-distribution system for the extension.",
      "That boundary is intentional and visible. The prototype was designed to prove the workflow before investing in platform infrastructure."
    ],
    calloutLabel: "CURRENT PRODUCT BOUNDARY",
    callout: "A functioning single-client system with a path toward multi-client architecture."
  },

  mostImportantDecisions: {
    heading: "THE MOST IMPORTANT PRODUCT DECISIONS",
    decisions: [
      { number: "01", heading: "CAPTURE PRODUCTS FROM THE BROWSER", body: "The input mechanism lives where sourcing already happens, reducing repetitive entry and lost product context." },
      { number: "02", heading: "SEPARATE SELECTIONS FROM STUDIO", body: "Operational decisions and visual exploration remain connected without forcing one interface to perform two incompatible jobs." },
      { number: "03", heading: "CENTRALIZE ROOMS", body: "The room list acts as shared infrastructure across the extension, registry, Studio, notes, and future modules." },
      { number: "04", heading: "DESIGN PARTICIPATION BY ROLE", body: "Clients and family members can remain involved without receiving the same authority over structured project records." }
    ] as NumberedItem[]
  },

  whatIdTestNext: {
    heading: "WHAT I WOULD TEST NEXT",
    intro: "The current product proves that the workflow can live in one place. The next questions concern how well that structure supports decisions over the life of a project.",
    questions: [
      { number: "01", heading: "", body: "Does saving through the extension materially reduce the time required to maintain an accurate product registry?" },
      { number: "02", heading: "", body: "Do clients understand the difference between inspiration, consideration, and commitment without additional explanation?" },
      { number: "03", heading: "", body: "Which reactions and comments actually help the designer make a decision, and which create more noise?" },
      { number: "04", heading: "", body: "Does separating Studio from Selections make the project easier to understand, or does it make users uncertain about where an item belongs?" },
      { number: "05", heading: "", body: "What changes when the system supports several clients and projects rather than one trusted residential engagement?" }
    ] as NumberedItem[],
    qualification: "These are proposed validation questions, not claims about completed formal user research or measured product performance."
  },

  whatILearned: {
    heading: "WHAT I LEARNED",
    body: [
      "Building place by pcp taught me that product architecture mattered more than adding features. The value came from connecting capture, room organization, collaboration, budget, and procurement into one coherent path, not creating another place to save beautiful objects. AI helped me move faster as an engineering collaborator, but the product strategy still depended on deciding what the system should make easier."
    ]
  },

  nav: {
    back: { label: "BACK TO PRODUCT MANAGEMENT", href: "/product-management" },
    next: { label: "NAVOTA", href: "/product-management/navota" }
  }
};
