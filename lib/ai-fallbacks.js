const BASE_INSIGHT = {
  salaryRanges: [
    { role: "Senior Specialist", min: 70000, max: 120000, median: 95000, location: "Remote / Major Tech Hubs" },
    { role: "Mid-level Specialist", min: 55000, max: 95000, median: 78000, location: "All Major Cities" },
    { role: "Strategy Lead", min: 90000, max: 150000, median: 115000, location: "Hybrid" },
    { role: "Product-focused Specialist", min: 65000, max: 110000, median: 87000, location: "Remote-friendly" },
    { role: "Data & Insights Analyst", min: 60000, max: 105000, median: 83000, location: "Remote / Hybrid" },
  ],
  growthRate: 7.5,
  demandLevel: "High",
  topSkills: ["Strategic Thinking", "AI Literacy", "Data Analysis", "Communication", "Stakeholder Management"],
  marketOutlook: "Positive",
  keyTrends: [
    "AI augmentation in day-to-day workflows",
    "Remote-first collaboration standards",
    "Automation of repetitive hiring tasks",
    "Growing focus on measurable outcomes",
    "Cross-functional teaming and product thinking",
  ],
  recommendedSkills: [
    "Prompt Engineering",
    "Advanced Analytics",
    "Systems Thinking",
    "Change Management",
    "Cloud Collaboration Platforms",
  ],
};

const QUIZ_FALLBACK = [
  {
    question: "Which habit most improves collaboration in cross-functional teams?",
    options: [
      "Waiting for tasks to be assigned",
      "Sharing updates asynchronously and documenting decisions",
      "Avoiding written communication",
      "Working strictly within your discipline",
    ],
    correctAnswer: "Sharing updates asynchronously and documenting decisions",
    explanation: "Documented async updates keep teams aligned across time zones and disciplines.",
  },
  {
    question: "What is the main benefit of leveraging AI copilots in daily work?",
    options: [
      "Replacing all human judgement",
      "Eliminating the need for documentation",
      "Accelerating research, drafts, and analysis while humans stay accountable",
      "Guaranteeing zero errors",
    ],
    correctAnswer: "Accelerating research, drafts, and analysis while humans stay accountable",
    explanation: "AI tools help with speed and ideation, but teams still own decisions and validation.",
  },
  {
    question: "Which metric best demonstrates impact in a resume bullet?",
    options: [
      "Participated in team meetings",
      "Responsible for user research",
      "Improved onboarding NPS from 45 to 68 within two quarters",
      "Supported the marketing department",
    ],
    correctAnswer: "Improved onboarding NPS from 45 to 68 within two quarters",
    explanation: "Clear before/after metrics highlight measurable results and ownership.",
  },
];

const formatIndustryLabel = (industry) =>
  industry?.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "your industry";

export function buildIndustryInsightFallback(industry) {
  const label = formatIndustryLabel(industry);

  return {
    ...BASE_INSIGHT,
    salaryRanges: BASE_INSIGHT.salaryRanges.map((range, index) => ({
      ...range,
      role: index === 0 ? `Senior ${label} Specialist` : range.role,
    })),
  };
}

export function getQuizFallback() {
  return QUIZ_FALLBACK;
}

