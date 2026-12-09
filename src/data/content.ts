export const profile = {
  name: "Paul Malatsi",
  title: "Financial Advisor",
  tagline: "Wealth, retirement and investment planning",
  email: "pmalatsi@gmail.com",
  intro:
    "Paul Malatsi is a financial advisor who helps individuals, families and business owners make clear, confident decisions about their money.",
  bio: [
    "Paul works with clients at every stage, from a first investment to the handover of a family's wealth. He starts with what the money is for, then builds a plan around it that is simple to follow and easy to revisit as life changes.",
    "His advice is independent and long-term. Clients know what they own, why they own it, and what it costs.",
  ],
  principles: [
    { title: "Plan first", text: "Every recommendation starts from a written plan built around your goals, not a product." },
    { title: "Plain language", text: "No jargon. You should be able to explain your own finances to someone else." },
    { title: "Long view", text: "Steady, well-diversified decisions held over years, reviewed together on a regular schedule." },
  ],
};

export interface Service {
  id: string;
  title: string;
  summary: string;
  includes: string[];
}

export const services: Service[] = [
  {
    id: "wealth-planning",
    title: "Wealth Planning",
    summary: "A complete picture of where you stand today and a written plan for where you want to be.",
    includes: ["Goals and cash-flow review", "Net worth statement", "Annual plan review"],
  },
  {
    id: "retirement",
    title: "Retirement Planning",
    summary: "How much you need, how to get there, and how to draw an income that lasts once you stop working.",
    includes: ["Retirement savings targets", "Pension and annuity choices", "Income drawdown strategy"],
  },
  {
    id: "investments",
    title: "Investment Management",
    summary: "Diversified portfolios matched to your time horizon and comfort with risk, kept on track through market cycles.",
    includes: ["Portfolio design", "Regular rebalancing", "Clear performance reporting"],
  },
  {
    id: "estate",
    title: "Estate & Legacy",
    summary: "Making sure what you have built passes to the right people, in the right way, with as little friction as possible.",
    includes: ["Will and beneficiary review", "Trust and estate structuring", "Family wealth conversations"],
  },
  {
    id: "risk",
    title: "Risk & Protection",
    summary: "The right cover for your income, your family and your assets, without paying for what you do not need.",
    includes: ["Life and disability cover", "Income protection", "Policy review and consolidation"],
  },
  {
    id: "business-owners",
    title: "Business Owners",
    summary: "Advice that connects the business to your personal finances, from succession to taking money out wisely.",
    includes: ["Succession planning", "Key-person cover", "Employee benefits guidance"],
  },
];

export interface Role {
  id: string;
  period: string;
  title: string;
  organisation: string;
  summary: string;
  highlights: string[];
}

export const experience: Role[] = [
  {
    id: "private-practice",
    period: "2018 — Present",
    title: "Independent Financial Advisor",
    organisation: "Private practice",
    summary: "Advises a select group of families, professionals and business owners on their full financial picture.",
    highlights: ["Long-standing client relationships", "Plans covering investment, retirement and estate needs"],
  },
  {
    id: "wealth-manager",
    period: "2011 — 2018",
    title: "Senior Wealth Manager",
    organisation: "Wealth management firm",
    summary: "Managed portfolios and planning for high-net-worth clients and led a small team of advisors.",
    highlights: ["Led and mentored junior advisors", "Built the firm's retirement income offering"],
  },
  {
    id: "financial-planner",
    period: "2005 — 2011",
    title: "Financial Planner",
    organisation: "Retail bank",
    summary: "Began his career advising individuals and young families on savings, cover and first investments.",
    highlights: ["Top-performing planner in his region", "Completed professional planning qualifications"],
  },
];

export interface Credential {
  id: string;
  group: "Qualifications" | "Professional memberships" | "Licences";
  title: string;
  issuer: string;
  detail: string;
}

export const credentials: Credential[] = [
  {
    id: "cfp",
    group: "Qualifications",
    title: "Certified Financial Planner (CFP®)",
    issuer: "Financial Planning Institute",
    detail: "The international standard for professional financial planning.",
  },
  {
    id: "pgdip",
    group: "Qualifications",
    title: "Postgraduate Diploma in Financial Planning",
    issuer: "University",
    detail: "Advanced study in investment, retirement, tax and estate planning.",
  },
  {
    id: "bcom",
    group: "Qualifications",
    title: "Bachelor of Commerce, Finance",
    issuer: "University",
    detail: "Undergraduate degree in finance and economics.",
  },
  {
    id: "membership",
    group: "Professional memberships",
    title: "Member, Financial Planning Institute",
    issuer: "Professional body",
    detail: "Bound by a code of ethics and continuing professional development.",
  },
  {
    id: "licence",
    group: "Licences",
    title: "Licensed Financial Services Representative",
    issuer: "Financial regulator",
    detail: "Authorised to give advice on investments, retirement and insurance products.",
  },
];

export const navLinks = [
  { label: "Services", path: "/services" },
  { label: "Experience", path: "/experience" },
  { label: "Credentials", path: "/credentials" },
  { label: "About", path: "/about" },
];
