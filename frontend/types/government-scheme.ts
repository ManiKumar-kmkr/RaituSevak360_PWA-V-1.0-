export type GovernmentLevel = 'central' | 'state';
export type SchemeStatus = 'active' | 'closed' | 'unverified';
export type SchemeFilterType =
  | 'all'
  | 'active'
  | 'closed'
  | 'unverified'
  | 'central'
  | 'state';

export interface SchemeEligibilityCriteria {
  targetBeneficiaries: string[];
  landholdingRequirement: string;
  locationState: string;
  incomeOrExclusions: string[];
  otherConditions: string[];
}

export interface SchemeDocument {
  name: string;
  mandatory: boolean;
  description?: string;
}

export interface SchemeImportantDates {
  applicationDeadline: string;
  schemePeriod: string;
  isOngoing: boolean;
  details?: string;
}

export interface SchemeSource {
  name: string;
  url: string;
  verifiedAt: string;
}

export interface SchemeHowToApply {
  summary: string;
  steps: string[];
  portalName: string;
  officialPortalUrl: string;
  note?: string;
}

export interface SchemeHelpline {
  number: string;
  label: string;
  hours?: string;
}

export interface SchemeBenefit {
  headline: string;
  description: string;
  amountOrSubsidy: string;
  paymentFrequency: string;
}

export interface LocalizedSchemeContent {
  name: string;
  shortName?: string;
  ministry: string;
  department?: string;
  shortDescription: string;
  statusNote?: string;
  detailedObjectives: string[];
  benefitHeadline: string;
  benefitDescription: string;
  amountOrSubsidy: string;
  paymentFrequency: string;
  targetBeneficiaries: string[];
  landholdingRequirement: string;
  locationState: string;
  incomeOrExclusions: string[];
  otherConditions: string[];
  documents: SchemeDocument[];
  applicationDeadline: string;
  schemePeriod: string;
  howToApplySummary: string;
  howToApplySteps: string[];
  howToApplyNote?: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  shortName?: string;
  shortDescription: string;
  detailedObjectives: string[];
  statusNote?: string;
  governmentLevel: GovernmentLevel;
  ministry: string;
  department?: string;
  stateName?: string;
  status: SchemeStatus;
  categories: string[];
  crops: string[];
  benefit: SchemeBenefit;
  eligibility: SchemeEligibilityCriteria;
  documents: SchemeDocument[];
  importantDates: SchemeImportantDates;
  howToApply: SchemeHowToApply;
  officialWebsite: string;
  officialApplicationUrl: string;
  helpline: SchemeHelpline;
  source: SchemeSource;
  lastVerified: string;
  tags: string[];
  localizedTe?: LocalizedSchemeContent;
}

export interface SchemeEligibilityEvaluation {
  schemeId: string;
  schemeName: string;
  isPotentiallyEligible: boolean;
  matchedCriteria: string[];
  pendingReviewCriteria: string[];
  summary: string;
  disclaimer: string;
}
