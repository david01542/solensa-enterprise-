import { serviceCategories } from "@/lib/international";

export const divisions = [
  ...serviceCategories.map((category, index) => ({
    slug: category.slug,
    number: String(index + 1).padStart(2, "0"),
    title: category.title,
    short: category.short,
    description: category.description,
    image: category.image,
    services: category.services.map((item) => item.title),
  })),
];

export const leaders = [
  { name: "Ali Hamza", role: "Founder", type: "Founding Leadership", bio: "A founding leader responsible for shaping the direction, ambition and long-term institutional character of Solensa Enterprise.", initials: "AH" },
  { name: "Ali Hussain", role: "Founder", type: "Founding Leadership", bio: "A founding leader focused on advancing strategy, organizational development and the integration of technology across the group.", initials: "AH" },
  { name: "Sajeel Amjad", role: "Founder", type: "Founding Leadership", bio: "A founding leader guiding the development of enterprise capabilities, technology programs and future opportunities.", initials: "SA" },
];

export const articles = [
  {
    slug: "applied-ai-in-business",
    category: "Artificial Intelligence",
    title: "Bringing AI into Business Workflows",
    excerpt: "How applied AI can support thoughtful automation and decision-making in organizations.",
    date: "November 18, 2026",
    read: "6 min read",
    content: [
      {
        heading: "Start with the work, not the technology",
        paragraphs: [
          "Successful AI adoption begins by understanding a real business process: where time is lost, where information is difficult to find, and where teams need better support. Clear goals make it easier to decide whether AI is appropriate and how its impact should be measured.",
          "The strongest opportunities are often focused tasks such as classifying incoming requests, summarizing documents, or helping teams retrieve relevant information. A well-defined use case is easier to test and safer to introduce than a broad, organization-wide automation effort.",
        ],
      },
      {
        heading: "Keep people and accountability in the loop",
        paragraphs: [
          "AI outputs should be reviewed in proportion to their consequences. Teams need clear ways to verify results, correct mistakes, and escalate uncertain cases. This keeps human expertise involved where judgment, context, or accountability matters.",
          "A practical rollout also considers data quality, privacy, access controls, and ongoing monitoring. Starting with a contained pilot allows an organization to learn from real usage before expanding the system to more teams or decisions.",
        ],
      },
    ],
  },
  {
    slug: "software-for-real-operations",
    category: "Software",
    title: "Designing Software Around Real Operations",
    excerpt: "Why useful enterprise software begins with the needs and constraints of the people using it.",
    date: "October 30, 2026",
    read: "8 min read",
    content: [
      {
        heading: "Understand the day-to-day context",
        paragraphs: [
          "Software works best when it reflects how people actually coordinate work. Before selecting features or defining screens, teams should understand the existing tools, handoffs, exceptions, and decisions that shape a typical day.",
          "Observing real workflows helps distinguish essential requirements from assumptions. It can reveal where information is duplicated, where approvals stall, and where a small improvement would remove friction for many people.",
        ],
      },
      {
        heading: "Build for change and continuity",
        paragraphs: [
          "Operational software must be dependable, but it also needs room to evolve as processes change. Clear interfaces, well-defined integrations, and maintainable architecture make future improvements less disruptive.",
          "The work does not end at launch. Feedback, usage patterns, and operational outcomes help guide what to refine next. Treating software as an ongoing capability keeps it aligned with the organization instead of leaving teams to work around an outdated system.",
        ],
      },
    ],
  },
  {
    slug: "research-to-practical-technology",
    category: "Research",
    title: "From Research Questions to Practical Technology",
    excerpt: "How structured investigation can help move an emerging idea toward a useful application.",
    date: "October 08, 2026",
    read: "5 min read",
    content: [
      {
        heading: "Turn uncertainty into testable questions",
        paragraphs: [
          "Applied research begins with a precise question about a technical possibility or a real-world need. Defining the assumptions early gives a team a basis for choosing experiments and recognizing what evidence would change its direction.",
          "Small, focused tests can expose constraints before they become expensive design decisions. They help teams compare approaches, understand limitations, and decide whether an idea warrants further development.",
        ],
      },
      {
        heading: "Connect evidence to engineering",
        paragraphs: [
          "A promising result is a starting point, not a finished product. Moving toward practical technology requires considering reliability, integration, usability, and the environment in which a solution will operate.",
          "Documenting methods and results makes the transition more deliberate. It helps engineering teams build on what has been learned, communicate remaining uncertainty, and make informed decisions about prototypes and next steps.",
        ],
      },
    ],
  },
];
