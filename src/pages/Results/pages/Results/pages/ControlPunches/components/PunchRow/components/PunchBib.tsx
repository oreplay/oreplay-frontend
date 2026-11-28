import { Typography } from "@mui/material"
import { useTranslation } from "react-i18next"

interface PunchBibProps {
  bib: string
}

/**
 * Bib of who punched, under the punch time, since it is what a volunteer at the control
 * reads on a runner coming in.
 * @param props.bib The bib as printed.
 */
export default function PunchBib({ bib }: PunchBibProps) {
  const { t } = useTranslation()

  return (
    <Typography
      aria-label={t("ResultsStage.VirtualTicket.Bib", { bib })}
      component="span"
      sx={{ fontVariantNumeric: "tabular-nums" }}
    >
      {bib}
    </Typography>
  )
}
