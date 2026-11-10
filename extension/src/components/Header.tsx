import type { ReactNode } from "react"

export const LogoTile = () => (
  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
    Q
  </div>
)

/** Logo + name on the left, anything on the right (word count, length, ...). */
export const Header = ({ right }: { right?: ReactNode }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <LogoTile />
      <span className="text-lg font-bold">QuizMe</span>
    </div>
    {right}
  </div>
)
