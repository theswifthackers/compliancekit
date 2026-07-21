import { resolvedSectionText } from "./generator"
import type { ExportFormat, PolicyBundleV1, PolicyDocument } from "./types"

export const MIME_TYPES: Record<Exclude<ExportFormat, "pdf">, string> = {
  html: "text/html;charset=utf-8",
  xml: "application/xml;charset=utf-8",
  json: "application/json;charset=utf-8",
  markdown: "text/markdown;charset=utf-8",
  text: "text/plain;charset=utf-8",
}

export function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;")
}

export function escapeXml(value: string) {
  return escapeHtml(value)
}

function selectedDocuments(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  return documentType ? bundle.documents.filter((document) => document.type === documentType) : bundle.documents
}

function sectionParts(text: string) {
  return text.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean)
}

function documentHtml(bundle: PolicyBundleV1, document: PolicyDocument) {
  const sections = document.sections.map((section) => {
    const parts = sectionParts(resolvedSectionText(bundle.profile, section))
    const prose = parts.filter((part) => !part.startsWith("• ")).map((part) => `<p>${escapeHtml(part)}</p>`).join("")
    const bullets = parts.filter((part) => part.startsWith("• ")).map((part) => `<li>${escapeHtml(part.slice(2))}</li>`).join("")
    return `<section id="${escapeHtml(section.id)}"><h2>${escapeHtml(section.title)}</h2>${prose}${bullets ? `<ul>${bullets}</ul>` : ""}</section>`
  }).join("")
  return `<article><header><p class="eyebrow">Effective ${escapeHtml(document.effectiveDate || "not specified")}</p><h1>${escapeHtml(document.title)}</h1></header>${sections}</article>`
}

export function serializeHtml(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  const documents = selectedDocuments(bundle, documentType)
  const title = documents.length === 1 ? documents[0].title : `${bundle.profile.app.name || "App"} legal documents`
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title>
<meta name="generator" content="ComplianceKit template ${escapeHtml(bundle.templateVersion)}"><style>
:root{color-scheme:light;--ink:#18211c;--muted:#5c6961;--line:#dbe4dd;--accent:#0b7455}*{box-sizing:border-box}body{margin:0;background:#f4f7f5;color:var(--ink);font:16px/1.7 ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{max-width:860px;margin:48px auto;padding:0 24px}article{background:#fff;border:1px solid var(--line);border-radius:20px;padding:clamp(28px,6vw,72px);box-shadow:0 18px 60px rgba(18,50,37,.08);margin-bottom:32px}h1{font-size:clamp(2rem,5vw,3.7rem);line-height:1.05;letter-spacing:-.04em;margin:.2em 0 1em}h2{font-size:1.15rem;line-height:1.3;margin:2.1em 0 .65em;color:#123d30}p,li{max-width:72ch}.eyebrow{color:var(--accent);font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}a{color:var(--accent)}footer{color:var(--muted);font-size:.8rem;text-align:center;margin:30px}@media print{body{background:#fff}main{max-width:none;margin:0;padding:0}article{border:0;box-shadow:none;border-radius:0;break-after:page;padding:20mm}article:last-child{break-after:auto}footer{display:none}}</style></head>
<body><main>${documents.map((document) => documentHtml(bundle, document)).join("")}<footer>Generated from template ${escapeHtml(bundle.templateVersion)}. Review with qualified counsel before use.</footer></main></body></html>`
}

export function serializeMarkdown(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  return selectedDocuments(bundle, documentType).map((document) => [
    `# ${document.title}`,
    `Effective date: ${document.effectiveDate || "Not specified"}`,
    ...document.sections.flatMap((section) => [`## ${section.title}`, resolvedSectionText(bundle.profile, section)]),
  ].join("\n\n")).join("\n\n---\n\n")
}

export function serializeText(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  return selectedDocuments(bundle, documentType).map((document) => [
    document.title.toUpperCase(),
    `Effective date: ${document.effectiveDate || "Not specified"}`,
    ...document.sections.flatMap((section) => [section.title.toUpperCase(), resolvedSectionText(bundle.profile, section)]),
  ].join("\n\n")).join("\n\n============================================================\n\n")
}

export function serializeXml(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  const documents = selectedDocuments(bundle, documentType).map((document) => `<document type="${document.type}"><title>${escapeXml(document.title)}</title><effectiveDate>${escapeXml(document.effectiveDate)}</effectiveDate><sections>${document.sections.map((section) => `<section id="${escapeXml(section.id)}"><title>${escapeXml(section.title)}</title><content>${escapeXml(resolvedSectionText(bundle.profile, section))}</content><dependencyHash>${section.dependencyHash}</dependencyHash></section>`).join("")}</sections></document>`).join("")
  const checklist = `<storeChecklist><apple>${bundle.storeChecklist.apple.map((item) => `<item>${escapeXml(item)}</item>`).join("")}</apple><google>${bundle.storeChecklist.google.map((item) => `<item>${escapeXml(item)}</item>`).join("")}</google><warnings>${bundle.storeChecklist.warnings.map((item) => `<item>${escapeXml(item)}</item>`).join("")}</warnings></storeChecklist>`
  return `<?xml version="1.0" encoding="UTF-8"?><policyBundle schemaVersion="1" templateVersion="${escapeXml(bundle.templateVersion)}"><generatedAt>${escapeXml(bundle.generatedAt)}</generatedAt><documents>${documents}</documents>${checklist}</policyBundle>`
}

export function serializeJson(bundle: PolicyBundleV1, documentType?: "privacy" | "terms") {
  const documents = selectedDocuments(bundle, documentType).map((document) => ({
    ...document,
    sections: document.sections.map((section) => ({ ...section, content: resolvedSectionText(bundle.profile, section) })),
  }))
  return JSON.stringify({ ...bundle, documents }, null, 2)
}

export function serializeBundle(bundle: PolicyBundleV1, format: Exclude<ExportFormat, "pdf">, documentType?: "privacy" | "terms") {
  if (format === "html") return serializeHtml(bundle, documentType)
  if (format === "xml") return serializeXml(bundle, documentType)
  if (format === "json") return serializeJson(bundle, documentType)
  if (format === "markdown") return serializeMarkdown(bundle, documentType)
  return serializeText(bundle, documentType)
}

export function slugifyFilename(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "app-policy"
}

export function downloadBundle(bundle: PolicyBundleV1, format: Exclude<ExportFormat, "pdf">, documentType?: "privacy" | "terms") {
  const content = serializeBundle(bundle, format, documentType)
  const extension = format === "markdown" ? "md" : format === "text" ? "txt" : format
  const scope = documentType ?? (bundle.documents.length > 1 ? "legal-documents" : bundle.documents[0]?.type ?? "policy")
  const filename = `${slugifyFilename(bundle.profile.app.name)}-${scope}.${extension}`
  const blob = new Blob([content], { type: MIME_TYPES[format] })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}
