import type { ReactNode } from 'react'
import Sidebar from './Sidebar'

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main
        className="relative ml-[220px] min-h-screen"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.06) 0%, transparent 55%), #09090B',
        }}
      >
        {children}
      </main>
    </div>
  )
}
