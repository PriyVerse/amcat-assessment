import AssessmentHeader from '../components/AssessmentHeader.jsx'
import AssessmentShell from '../components/AssessmentShell.jsx'
import CodingEditor from '../components/CodingEditor.jsx'
import CodingProblem from '../components/CodingProblem.jsx'

export default function CodingPage() {
  return (
    <AssessmentShell
      header={<AssessmentHeader time="42:54" utilities={['fullscreen']} showHelpLabel={false} />}
    >
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0" style={{ flex: '1.85' }}>
          <CodingProblem />
        </div>
        <div className="flex min-w-0" style={{ flex: '1.15' }}>
          <CodingEditor />
        </div>
        <aside className="flex w-12 shrink-0 flex-col items-center gap-2 border-l border-hairline bg-white pt-4">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d1d5db] text-xs font-semibold text-ink"
          >
            1
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
            style={{ background: '#3d6e20' }}
          >
            2
          </button>
        </aside>
      </div>
    </AssessmentShell>
  )
}
