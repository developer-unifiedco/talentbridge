import { candidateApplicationPath } from "./candidate-application";

export const services = [
  {
    id: "permanent-recruitment",
    title: "Permanent recruitment",
    description: "Fill an ongoing role on your team. We help define the experience you need, identify candidates and coordinate interviews.",
    examples: "Specialist, operational and management hires",
  },
  {
    id: "contract-staffing",
    title: "Contract staffing",
    description: "Bring in staff for a defined period. Tell us the assignment length, worksite, shifts and start date so we can understand the cover you need.",
    examples: "Project teams, seasonal demand and temporary cover",
  },
  {
    id: "executive-search",
    title: "Executive search",
    description: "Find senior leaders with the sector knowledge and judgement your organisation needs. Start by outlining the remit and the results you expect from the hire.",
    examples: "Senior management and department leadership",
  },
  {
    id: "hr-consulting",
    title: "HR consulting",
    description: "Plan your next hires around the work your team needs to do. Clarify responsibilities, identify gaps and decide which roles to fill first.",
    examples: "Role design, skills gaps and workforce planning",
  },
];

export const audiences = [
  {
    name: "Job seekers",
    icon: "user-round",
    featured: { label: "Submit your CV", href: candidateApplicationPath },
    shortcuts: [
      { label: "Browse jobs", href: "#jobs" },
      { label: "Submit your CV", href: candidateApplicationPath },
      { label: "Job seeker support", href: "#job-seekers" },
    ],
    groups: [
      {
        title: "Find work",
        links: [
          { label: "Current vacancies", href: "#jobs" },
          { label: "Browse roles by industry", href: "#industries" },
          { label: "Job seeker support", href: "#job-seekers" },
          { label: "How to apply", href: "#apply" },
          { label: "Enquire about opportunities", href: "#contact" },
        ],
      },
      {
        title: "Prepare your application",
        links: [
          { label: "CV guidance by sector", href: "#categories" },
          { label: "Interview preparation", href: "#interview" },
          { label: "Workplace questions", href: "#workplaces" },
          { label: "Job seeker FAQs", href: "#candidate-faqs" },
        ],
      },
    ],
  },
  {
    name: "Employers",
    icon: "briefcase-business",
    featured: { label: "Request staff", href: "#contact" },
    shortcuts: [
      { label: "Request staff", href: "#contact" },
      { label: "Staffing services", href: "#services" },
      { label: "Employer support", href: "#employers" },
    ],
    groups: [
      {
        title: "Recruitment services",
        links: services.map(({ title, id }) => ({ label: title, href: `#${id}` })),
      },
      {
        title: "Plan your hire",
        links: [
          { label: "Industries we serve", href: "#industries" },
          { label: "Employer support", href: "#employers" },
          { label: "How hiring works", href: "#hire" },
          { label: "Example staffing brief", href: "#staffing-brief" },
          { label: "Employer FAQs", href: "#employer-faqs" },
        ],
      },
    ],
  },
] as const;

export const candidateSteps = [
  {
    title: "Find the right role",
    description: "Check the vacancies or use the industry directory to see where your experience fits. Read the role description for the location, schedule and essential qualifications.",
  },
  {
    title: "Prepare your CV",
    description: "Include your contact details, recent roles, relevant qualifications and one or two examples of your work. Mention your current location and earliest start date.",
  },
  {
    title: "Share your details",
    description: "Upload your CV and enter the vacancy title or the kind of work you’re looking for. Keep your contact details current so a recruiter can reach you if a suitable role comes up.",
  },
];

export const hiringSteps = [
  {
    title: "Share your requirements",
    description: "Send the job title, headcount, work location and preferred start date. For contract roles, include the assignment length and hours or shifts.",
  },
  {
    title: "Agree on the role profile",
    description: "Discuss the work, the experience you need and which qualifications are essential. Share the salary or rate range if it’s available.",
  },
  {
    title: "Review candidates and interview",
    description: "Agree on how you’ll review profiles and who will join the interviews. Share feedback so the search can reflect what you learn along the way.",
  },
];
