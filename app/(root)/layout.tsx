import React from 'react'

function layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="border-2">
      SIDEBAR
      {children}
    </main>
  )
}

export default layout
