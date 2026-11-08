import { Header } from "~components/Header"
import { CheckIcon, SpinnerIcon } from "~components/Icons"
import { getOption, type SummaryLength } from "~lib/options"

interface Props {
  words: number
  length: SummaryLength
  onCancel: () => void
}

const Pill = ({ done }: { done: boolean }) => (
  <span
    className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
      done ? "border-success text-success" : "border-primary text-primary"
    }`}>
    {done ? "Complete" : "Working"}
  </span>
)

export default function LoadingView({ words, length, onCancel }: Props) {
  // Reading and cleaning finish before the popup shows the page card,
  // so only the request to QuizMe is actually "working" here.
  const steps = [
    { title: "Reading page", sub: `Collected ${words.toLocaleString()} words`, done: true },
    { title: "Cleaning text", sub: "Removed ads, menus and footer", done: true },
    { title: "Summarising", sub: "Waiting for QuizMe", done: false }
  ]

  return (
    <div className="flex h-full flex-col gap-4 p-5">
      <Header right={<span className="text-sm text-app-text-secondary">{getOption(length).label}</span>} />

      <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10">
        <div className="h-full w-2/3 rounded-full bg-primary transition-all" />
      </div>

      <h1 className="text-[32px] leading-tight">
        <span className="font-light">Summarising</span>
        <br />
        <span className="font-bold">this page...</span>
      </h1>

      <div className="card divide-y divide-black/10 border border-black/10 dark:divide-white/10 dark:border-white/10">
        {steps.map((s) => (
          <div key={s.title} className="flex items-center gap-3 px-4 py-2.5">
            <span className={s.done ? "text-success" : "text-primary dark:text-purple-300"}>
              {s.done ? <CheckIcon size={18} /> : <SpinnerIcon size={18} />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{s.title}</p>
              <p className="text-xs text-app-text-secondary">{s.sub}</p>
            </div>
            <Pill done={s.done} />
          </div>
        ))}
      </div>

      <div className="card min-h-0 flex-1 space-y-3 overflow-hidden border border-black/10 p-5 dark:border-white/10">
        {["w-full", "w-5/6", "w-11/12", "w-1/2"].map((w) => (
          <div key={w} className={`h-3 animate-pulse rounded-full bg-black/10 dark:bg-white/10 ${w}`} />
        ))}
      </div>

      <button onClick={onCancel} className="btn-outline w-full font-bold">
        Cancel
      </button>
    </div>
  )
}
