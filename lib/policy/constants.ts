import type { GeneratorDraftV1, ThirdPartyService } from "./types"

export const TEMPLATE_VERSION = "2026.07.1"
export const STORAGE_KEY = "app-policy-generator:draft:v1"

export const PLATFORMS = ["Android", "iOS / iPadOS", "macOS", "Windows", "Web App", "KaiOS", "Other"]
export const BUSINESS_MODELS = ["Free", "Open Source", "Freemium", "Ad Supported", "Commercial"]
export const DATA_CATEGORIES = [
  "Contact information",
  "Account identifiers",
  "Precise location",
  "Coarse location",
  "User content",
  "Usage data",
  "Diagnostics",
  "Purchases and financial data",
  "Health and fitness",
  "Contacts",
  "Search or browsing history",
  "Other personal data",
]

export const SERVICE_CATALOG: ThirdPartyService[] = [
  { id: "google-play", name: "Google Play Services", category: "Platform", policyUrl: "https://policies.google.com/privacy" },
  { id: "admob", name: "AdMob", category: "Advertising", policyUrl: "https://policies.google.com/privacy" },
  { id: "firebase", name: "Google Analytics for Firebase", category: "Analytics", policyUrl: "https://firebase.google.com/support/privacy" },
  { id: "crashlytics", name: "Firebase Crashlytics", category: "Diagnostics", policyUrl: "https://firebase.google.com/support/privacy" },
  { id: "meta", name: "Meta / Facebook", category: "Social", policyUrl: "https://www.facebook.com/privacy/policy/" },
  { id: "sentry", name: "Sentry", category: "Diagnostics", policyUrl: "https://sentry.io/privacy/" },
  { id: "unity", name: "Unity", category: "Platform", policyUrl: "https://unity.com/legal/privacy-policy" },
  { id: "expo", name: "Expo", category: "Platform", policyUrl: "https://expo.dev/privacy" },
  { id: "revenuecat", name: "RevenueCat", category: "Purchases", policyUrl: "https://www.revenuecat.com/privacy/" },
  { id: "onesignal", name: "OneSignal", category: "Notifications", policyUrl: "https://onesignal.com/privacy_policy" },
  { id: "amplitude", name: "Amplitude", category: "Analytics", policyUrl: "https://amplitude.com/privacy" },
  { id: "adjust", name: "Adjust", category: "Attribution", policyUrl: "https://www.adjust.com/terms/privacy-policy/" },
  { id: "mapbox", name: "Mapbox", category: "Location", policyUrl: "https://www.mapbox.com/legal/privacy" },
  { id: "segment", name: "Segment", category: "Analytics", policyUrl: "https://www.twilio.com/en-us/legal/privacy" },
  { id: "mixpanel", name: "Mixpanel", category: "Analytics", policyUrl: "https://mixpanel.com/legal/privacy-policy/" },
  { id: "clerk", name: "Clerk", category: "Authentication", policyUrl: "https://clerk.com/legal/privacy" },
  { id: "instabug", name: "Instabug", category: "Diagnostics", policyUrl: "https://instabug.com/privacy" },
]

export function createEmptyDraft(): GeneratorDraftV1 {
  return {
    schemaVersion: 1,
    preset: "simple-no-tracking-gdpr",
    documents: ["privacy", "terms"],
    controller: { ownerType: "individual", legalName: "", developerName: "", email: "", country: "", address: "", dpo: "", euRepresentative: "" },
    app: { name: "", platforms: [], businessModel: "Free", effectiveDate: new Date().toISOString().slice(0, 10), minimumAge: 16, digitalConsentAge: 16, website: "", appStoreUrl: "", playStoreUrl: "" },
    processingActivities: [],
    features: { accounts: false, supportContact: false, location: false, ai: false, automatedDecisions: false, cookies: false, advertising: false, analytics: false, behavioralTracking: false, encryptionInTransit: false, deletionMethod: "" },
    services: [],
    terms: { purchases: false, subscriptions: false, userContent: false, openSource: false, licenseName: "", governingLaw: "", jurisdiction: "" },
    overrides: {},
    disclaimerAccepted: false,
  }
}

export function createDemoDraft(): GeneratorDraftV1 {
  const draft = createEmptyDraft()
  return {
    ...draft,
    controller: { ...draft.controller, ownerType: "company", legalName: "Northstar Mobile Ltd", developerName: "Northstar Studio", email: "privacy@northstar.example" },
    app: { ...draft.app, name: "Northstar Notes", platforms: ["Android"], businessModel: "Commercial", effectiveDate: "2026-07-20" },
    terms: { ...draft.terms, governingLaw: "Developer's country of establishment", jurisdiction: "Courts with jurisdiction under applicable law" },
  }
}
