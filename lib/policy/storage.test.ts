import { describe, expect, it } from "vitest"
import { createDemoDraft, STORAGE_KEY } from "./constants"
import { loadDraft, saveDraft } from "./storage"

class MemoryStorage {
  data = new Map<string, string>()
  getItem(key: string) { return this.data.get(key) ?? null }
  setItem(key: string, value: string) { this.data.set(key, value) }
}

describe("local draft persistence", () => {
  it("round-trips a valid versioned draft", () => {
    const storage = new MemoryStorage()
    const draft = createDemoDraft()
    saveDraft(draft, storage)
    expect(loadDraft(storage)).toEqual(draft)
  })

  it("falls back safely for incompatible data", () => {
    const storage = new MemoryStorage()
    storage.setItem(STORAGE_KEY, JSON.stringify({ schemaVersion: 99 }))
    expect(loadDraft(storage).schemaVersion).toBe(1)
    expect(loadDraft(storage).app.name).toBe("")
  })
})
