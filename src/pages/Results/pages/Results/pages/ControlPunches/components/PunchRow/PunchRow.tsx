import { useContext } from "react"
import { useTranslation } from "react-i18next"
import { NowContext } from "../../../../../../shared/context.ts"
import ParticipantName from "../../../../components/ParticipantName.tsx"
import ResultListItem from "../../../../components/ResultsList/ResultListItem.tsx"
import ResultListItemColumn from "../../../../components/ResultsList/ResultListItemColumn.tsx"
import { getPunchSubtitle } from "../../shared/punchDisplay.ts"
import { PUNCH_HIGHLIGHT_CLASS_NAMES, punchHighlightOf } from "../../shared/punchHighlight.ts"
import { PunchRow as PunchRowModel } from "../../shared/punchRows.ts"
import PunchArrival from "./components/PunchArrival.tsx"
import PunchElapsedTime from "./components/PunchElapsedTime.tsx"
import PunchTeamMember from "./components/PunchTeamMember.tsx"

const HIGHLIGHT_TRANSITION_CLASS_NAME =
  "rounded-lg transition-colors duration-1000 motion-reduce:transition-none"

interface PunchRowProps {
  row: PunchRowModel
}

/**
 * One punch at the control, laid out like a results row: the punch time where the position goes,
 * the participant with class and club, and the time since the start on the right. A relay leg shows
 * its team with the runner who punched below.
 * The bib goes under the time, and a row whose punch is recent starts in the primary colour and
 * fades out within 30 seconds of the punch.
 * @param props.row The punch to show.
 */
export default function PunchRow({ row }: PunchRowProps) {
  const { t } = useTranslation()
  const now = useContext(NowContext)
  const subtitle = getPunchSubtitle(row.participant, t("ResultsStage.NoClubMsg"))
  const highlight = punchHighlightOf(row.readingTime, now)
  const highlightClassName = `${HIGHLIGHT_TRANSITION_CLASS_NAME} ${PUNCH_HIGHLIGHT_CLASS_NAMES[highlight]}`

  return (
    <div className={highlightClassName} data-highlight={highlight}>
      <ResultListItem>
        <ResultListItemColumn slotProps={{ className: "flex h-full grow flex-row items-start" }}>
          <PunchArrival bib={row.bib} readingTime={row.readingTime} />
          <div className="min-w-0 grow">
            <ParticipantName name={row.participant.full_name} subtitle={subtitle} />
            {row.teamMemberName && <PunchTeamMember name={row.teamMemberName} />}
          </div>
        </ResultListItemColumn>
        <ResultListItemColumn>
          <PunchElapsedTime elapsedSeconds={row.elapsedSeconds} />
        </ResultListItemColumn>
      </ResultListItem>
    </div>
  )
}
