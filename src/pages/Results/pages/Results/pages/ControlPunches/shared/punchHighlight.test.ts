import { DateTime } from "luxon"
import { describe, expect, it } from "vitest"
import { punchHighlightOf } from "./punchHighlight.ts"

const PUNCH = DateTime.fromISO("2026-11-28T10:30:00.000+01:00")

describe("punchHighlightOf", () => {
  it.each([
    [0, "strong"],
    [9.9, "strong"],
    [10, "light"],
    [19.9, "light"],
    [20, "faint"],
    [29.9, "faint"],
    [30, "none"],
  ])("fades a punch read %s s ago to %s", (secondsAgo, highlight) => {
    expect(punchHighlightOf(PUNCH.toISO()!, PUNCH.plus({ seconds: secondsAgo }))).toBe(highlight)
  })

  it("counts a punch read slightly after the device's clock as just read", () => {
    expect(punchHighlightOf(PUNCH.toISO()!, PUNCH.minus({ seconds: 3 }))).toBe("strong")
  })

  it("does not highlight an old punch arriving late", () => {
    expect(punchHighlightOf(PUNCH.toISO()!, PUNCH.plus({ minutes: 5 }))).toBe("none")
  })
})
