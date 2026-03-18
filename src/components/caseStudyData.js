export const caseStudyData = {
  1: {
    title: "MedRemind",
    subtitle: "Redesigning medication adherence for elderly users",
    context:
      "Adults over 65 take an average of 4-5 prescription medications daily. Non-adherence costs the US healthcare system over $300 billion annually and leads to 125,000 preventable deaths. Existing apps were designed for tech-savvy users — not for people dealing with vision impairment, cognitive load, and multiple caregivers.",
    role: ["Lead UX Researcher", "Interaction Designer", "Prototype Builder", "Usability Test Facilitator"],
    methods: [
      { name: "Semi-structured Interviews", why: "To understand emotional barriers beyond usability — shame, dependency, fear of judgment from caregivers." },
      { name: "Contextual Inquiry", why: "Observing users in their home environment revealed workarounds invisible in a lab setting." },
      { name: "Journey Mapping", why: "Mapped the full medication cycle from prescription to disposal to find friction across the entire experience." },
      { name: "Usability Testing", why: "Six moderated sessions with low-to-mid fidelity prototypes to validate interface decisions." },
    ],
    insights: [
      {
        statement: "Caregivers create as much confusion as they resolve.",
        quote: "\"My daughter set up the app but now I cannot figure out what she changed. I just stopped using it.\"",
        implication: "Design for multiple user roles — patient and caregiver — with clearly delineated permissions.",
      },
      {
        statement: "Error recovery is more important than error prevention.",
        quote: "\"I accidentally marked the wrong pill as taken. I did not know how to undo it so I just guessed.\"",
        implication: "Every action must be reversible. Undo should be the most accessible function in the interface.",
      },
      {
        statement: "Alarm fatigue causes users to dismiss critical reminders.",
        quote: "\"I have so many alerts I just swipe them away now without reading them.\"",
        implication: "Reduce notification frequency and increase salience through context-aware timing.",
      },
      {
        statement: "Medication names are barriers, not identifiers.",
        quote: "\"I do not know what metoprolol is. I know the little blue oval one.\"",
        implication: "Use visual identifiers (shape, color, size) as primary labels, with clinical names secondary.",
      },
    ],
    decisions: {
      before: "Text-heavy list with generic alarm icons and clinical medication names.",
      after: "Visual pill cards with color/shape matching real medications, contextual reminders tied to daily routines, and a dedicated undo-last-action button always visible.",
      rationale: "Research showed visual recognition outperformed name recall 4:1 in our target age group.",
    },
    outcomes: [
      { metric: "73%", label: "Reduction in missed medications in prototype testing" },
      { metric: "5/6", label: "Usability test participants completed core tasks unassisted" },
      { metric: "4.4/5", label: "Average satisfaction score after final prototype" },
    ],
    notWorked: "The caregiver permission model added significant cognitive overhead for caregivers setting up accounts. A future iteration would streamline onboarding with guided setup.",
    reflection:
      "This project fundamentally changed how I think about accessibility. Accessibility is not about compliance — it is about dignity. The most meaningful design decision we made was to name pills the way users actually talk about them, not the way pharmacists do.",
    nextSteps: [
      "Pilot study with 20 elderly participants over 8 weeks",
      "Caregiver portal with simplified setup flow",
      "Integration with pharmacy refill systems for auto-scheduling",
    ],
  },
  2: {
    title: "CampusFlow",
    subtitle: "Intelligent campus wayfinding and first-year orientation",
    context:
      "First-year students at large research universities spend significant cognitive energy just navigating campus during their first weeks. High anxiety, unfamiliar terminology, and the social cost of appearing lost all compound the problem. The university's existing maps were designed for facilities management, not for students.",
    role: ["UX Researcher", "Information Architect", "Interaction Designer", "Testing Coordinator"],
    methods: [
      { name: "Contextual Inquiry", why: "Shadowed 8 first-year students navigating to classes during their first week to capture authentic wayfinding behavior." },
      { name: "Card Sorting", why: "Identified how students mentally categorize campus spaces and what vocabulary they use naturally." },
      { name: "Heuristic Evaluation", why: "Benchmarked the existing app against Nielsen's 10 heuristics to identify systemic usability failures." },
      { name: "Diary Studies", why: "Students recorded navigation challenges over 2 weeks, revealing patterns invisible in snapshot observations." },
    ],
    insights: [
      {
        statement: "Building codes are meaningless to new students.",
        quote: "\"I just found out DCL means David Kinley Hall. I have been lost for three weeks.\"",
        implication: "Display building colloquial names prominently, with official names secondary.",
      },
      {
        statement: "Indoor navigation is the real problem, not outdoor wayfinding.",
        quote: "\"I can find the building fine. Finding room 2034 inside the building takes me 10 minutes.\"",
        implication: "Invest in floor-level navigation with landmark-based directions, not just GPS coordinates.",
      },
      {
        statement: "Social anxiety prevents students from asking for help.",
        quote: "\"I circled the building twice rather than ask someone. I did not want to look like a freshman.\"",
        implication: "Design must eliminate all friction from digital wayfinding to replace the social alternative.",
      },
      {
        statement: "Time-aware context matters more than static maps.",
        quote: "\"I need to know if I can make it in 7 minutes, not just where it is.\"",
        implication: "Integrate class schedule and walking time estimates to surface contextually relevant routes.",
      },
    ],
    decisions: {
      before: "A static map PDF with numbered buildings and no search functionality.",
      after: "A schedule-aware navigation system using colloquial names, indoor floor plans, walking time estimates, and turn-by-turn landmark directions.",
      rationale: "Card sorting revealed students use landmarks (statue, fountain, red building) not compass directions. We redesigned directions around this mental model.",
    },
    outcomes: [
      { metric: "62%", label: "Reduction in navigation time in prototype testing" },
      { metric: "8/8", label: "Usability participants found target rooms successfully" },
      { metric: "91%", label: "Would recommend to a fellow first-year student" },
    ],
    notWorked: "Indoor positioning via WiFi trilateration proved unreliable in older buildings. We fell back to step-count estimation for indoor navigation, which introduced errors.",
    reflection:
      "The biggest lesson was that wayfinding anxiety is not a navigation problem — it is a social problem. Once I understood that, I stopped trying to optimize the map and started designing for confidence. That shift produced better solutions.",
    nextSteps: [
      "AR-overlay prototype for indoor follow-the-line navigation",
      "Integration with course registration to auto-import class locations",
      "Peer mentor connection feature to reduce social anxiety around asking for help",
    ],
  },
  3: {
    title: "ShopSense",
    subtitle: "Reducing cart abandonment through intelligent checkout design",
    context:
      "E-commerce cart abandonment averages 70% across industries. The checkout process is the single highest-leverage point for conversion. Yet most checkouts are inherited from legacy form patterns designed before mobile-first thinking. Our client had a 74% abandonment rate — 4 points above industry average.",
    role: ["Lead Interaction Designer", "UX Researcher", "A/B Test Designer", "Prototype Builder"],
    methods: [
      { name: "Task Analysis", why: "Decomposed the checkout flow into atomic tasks to identify exactly where cognitive load peaked." },
      { name: "Think-Aloud Protocol", why: "12 sessions with target users completing actual purchases revealed the exact moment of hesitation." },
      { name: "A/B Testing", why: "Tested 3 checkout variations simultaneously to get statistically significant data on conversion improvements." },
      { name: "Funnel Analytics Review", why: "Combined qualitative findings with quantitative drop-off data to prioritize which friction points mattered most." },
    ],
    insights: [
      {
        statement: "Forced account creation is the single largest abandonment trigger.",
        quote: "\"I just want to buy something. Why do I have to make an account? I will just go to Amazon.\"",
        implication: "Guest checkout with optional account creation post-purchase increased conversion by 23% in prototype testing.",
      },
      {
        statement: "Shipping cost surprise causes more abandonment than high prices.",
        quote: "\"I was fine with the $45 jacket. I was not fine with finding out about $12 shipping on the last page.\"",
        implication: "Display estimated shipping in cart, not checkout. Eliminate surprise.",
      },
      {
        statement: "Users fear making mistakes more than they fear the process.",
        quote: "\"What if I enter the wrong address? Can I change it after? Will I lose everything?\"",
        implication: "Add inline validation, persistent edit affordances, and clear order review before final confirmation.",
      },
      {
        statement: "Perceived security matters as much as actual security.",
        quote: "\"I do not see a padlock anywhere. I am not putting my card in here.\"",
        implication: "Trust signals (SSL indicators, recognized payment logos) must be surfaced throughout checkout, not hidden in the footer.",
      },
    ],
    decisions: {
      before: "6-page checkout with required account creation, shipping revealed on page 5, and no inline validation.",
      after: "Single-page progressive checkout, guest-first flow, shipping estimate visible from cart, real-time inline validation, and persistent security indicators.",
      rationale: "Think-aloud sessions showed users mentally exited the flow when they could not see their progress. A single-page accordion flow kept them anchored.",
    },
    outcomes: [
      { metric: "31%", label: "Reduction in cart abandonment in A/B test" },
      { metric: "23%", label: "Increase in guest checkout completion" },
      { metric: "2.8x", label: "Improvement in user-reported confidence during checkout" },
    ],
    notWorked: "The single-page accordion created scroll depth issues on mobile. Users in the bottom half of the form frequently lost context of what they had entered above. A sticky progress summary partially addressed this.",
    reflection:
      "Checkout design taught me that friction is not always visible. The biggest barrier was not a broken button or unclear label — it was a user's internal narrative about risk. Design has to address that narrative, not just the interface.",
    nextSteps: [
      "Mobile-native checkout with autofill optimization",
      "Post-purchase account creation with one-tap conversion",
      "Personalized shipping estimate display based on user location at browse time",
    ],
  },
};
