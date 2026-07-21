import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it } from "vitest"
import { GeneratorApp } from "./generator-app"

describe("GeneratorApp", () => {
  beforeEach(() => localStorage.clear())

  it("starts with the document step and can load the example", async () => {
    const user = userEvent.setup()
    render(<GeneratorApp />)
    expect(await screen.findByRole("heading", { name: "What app are you working on?" })).toBeInTheDocument()
    await user.type(screen.getByPlaceholderText("e.g. Northstar Notes"), "Test App")
    await user.click(screen.getByRole("button", { name: "Continue" }))
    expect(screen.getByRole("heading", { name: "Choose your documents" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /load sample app/i }))
    expect(screen.getAllByText("Northstar Notes").length).toBeGreaterThan(0)
  })
})
