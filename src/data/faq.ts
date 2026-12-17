import { industry } from "../config/activeIndustry";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "custom-sofas",
    question: "Do you make custom sofas?",
    answer:
      "Yes. Aasan is a factory-direct manufacturer — sofas are built on our own workshop floor to your chosen layout, seat count, and material, rather than picked from pre-made retail stock.",
  },
  {
    id: "modular-furniture",
    question: "Do you offer modular furniture?",
    answer:
      "Yes. Our Flexible Modular Sectionals use moveable components that can be rearranged as your floor plan or needs change.",
  },
  {
    id: "delivery-valley",
    question: "Do you deliver within Kathmandu Valley?",
    answer:
      "Yes. We offer complimentary home delivery within Kathmandu Valley, along with assembly and manual placement in your space.",
  },
  {
    id: "assembly",
    question: "Do you provide assembly?",
    answer:
      "Yes. Assembly and manual placement are included with delivery inside Kathmandu Valley. Managed logistics are available for deliveries across Nepal.",
  },
  {
    id: "quotation",
    question: "Can I request a custom quotation?",
    answer:
      "Yes. Use our Sofa Configurator to build a layout, seat count, and material combination, then send your configuration directly to our team on WhatsApp for a final quotation.",
  },
  {
    id: "contact",
    question: "How can I contact Aasan Sofa & Furniture?",
    answer:
      "You can call or WhatsApp us at +977 981-5249787, email saajhabazaar@gmail.com, or visit our workshop in Nepaltar, Balaju, Tarakeshwar, Kathmandu — about 300 meters from the Ring Road, near Astanarayan Hall.",
  },
];

export interface NavLink {
  label: string;
  to: string;
}

// Nav links now come from the active industry config so they adapt to
// whatever business this template is currently pointed at.
export const navLinks: NavLink[] = industry.nav;

export const spaceOptions = [
  {
    id: "compact",
    label: "Compact Living Room",
    copy: "A modular sectional that adapts without crowding a smaller footprint.",
  },
  {
    id: "family",
    label: "Family Living Room",
    copy: "Generous seating built for everyday life, from movie nights to guests.",
  },
  {
    id: "luxury",
    label: "Luxury Lounge",
    copy: "A Chesterfield silhouette that anchors a room with quiet confidence.",
  },
  {
    id: "apartment",
    label: "Modern Apartment",
    copy: "An L-Shape configuration that makes the most of corner space.",
  },
] as const;

export const processSteps = [
  {
    id: "step-01",
    title: "Tell us about your space",
    copy: "Share your room dimensions, layout, and how the sofa will be used.",
  },
  {
    id: "step-02",
    title: "Choose your configuration",
    copy: "Select a layout — L-Shape, Chesterfield, U-Shape, or Modular — and your seat count.",
  },
  {
    id: "step-03",
    title: "Select materials",
    copy: "Choose between Standard Fabric, Premium Velvet, or Luxury Leather.",
  },
  {
    id: "step-04",
    title: "Confirm your requirements",
    copy: "Review your live configuration summary and estimated pricing.",
  },
  {
    id: "step-05",
    title: "Request your quotation",
    copy: "Send your configuration to our team directly on WhatsApp.",
  },
  {
    id: "step-06",
    title: "Production & delivery",
    copy: "Your sofa is built on our workshop floor, then delivered and placed in your space.",
  },
] as const;
