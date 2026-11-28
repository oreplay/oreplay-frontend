import { render, screen } from "@testing-library/react"
import { DateTime } from "luxon"
import { describe, expect, it } from "vitest"
import { NowContext } from "../../../../../../shared/context.ts"
import { PunchRow as PunchRowModel } from "../../shared/punchRows.ts"
import PunchRow from "./PunchRow.tsx"

const NOW = DateTime.fromISO("2026-11-28T10:30:00.000+00:00") as DateTime<true>
const BIB = "307"

const ROW: PunchRowModel = {
  bib: BIB,
  elapsedSeconds: 600,
  id: "split-1",
  participant: {
    bib_number: 307,
    club: { id: "club-1", short_name: "Club" },
    created: "2026-11-28T08:00:00.000+00:00",
    eligibility: "",
    full_name: "Team 1",
    id: "team-1",
    is_nc: false,
  },
  readingTime: "2026-11-28T10:29:58.000+00:00",
  teamMemberName: null,
}

/**
 * Renders a punch row at `NOW` for a punch read `secondsAgo` earlier.
 *
 * @param secondsAgo Seconds from the punch to `NOW`.
 * @returns The rendered container.
 */
function renderRow(secondsAgo: number) {
  const row = { ...ROW, readingTime: NOW.minus({ seconds: secondsAgo }).toISO() }
  return render(
    <NowContext.Provider value={NOW}>
      <PunchRow row={row} />
    </NowContext.Provider>,
  )
}

describe("PunchRow", () => {
  it("shows the bib with the punch time", () => {
    renderRow(0)

    expect(screen.getByText(BIB)).toBeInTheDocument()
  })

  it("is strongly highlighted right after the punch", () => {
    const { container } = renderRow(2)

    expect(container.querySelector('[data-highlight="strong"]')).not.toBeNull()
  })

  it("is not highlighted once the punch is half a minute old", () => {
    const { container } = renderRow(30)

    expect(container.querySelector('[data-highlight="none"]')).not.toBeNull()
  })
})
