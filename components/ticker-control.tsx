"use client"

import { Pause, Play } from "lucide-react"
import { useState } from "react"
import { ClientButton } from "./client-button"

export function TickerControl({ label, className = "ticker-control" }: { label: string; className?: string }) {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause
  return <ClientButton type="button" className={className} data-paused={paused}
    aria-label={label + (paused ? " folytatása" : " megállítása")}
    onClick={() => setPaused(!paused)}>
    <Icon size={16} fill="currentColor" />
  </ClientButton>
}
