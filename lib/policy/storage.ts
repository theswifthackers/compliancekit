import { createEmptyDraft, STORAGE_KEY } from "./constants"
import { generatorDraftSchema } from "./schema"
import type { GeneratorDraftV1 } from "./types"

export function loadDraft(storage: Pick<Storage, "getItem"> = window.localStorage): GeneratorDraftV1 {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyDraft()
    const parsed = generatorDraftSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : createEmptyDraft()
  } catch {
    return createEmptyDraft()
  }
}

export function saveDraft(draft: GeneratorDraftV1, storage: Pick<Storage, "setItem"> = window.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export function clearDraft(storage: Pick<Storage, "removeItem"> = window.localStorage) {
  storage.removeItem(STORAGE_KEY)
}
