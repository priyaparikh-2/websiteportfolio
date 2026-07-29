import { NumberedItem } from "./types";

// Every string below is supplied verbatim by Priya, do not rewrite,
// summarize, or embellish. Only responsive line breaks/typography may vary.
//
// STATUS: all three screenshots supplied, hero (onboarding welcome +
// plan reveal), the Fitness Context onboarding step, and the plan sidebar
// (meal skeleton + weekly workout). "From Idea to Prototype" still uses an
// original, generalized flow diagram instead of a screenshot, per Priya's
// go-ahead, since no flow screenshot was supplied.

export const nurishi = {
  breadcrumb: ["Product Management", "Self-Built Products", "Nurishi"],

  hero: {
    eyebrow: "SELF-BUILT PRODUCT",
    title: "NURISHI",
    tagline: "An AI health coach for Indian parents that plans with you, in the food you already cook.",
    intro: [
      "Nurishi is a health coaching app for older Indian parents, built around two AI coaches, Noor for nutrition and Rishi for fitness, who work with the food and routines a household already has, instead of asking someone to replace them.",
      "I conceived, designed, and built the product to explore one question: what does it take for an AI coach to feel like a plan, not a chatbot waiting to be interrogated?"
    ],
    meta: {
      role: "Product concept, UX, voice design, and AI-assisted build",
      format: "Web and mobile health coaching product",
      status: "Self-built, in active development",
      coreRule: "Arrive with a plan. Refine it by talking. Keep eating what you already cook."
    },
    image: {
      src: "/images/nurishi/hero.jpg",
      alt: "Nurishi onboarding and first-plan screens showing the meal skeleton and protein target delivered right after onboarding."
    }
  },

  whyIMadeIt: {
    heading: "WHY I MADE IT",
    body: [
      "Most health apps assume a default user who counts calories, has gym access, and is willing to replace their diet with something unfamiliar. That default fails a large and specific group: older Indian parents whose diet, language, and daily rhythm were never built into the product in the first place.",
      "The deeper problem wasn't nutrition literacy. Indian parents largely already know what's healthy. What was missing was a coach that treated their existing food as the foundation, not the obstacle, and a voice that didn't sound like one more authority lecturing them about a lifestyle they've had for sixty years.",
      "I wanted a coach that sounded like it was on their side, not one more institution asking them to change everything at once."
    ],
    pullQuote: "The coach should sound like someone who already knows what's in your kitchen."
  },

  productRule: {
    heading: "THE PRODUCT RULE",
    body: [
      "The product is organized around a single constraint: a user should never open the app to an empty conversation. The moment onboarding finishes, Nurishi generates a real plan, a daily meal skeleton with a protein target, and a Week 1 workout plan grounded in equipment the person actually has, before any chat begins.",
      "There is nothing to figure out how to ask. The plan is already there, and the coach's first message references it directly.",
      "That rule shaped everything downstream: what onboarding needed to capture, what the coach's first message could say, and why the chat interface exists to refine a plan rather than generate one from scratch."
    ],
    subheading: "TWO PRINCIPLES",
    principles: [
      { number: "01", heading: "WORK WITH WHAT'S THERE", body: "A meal plan built from dal, roti, sabzi, and paneer is more useful than one built from ingredients a household doesn't already buy. Nurishi treats the existing diet as the foundation, and finds protein and nutrition gains inside it, not around it." },
      { number: "02", heading: "A COACH, NOT AN AUTHORITY", body: "Noor and Rishi are voiced like the user's own adult children, the people already encouraging them to take their health seriously. Warmth first, guidance second, never a lecture." }
    ] as NumberedItem[],
    visual: {
      src: "/images/nurishi/onboarding-fitness-context.png",
      alt: "The Nurishi Fitness Context onboarding step capturing equipment, session length, and mobility limits.",
      caption: "Onboarding captures enough real context that the coach can build a workout plan without guessing."
    }
  },

  howItWorks: {
    heading: "HOW IT WORKS",
    intro: [
      "Nurishi's onboarding is short but specific: health conditions, dietary restrictions, and, for anyone training with Rishi, the equipment, time, and mobility limits that make a workout plan realistic instead of generic.",
      "The moment onboarding completes, the app generates the user's first plan and drops it directly into the coach's opening message. From there, chat becomes the place to refine a plan that already exists, not to build one from nothing."
    ],
    steps: [
      { number: "01", heading: "ONBOARD", body: "Share health conditions, dietary needs, and, if training, equipment and mobility limits." },
      { number: "02", heading: "GENERATE", body: "Nurishi builds a daily meal skeleton with a protein target, and a Week 1 workout plan if relevant." },
      { number: "03", heading: "ARRIVE", body: "Land in chat with the plan already visible and the coach's first message referencing it." },
      { number: "04", heading: "REFINE", body: "Ask Noor or Rishi to adjust: swap an ingredient, change a session length, work around a bad knee." },
      { number: "05", heading: "RETURN", body: "Come back day to day with a plan that's already yours, not a blank box to start over in." }
    ] as NumberedItem[],
    visual: {
      src: "/images/nurishi/plan-sidebar.jpg",
      alt: "The Nurishi plan sidebar shown alongside the chat, with the meal skeleton, protein target, and weekly workout visible.",
      caption: "The plan lives alongside the conversation, not buried inside it."
    }
  },

  connectedFeatures: {
    heading: "DIARY, PROGRESS, AND THE REWARD LAYER",
    intro: "The plan is only the starting point. Diary, Progress, and a lightweight reward layer turn repeated use into something the user can actually see and return to.",
    features: [
      { number: "01", heading: "GAMIFICATION", body: "A lightweight reward layer gives repeated check-ins a sense of momentum without making the experience feel competitive." },
      { number: "02", heading: "DIARY", body: "A private diary turns individual check-ins into a personal record users can return to over time." },
      { number: "03", heading: "PROGRESS", body: "Progress tracking makes consistency and change visible, so users can see what their repeated entries are building toward." }
    ] as NumberedItem[],
    closing: "The three work as one system: users record experiences through the Diary, build continuity through repeated use, and see that continuity reflected back through Progress and the reward layer."
  },

  leadsNotWaits: {
    heading: "A COACH THAT LEADS, NOT WAITS",
    body: [
      "The hardest product decision was also the simplest: the coach needed to go first.",
      "Most chat-based products wait for the user to know what to ask. That default works for people comfortable interrogating software. It doesn't work for someone unfamiliar with structured self-tracking, who will simply close the app rather than figure out a good opening question.",
      "Nurishi inverts that. The AI generates a complete plan the moment onboarding ends, and the chat exists downstream of that plan, as a place to negotiate it, not originate it.",
      "The plan also carries real constraints, not just preferences. Health conditions and mobility limits shape what the coach is allowed to suggest, so guidance stays medically sensible for an age group where hypertension, diabetes, and joint issues are common."
    ],
    calloutLabel: "KEY PRODUCT DECISION",
    callout: "Deliver the plan before the conversation, not after it."
  },

  visualDirection: {
    heading: "VISUAL DIRECTION",
    body: [
      "Nurishi needed to feel calm and legible rather than clinical or gamified, an interface an older parent could sit with, not a dashboard demanding to be optimized.",
      "Type sizes, tap targets, and contrast were set for an older-adult audience first, with the coach personas carrying warmth through language rather than through decoration.",
      "The desktop layout keeps the plan visible at all times, alongside the conversation, so the two never feel like separate destinations."
    ],
    logo: { src: "/images/nurishi/nurishi-logo.png", alt: "Nurishi wordmark." }
  },

  fromIdeaToPrototype: {
    heading: "FROM IDEA TO PROTOTYPE",
    body: [
      "The project began with a diagnosis, not a feature list: the app had a chat interface with nothing to say. I mapped the full journey from onboarding through plan generation, chat, and weekly regeneration before touching any UI.",
      "AI-assisted development, built in partnership with Lovable, let me move from spec to a working prototype quickly, and made a lot of decisions concrete that would have stayed abstract in a deck: where the plan should live on screen, what the coach's first message should say, what happens when a plan fails to generate.",
      "Writing the plan-first specification forced a lot of small but real product decisions: what happens when equipment is left blank, how a regeneration limit should behave, what a user sees while a plan is being generated instead of a blank loading screen."
    ],
    // Original, generalized diagram (not a screenshot), see status note.
    flow: {
      stages: [
        { label: "Onboard", body: "Health conditions, dietary needs, equipment and mobility limits" },
        { label: "Generate", body: "Meal skeleton, protein target, and Week 1 workout plan" },
        { label: "Arrive", body: "Chat opens with the plan already visible" },
        { label: "Refine", body: "Adjust the plan through conversation with Noor or Rishi" },
        { label: "Regenerate", body: "A new plan each week, still grounded in the same constraints" }
      ],
      label: "Onboarding-to-plan flow"
    },
    caption: "The mapped journey moved from onboarding through plan generation into an ongoing, plan-aware conversation. A generalized representation of the flow, not a product screenshot."
  },

  whatIdTestNext: {
    heading: "WHAT I WOULD TEST NEXT",
    intro: "The plan-first bet is strong, but untested at scale. These are the first questions I would test with real users:",
    questions: [
      { number: "01", heading: "", body: "Does receiving a plan immediately increase Day-2 return rate, or does it just shift the point where users drop off?" },
      { number: "02", heading: "", body: "Is a repeatable meal skeleton satisfying over multiple weeks, or does it need more variety than cost and cultural fit initially suggested?" },
      { number: "03", heading: "", body: "Does voicing the coach like an adult child build trust, or does it read as presumptuous to some users?" },
      { number: "04", heading: "", body: "Does the 24-hour regeneration limit feel like a sensible pace, or like an arbitrary restriction?" }
    ] as NumberedItem[],
    qualification: "These are proposed validation questions, not claims about completed user research or product performance."
  },

  whatILearned: {
    heading: "WHAT I LEARNED",
    body: [
      "Nurishi clarified that gamification is only useful when it helps people notice continuity. The Diary and Progress views mattered because a single entry has limited value on its own; the product becomes useful when repeated entries form a record users can understand. The reward layer needed to support that accumulation rather than distract from it."
    ]
  },

  nav: {
    back: { label: "BACK TO PRODUCT MANAGEMENT", href: "/product-management" },
    // Navota's route exists now, so the "next" link is filled per the
    // spec's own conditional rule ("do not assign unless its route already
    // exists", it now does).
    next: { label: "NAVOTA", href: "/product-management/navota" }
  }
};
