export type DocumentType = "privacy" | "terms"
export type ExportFormat = "html" | "xml" | "json" | "markdown" | "text" | "pdf"
export type OwnerType = "individual" | "company"
export type LawfulBasis = "consent" | "contract" | "legal-obligation" | "legitimate-interests"

export interface ProcessingActivity {
  id: string
  categories: string[]
  source: string
  purpose: string
  lawfulBasis: LawfulBasis
  retention: string
  recipients: string
  shared: boolean
  internationalTransfer: boolean
}

export interface ThirdPartyService {
  id: string
  name: string
  category: string
  policyUrl: string
}

export interface SectionOverride {
  content: string
  baseHash: string
}

export interface GeneratorDraftV1 {
  schemaVersion: 1
  preset: "simple-no-tracking-gdpr"
  documents: DocumentType[]
  controller: {
    ownerType: OwnerType
    legalName: string
    developerName: string
    email: string
    country: string
    address: string
    dpo: string
    euRepresentative: string
  }
  app: {
    name: string
    platforms: string[]
    businessModel: string
    effectiveDate: string
    minimumAge: number
    digitalConsentAge: number
    website: string
    appStoreUrl: string
    playStoreUrl: string
  }
  processingActivities: ProcessingActivity[]
  features: {
    accounts: boolean
    supportContact: boolean
    location: boolean
    ai: boolean
    automatedDecisions: boolean
    cookies: boolean
    advertising: boolean
    analytics: boolean
    behavioralTracking: boolean
    encryptionInTransit: boolean
    deletionMethod: string
  }
  services: ThirdPartyService[]
  terms: {
    purchases: boolean
    subscriptions: boolean
    userContent: boolean
    openSource: boolean
    licenseName: string
    governingLaw: string
    jurisdiction: string
  }
  overrides: Record<string, SectionOverride>
  disclaimerAccepted: boolean
}

export interface DocumentSection {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  dependencyHash: string
}

export interface PolicyDocument {
  type: DocumentType
  title: string
  effectiveDate: string
  sections: DocumentSection[]
}

export interface StoreChecklist {
  apple: string[]
  google: string[]
  warnings: string[]
}

export interface PolicyBundleV1 {
  schemaVersion: 1
  templateVersion: string
  generatedAt: string
  profile: GeneratorDraftV1
  documents: PolicyDocument[]
  storeChecklist: StoreChecklist
}

export interface ValidationIssue {
  field: string
  message: string
  step: number
  severity: "error" | "warning"
}
