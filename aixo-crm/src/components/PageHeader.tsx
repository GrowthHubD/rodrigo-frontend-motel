import type { ReactNode } from 'react'

type Props = {
  icon?: ReactNode
  title: string
  subtitle?: string
  right?: ReactNode
}

export default function PageHeader({ icon, title, subtitle, right }: Props) {
  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between border-b px-6"
      style={{
        height: 64,
        background: 'rgba(9,9,11,0.85)',
        backdropFilter: 'blur(16px)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ background: 'rgba(59,130,246,0.12)', color: '#60A5FA' }}
          >
            {icon}
          </div>
        )}
        <div className="flex flex-col leading-tight">
          <h1 className="text-[15px] font-semibold text-text-primary">{title}</h1>
          {subtitle && <p className="text-[12px] text-text-secondary">{subtitle}</p>}
        </div>
      </div>
      {right && <div className="flex items-center gap-3">{right}</div>}
    </header>
  )
}
