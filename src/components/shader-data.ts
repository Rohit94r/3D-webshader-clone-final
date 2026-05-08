import type { ContactGroup, NavItem, WorkItem } from "@/types/shader";
import { shaderLinks } from "@/components/shader-links";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Selected Work", href: "#selected-work" },
  { label: "About Us", href: "#about-us" },
  { label: "Contact", href: "#contact" },
];

export const workItems: WorkItem[] = [
  {
    name: "eHealth Arena",
    description: "3D Showroom, developed in collaboration with Markus Reklambyrå",
    slug: "ehealth-arena",
  },
  { name: "Select Concept", description: "Interactive brand and commerce experience", slug: "select-concept" },
  { name: "Gamily", description: "Playful product storytelling platform", slug: "gamily" },
  { name: "Alamance Foods", description: "3D product campaign for a snack classic", slug: "alamance-foods" },
  { name: "Norrköpings Symfoniorkester", description: "Digital experience for a Swedish orchestra", slug: "son" },
  { name: "Glasbolaget", description: "High-fidelity visual web experience", slug: "glasbolaget" },
  { name: "SPP Dream Generator", description: "AI-driven creative campaign tool", slug: "spp-dream-generator" },
  { name: "ICA-nissen", description: "Seasonal interactive web activation", slug: "ica-nissen" },
  { name: "Norrköpings Hamn", description: "Digital storytelling for regional infrastructure", slug: "norrkopings-hamn" },
  { name: "HEIP", description: "Brand-forward interactive platform", slug: "heip" },
  { name: "Design is Funny", description: "Experimental creative technology showcase", slug: "design-is-funny" },
];

export const aboutParagraphs = [
  "Shader is a creative development studio specialized in building interactive 3D and AI solutions for the web. Serious about business, based in Sweden, and working with brands, agencies and designers worldwide.",
  "Plugged into the future. While we're a small team of creative engineers, we have a hand-picked network of collaborators: designers, 3D artists, copywriters, animators, and creative technologists, ready to plug in with an array of capabilities.",
  "This modular approach means we can scale and adapt to each challenge. Whether it's a WebGL experiment, an interactive product visualization, a mobile app, or an AI-driven experience, we help bold brands stand out across every screen.",
  "We build storytelling platforms that demand attention and reward curiosity. We push digital mediums to places you haven't seen before, and have fun doing it. Beyond code, we offer 3D design and animation, UI and motion design, concepts and digital strategy, full-stack development, and creative consulting.",
  "We're not your regular IT department. We don't troubleshoot printers.",
];

export const contactGroups: ContactGroup[] = [
  { title: "General Enquiries", lines: ["hello@shader.se", "Book a call"], href: shaderLinks.generalEmail },
  { title: "Visit us", lines: ["Laxholmstorget 3", "602 21 Norrkoping", "Sweden"] },
  { title: "Social", lines: ["LinkedIn", "Instagram", "X (Twitter)"] },
  { title: "New business", lines: ["ceo@shader.se"], href: shaderLinks.newBusinessEmail },
];
