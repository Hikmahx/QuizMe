import { useEffect, useRef, useState } from "react"

import { CheckIcon, ChevronDownIcon, BookIcon, DocIcon, FlashIcon } from "~components/Icons"
import { getOption, LENGTH_OPTIONS, type SummaryLength } from "~lib/options"

const ICONS = { short: FlashIcon, medium: DocIcon, long: BookIcon }

interface Props {
  value: SummaryLength
  onChange: (v: SummaryLength) => void
  /** "full" = big selector with description (idle view), "compact" = small chip (result view) */
  variant?: "full" | "compact"
  /** Small helper text under the selector, hidden while the menu is open */
  hint?: string
}

export default function LengthSelect({ value, onChange, variant = "full", hint }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = getOption(value)
  const compact = variant === "compact"
  const CurrentIcon = ICONS[value]

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [])

  return (
    <div ref={ref} className={`relative ${compact ? "" : "w-full"}`}>
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`card flex w-full items-center gap-3 border text-left transition ${
          open ? "border-primary" : "border-black/10 dark:border-white/10"
        } ${compact ? "px-3 py-2.5" : "p-3"}`}>
        <span className={`tile ${compact ? "h-8 w-8" : "h-10 w-10"} bg-black/5 dark:bg-white/10 ${current.iconColor}`}>
          <CurrentIcon size={compact ? 18 : 20} />
        </span>
        <span className="flex-1">
          <span className="block font-bold">{current.label}</span>
          {!compact && (
            <span className="block text-xs text-app-text-secondary">{current.description}</span>
          )}
        </span>
        <ChevronDownIcon
          size={16}
          className={`text-app-text-secondary transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {hint && !open && <p className="mt-2 text-xs text-app-text-secondary">{hint}</p>}

      {open && (
        <ul
          role="listbox"
          className={`card absolute z-20 mt-2 space-y-1 border border-black/10 p-1.5 shadow-xl dark:border-white/10 ${
            compact ? "w-60" : "w-full"
          }`}>
          {LENGTH_OPTIONS.map((o) => {
            const Icon = ICONS[o.value]
            const selected = o.value === value
            return (
              <li key={o.value}>
                <button
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(o.value)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                    selected
                      ? "border-primary bg-primary/10"
                      : "border-transparent hover:bg-black/5 dark:hover:bg-white/5"
                  }`}>
                  <span className={`tile h-9 w-9 ${o.iconBg} ${o.iconColor}`}>
                    <Icon size={18} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold">{o.label}</span>
                    <span className="block text-xs text-app-text-secondary">
                      {compact ? o.shortDescription : o.description}
                    </span>
                  </span>
                  {selected && <CheckIcon size={16} className="text-primary" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
