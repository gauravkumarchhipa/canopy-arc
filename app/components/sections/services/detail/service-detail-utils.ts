import type { CaseStudy, Service } from "../../../../content/pages/services/services";
import { getGridCardById } from "../../../../content/pages/services/grid";
import { bucketTechnologies } from "../../../../content/pages/services/detail-shared";

export function buildPageData(service: Service) {
  const deliverables = [...new Set(service.caseStudies.flatMap((study) => study.deliverables).filter(Boolean))];
  const technologies = [...new Set(service.caseStudies.flatMap((study) => study.technologies))];
  const clients = [...new Set(service.caseStudies.flatMap((study) => study.client ? [study.client] : []))];

  return {
    card: getGridCardById(service.id),
    whatWeBuild: deliverables.length ? deliverables : service.subDomains,
    clients,
    techGroups: bucketTechnologies(technologies),
    outcomeStudy: service.caseStudies[0],
  };
}

const projectModels = [
  [/\b(?:security gateway|surveillance)\b/i, "backend-api", "server"],
  [/\b(?:penetration testing|vulnerability management)\b/i, "qa-automation", "checklist"],
  [/security|protection|hardening|vulnerability|penetration/i, "cybersecurity", "shield"],
  [/\b(?:3d facility|digital twin)\b/i, "enterprise-solutions", "building"],
  [/\b(?:vr|ar|gamification|3d (?:vehicle|facility))\b/i, "ar-vr", "cube"],
  [/\bmobile alerts\b/i, "mobile-alerts", "smartphone"],
  [/\bfield inspector\b/i, "mobile-capture", "smartphone"],
  [/\b(?:mobile|android|ios|device testing)\b/i, "app-development", "smartphone"],
  [/\b(?:ai|predictor|smart matching|analyzer|machine learning)\b/i, "ai-ml", "brain"],
  [/\b(?:video|webinar|youtube|live stream)\b/i, "video-content", "video"],
  [/\b(?:cloud|aws migration|multi-region|kubernetes|infrastructure)\b/i, "cloud-devops", "cloud"],
  [/\b(?:test(?:ing)?|test suite)\b/i, "qa-automation", "checklist"],
  [/\b(?:api|graphql|warehouse|search|integration hub)\b/i, "backend-api", "server"],
  [/\b(?:lead management|crm|pipeline|tracker)\b/i, "pipeline", "layout"],
  [/\b(?:forms?|vendor portal|documents?|compliance|billing)\b/i, "documents", "checklist"],
  [/\b(?:interface|design system|ux redesign)\b/i, "ui-ux-design", "layout"],
  [/\b(?:marketplace|storefront|pricing)\b/i, "ecommerce-saas", "cart"],
  [/\b(?:enterprise portal|smart building)\b/i, "enterprise-solutions", "building"],
  [/\b(?:dashboard|monitor(?:ing)?|analytics|intelligence)\b/i, "data-engineering", "database"],
  [/\b(?:seo|campaign|optimization)\b/i, "digital-marketing", "megaphone"],
  [/\b(?:portfolio|website)\b/i, "portfolio", "code"],
] as const;

const workModels = new Map([
  ["zy-1", "zyapaar"],
  ["gp-1", "guestpostlinks"],
  ["wd-3", "guestpostlinks"],
  ["t247-1", "tender247"],
  ["wd-2", "tender247"],
  ["orme-1", "orme-industries"],
]);

export function getProjectModel(study: CaseStudy, serviceId: string, serviceIcon: string) {
  const workModel = workModels.get(study.id);
  if (workModel) return [`work:${workModel}`, serviceIcon] as const;

  const model = projectModels.find(([pattern]) => pattern.test(study.title));
  return model ? [model[1], model[2]] as const : [serviceId, serviceIcon] as const;
}
