import type { SchemaTypeDefinition } from "sanity";
import { siteSettingsType } from "./siteSettings";
import { homePageType } from "./homePage";
import {
  aboutPageType,
  coachingPageType,
  contactPageType,
  reviewsPageType,
} from "./pages";
import { articleType, topicType } from "./article";
import {
  credentialType,
  faqItemType,
  legalPageType,
  programType,
  reviewType,
  universityCourseworkType,
} from "./collections";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Group A: Global
  siteSettingsType,
  // Group B: Editable Pages
  homePageType,
  coachingPageType,
  aboutPageType,
  reviewsPageType,
  contactPageType,
  // Group C: Dynamic Content
  articleType,
  topicType,
  reviewType,
  programType,
  faqItemType,
  credentialType,
  universityCourseworkType,
  // Group D: Legal
  legalPageType,
];
