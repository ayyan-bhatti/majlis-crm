import type { ConfigurationContextValue } from "./ConfigurationContext";
// Import the logos as module assets so Vite resolves their URL relative to the
// JS chunk (import.meta.url), not the current route. A plain "./logos/..." path
// breaks on nested routes like /oauth/consent and under a deployment sub-path.
import darkModeLogo from "./logos/logo_majlis_dark.svg";
import lightModeLogo from "./logos/logo_majlis_light.svg";

export const defaultDarkModeLogo = darkModeLogo;
export const defaultLightModeLogo = lightModeLogo;

export const defaultCurrency = "AED";

export const defaultTitle = "Majlis CRM";

export const defaultCompanySectors = [
  { value: "real-estate", label: "Real Estate & Property" },
  { value: "construction", label: "Construction & Contracting" },
  { value: "trading", label: "General Trading" },
  { value: "logistics", label: "Logistics & Free Zone" },
  { value: "hospitality", label: "Hospitality & Tourism" },
  { value: "retail", label: "Retail & E-commerce" },
  { value: "financials", label: "Banking & Finance" },
  { value: "information-technology", label: "Technology" },
  { value: "health-care", label: "Healthcare" },
  { value: "energy", label: "Oil, Gas & Energy" },
  { value: "consulting", label: "Consulting & Professional Services" },
  { value: "education", label: "Education" },
];

export const defaultDealStages = [
  { value: "opportunity", label: "Opportunity" },
  { value: "proposal-sent", label: "Proposal Sent" },
  { value: "in-negociation", label: "In Negotiation" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "delayed", label: "Delayed" },
];

export const defaultDealPipelineStatuses = ["won"];

export const defaultDealCategories = [
  { value: "other", label: "Other" },
  { value: "new-business", label: "New business" },
  { value: "renewal", label: "Contract renewal" },
  { value: "upsell", label: "Upsell" },
  { value: "government-tender", label: "Government tender" },
  { value: "partnership", label: "Partnership" },
];

export const defaultNoteStatuses = [
  { value: "cold", label: "Cold", color: "#7dbde8" },
  { value: "warm", label: "Warm", color: "#e8cb7d" },
  { value: "hot", label: "Hot", color: "#e88b7d" },
  { value: "in-contract", label: "In Contract", color: "#a4e87d" },
];

export const defaultTaskTypes = [
  { value: "none", label: "None" },
  { value: "email", label: "Email" },
  { value: "demo", label: "Demo" },
  { value: "lunch", label: "Lunch" },
  { value: "meeting", label: "Meeting" },
  { value: "follow-up", label: "Follow-up" },
  { value: "thank-you", label: "Thank you" },
  { value: "ship", label: "Ship" },
  { value: "call", label: "Call" },
];

export const defaultConfiguration: ConfigurationContextValue = {
  companySectors: defaultCompanySectors,
  currency: defaultCurrency,
  dealCategories: defaultDealCategories,
  dealPipelineStatuses: defaultDealPipelineStatuses,
  dealStages: defaultDealStages,
  noteStatuses: defaultNoteStatuses,
  taskTypes: defaultTaskTypes,
  title: defaultTitle,
  darkModeLogo: defaultDarkModeLogo,
  lightModeLogo: defaultLightModeLogo,
};
