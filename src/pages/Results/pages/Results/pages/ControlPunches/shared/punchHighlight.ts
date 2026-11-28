import { DateTime } from "luxon"

/** How strongly a row shows that its punch is recent, from the newest to an old one. */
export const PUNCH_HIGHLIGHTS = ["strong", "light", "faint", "none"] as const
export type PunchHighlight = (typeof PUNCH_HIGHLIGHTS)[number]

/**
 * Seconds each highlight lasts before the row fades to the next, lighter one. Long enough that a
 * punch reaching the page some seconds late, or read by a station whose clock is a little behind,
 * still shows its strongest highlight.
 */
const HIGHLIGHT_STEP_SECONDS = 10

/** Background of a row for each highlight, the primary colour fading out. */
export const PUNCH_HIGHLIGHT_CLASS_NAMES: Record<PunchHighlight, string> = {
  faint: "bg-primary/10",
  light: "bg-primary/20",
  none: "bg-transparent",
  strong: "bg-primary/40",
}

/**
 * Picks the highlight of a row from how long ago its punch was read, so a batch of old punches
 * arriving at once, as from a queue sent late or on opening the page, is not highlighted. A punch
 * read slightly after the device's clock counts as just read.
 * @param readingTime Time of the punch, as ISO 8601 with offset.
 * @param now The current moment.
 * @returns `strong` for the first 10 seconds, `light` for the next 10, `faint` for the next 10,
 * and `none` after that.
 */
export function punchHighlightOf(readingTime: string, now: DateTime): PunchHighlight {
  const secondsSincePunch = now.diff(DateTime.fromISO(readingTime)).as("seconds")
  const step = Math.max(0, Math.floor(secondsSincePunch / HIGHLIGHT_STEP_SECONDS))
  return PUNCH_HIGHLIGHTS[Math.min(step, PUNCH_HIGHLIGHTS.length - 1)]
}
