"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Mode = "teen" | "elderly"

interface ModeContextType {
  mode: Mode
  setMode: (mode: Mode) => void
  isTeenMode: boolean
  isElderlyMode: boolean
}

const ModeContext = createContext<ModeContextType | undefined>(undefined)

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("teen")

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        isTeenMode: mode === "teen",
        isElderlyMode: mode === "elderly",
      }}
    >
      <div className={mode === "elderly" ? "elderly-mode" : ""}>
        {children}
      </div>
    </ModeContext.Provider>
  )
}

export function useMode() {
  const context = useContext(ModeContext)
  if (context === undefined) {
    throw new Error("useMode must be used within a ModeProvider")
  }
  return context
}
