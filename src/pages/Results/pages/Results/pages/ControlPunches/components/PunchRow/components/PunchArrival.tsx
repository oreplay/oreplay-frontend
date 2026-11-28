import { Box } from "@mui/material"
import PunchBib from "./PunchBib.tsx"
import PunchClockTime from "./PunchClockTime.tsx"

interface PunchArrivalProps {
  bib: string | null
  readingTime: string
}

/**
 * When and who arrived at the control: the punch time with the bib below it, in the place a
 * results row shows the position, so a volunteer reads both at a glance.
 * @param props.bib Bib of who punched, or `null` when there is none.
 * @param props.readingTime Time of the punch, as ISO 8601 with offset.
 */
export default function PunchArrival({ bib, readingTime }: PunchArrivalProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", flexShrink: 0, marginRight: 1 }}>
      <PunchClockTime readingTime={readingTime} />
      {bib && <PunchBib bib={bib} />}
    </Box>
  )
}
