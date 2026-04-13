export type ModulePhase = "pre" | "reg" | "post" | "beyond";

export interface CourseModule {
  id: string;
  phase: ModulePhase;
  phaseLabel: string;
  title: string;
  singleTime: string;
  multiTime: string;
  description: string;
  topics: string[];
  deliverables: { type: "form" | "assignment" | "checklist"; text: string }[];
}

export const courseModules: CourseModule[] = [
  {
    id: "0",
    phase: "pre",
    phaseLabel: "Pre-registration",
    title: "Know thyself — the entrepreneur audit",
    singleTime: "20 min",
    multiTime: "Session 1 · 1.5 hrs",
    description: "Before any idea or registration — who are you as an entrepreneur? Self-assessment against proven traits. Gap identification and how to close them.",
    topics: ["Traits assessment", "Mindset", "Risk tolerance", "Self-awareness"],
    deliverables: [
      { type: "form", text: "Form: Entrepreneur self-audit scorecard (20 traits, rated 1–5)" }
    ]
  },
  {
    id: "1",
    phase: "pre",
    phaseLabel: "Pre-registration",
    title: "The idea — find it, test it, own it",
    singleTime: "40 min",
    multiTime: "Session 2 · 2 hrs",
    description: "Traits of a good business idea. Where ideas come from. Problem-solution fit. Unfair advantage. Idea theft and why it rarely matters. Validating the idea before spending a thebe.",
    topics: ["Problem-solution fit", "Unfair advantage", "Idea validation", "IP basics"],
    deliverables: [
      { type: "form", text: "Form: Idea canvas (problem, solution, who, why me, risk)" },
      { type: "assignment", text: "Assignment: Identify 3 problems in your community. Pick 1. Fill the canvas." }
    ]
  },
  {
    id: "2",
    phase: "pre",
    phaseLabel: "Pre-registration",
    title: "The market — who will pay and how do you know",
    singleTime: "40 min",
    multiTime: "Session 3 · 2 hrs",
    description: "Defining your customer. Reaching investors and attracting talent. MVP, pre-orders, signups and prototypes. Test the market with zero capital before committing to registration.",
    topics: ["Customer profiling", "MVP", "Pre-orders", "Market sizing", "Validation methods"],
    deliverables: [
      { type: "form", text: "Form: Customer profile worksheet + MVP planner" },
      { type: "assignment", text: "Assignment: Design a 1-week market test for your idea. What will you measure?" }
    ]
  },
  {
    id: "3",
    phase: "pre",
    phaseLabel: "Pre-registration",
    title: "The name — one decision that follows you forever",
    singleTime: "20 min",
    multiTime: "Session 4 · 1 hr",
    description: "What makes a name work. The four-point check: CIPA registrar, Google, domain (GoDaddy/Cheapnames), social media handles. Name consistency across all platforms.",
    topics: ["CIPA name search", "Domain research", "Social handles", "Brand consistency"],
    deliverables: [
      { type: "checklist", text: "Checklist: 4-point name verification checklist" },
      { type: "assignment", text: "Assignment: Research your top 3 name choices. Verify all four points for each." }
    ]
  },
  {
    id: "4",
    phase: "reg",
    phaseLabel: "Registration",
    title: "Legal structure — choose the right vehicle",
    singleTime: "30 min",
    multiTime: "Session 5 · 1.5 hrs",
    description: "Business name vs company. For-profit vs non-profit. Share allocation and partner structures. Crowdfunding considerations. Matching your entity type to your purpose.",
    topics: ["Pty Ltd", "Business name", "Guarantee companies", "Trusts", "Societies"],
    deliverables: [
      { type: "checklist", text: "Checklist: Legal structure decision tree" }
    ]
  },
  {
    id: "5",
    phase: "reg",
    phaseLabel: "Registration",
    title: "How to register — CIPA, societies and trusts",
    singleTime: "40 min",
    multiTime: "Session 6 · 2 hrs",
    description: "Step-by-step CIPA registration for business names and companies. Registrar of Societies for clubs, churches and community groups. Master of the High Court for trust-based foundations.",
    topics: ["CIPA process", "Documents needed", "Registrar of Societies", "Master of High Court", "Fees"],
    deliverables: [
      { type: "checklist", text: "Checklist: CIPA registration documents checklist" },
      { type: "assignment", text: "Assignment: Start a CIPA account. Reserve your company name." }
    ]
  },
  {
    id: "6",
    phase: "post",
    phaseLabel: "Post-registration",
    title: "Money — banking, bookkeeping and tax",
    singleTime: "30 min",
    multiTime: "Session 7 · 1.5 hrs",
    description: "Opening a business bank account. Setting up basic bookkeeping. Understanding BURS, VAT thresholds, PAYE and tax obligations. What to track from day one.",
    topics: ["Bank account", "Bookkeeping basics", "BURS registration", "VAT", "PAYE"],
    deliverables: [
      { type: "checklist", text: "Checklist: Post-registration financial setup checklist" },
      { type: "form", text: "Form: First month transaction tracker template" }
    ]
  },
  {
    id: "7",
    phase: "post",
    phaseLabel: "Post-registration",
    title: "Compliance — licences, PPRA and annual obligations",
    singleTime: "30 min",
    multiTime: "Session 8 · 1.5 hrs",
    description: "Industry and council licences. PPRA registration and the tendering process. Annual returns, change of ownership, company restoration and licence renewals.",
    topics: ["PPRA", "Tendering", "Annual returns", "Council licences", "Renewal"],
    deliverables: [
      { type: "checklist", text: "Checklist: Annual compliance calendar" },
      { type: "assignment", text: "Assignment: Look up whether your business type needs a PPRA registration." }
    ]
  },
  {
    id: "8",
    phase: "beyond",
    phaseLabel: "Beyond",
    title: "Laws, growth and the bigger picture",
    singleTime: "20 min",
    multiTime: "Session 9 · 1 hr",
    description: "Labour Act, tax law, import and export. International funding opportunities and external markets. NGO structures and how they can own profit-making entities. Stock exchange listing, acquisitions and mergers — knowing what is possible.",
    topics: ["Labour Act", "Export/import", "International funding", "NGO + Pty Ltd", "Listing", "M&A"],
    deliverables: [
      { type: "assignment", text: "Assignment: Write a 5-year vision for your business. Where could it be listed or acquired?" }
    ]
  }
];
