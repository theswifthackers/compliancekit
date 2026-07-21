import { describe, expect, it } from "vitest"
import { createDemoDraft } from "./constants"
import { serializeHtml, serializeJson, serializeMarkdown, serializeText, serializeXml } from "./exporters"
import { buildBundle } from "./generator"

describe("policy exporters", () => {
  const draft = createDemoDraft()
  draft.app.name = `Safe <script>alert("x")</script> & café`
  const bundle = buildBundle(draft, "2026-07-20T00:00:00.000Z")

  it("escapes injected markup in HTML", () => {
    const html = serializeHtml(bundle)
    expect(html).not.toContain(`<script>alert("x")</script>`)
    expect(html).toContain("&lt;script&gt;")
    expect(html).toContain("café")
  })

  it("produces well-formed XML", () => {
    const xml = serializeXml(bundle)
    const parsed = new DOMParser().parseFromString(xml, "application/xml")
    expect(parsed.querySelector("parsererror")).toBeNull()
    expect(parsed.documentElement.tagName).toBe("policyBundle")
  })

  it("produces parseable versioned JSON", () => {
    const json = JSON.parse(serializeJson(bundle))
    expect(json.schemaVersion).toBe(1)
    expect(json.templateVersion).toBeTruthy()
    expect(json.documents).toHaveLength(2)
  })

  it("keeps headings in Markdown and text", () => {
    expect(serializeMarkdown(bundle)).toContain("# Safe")
    expect(serializeMarkdown(bundle)).toContain("## About this policy")
    expect(serializeText(bundle)).toContain("ABOUT THIS POLICY")
  })
})
