export const registrationServices = [
  {
    id: "gst-registration",
    title: "GST Registration",
    description: "Get help preparing your documents and completing your GST registration application.",
    details: ["Document preparation support", "Application assistance", "Follow-up guidance"],
  },
  {
    id: "msme-registration",
    title: "MSME Registration",
    description: "Get help preparing your business details and applying for Udyam registration.",
    details: ["Business details review", "Udyam application assistance", "Registration follow-up"],
  },
  {
    id: "trademark-registration",
    title: "Trademark Registration",
    description: "Get support preparing the application for your brand name or logo and coordinating the filing.",
    details: ["Brand and application discussion", "Documentation support", "Filing coordination"],
  },
] as const;

export const businessPortfolioService = {
  id: "business-portfolio",
  title: "Business Portfolio Websites",
  description: "Give customers one place to learn about your business, see your work, and get in touch.",
  details: ["Custom design", "Mobile-first layouts", "Service & project showcases", "WhatsApp & enquiry integration"],
  action: "Plan my business website",
};

export const serviceProcess = [
  { title: "Let's talk", description: "Share your business and what you need." },
  { title: "Make a plan", description: "Agree on the scope, documents, and quote." },
  { title: "Move forward", description: "Get personal support through the next steps." },
];
