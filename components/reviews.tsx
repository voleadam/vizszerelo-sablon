"use client"

import {ClientButton} from "./client-button"

import { Copy, Pause, Play, Star } from "lucide-react"
import { useState, type FormEvent } from "react"
import { ButtonContent } from "./ui"

export function ReviewDraft() {
  const [stars, setStars] = useState(0)
  const [text, setText] = useState("")
  const [notice, setNotice] = useState("")

  async function copyReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!stars || !text.trim()) {
      setNotice("Válasszon csillagot, és írjon néhány szót a munkáról.")
      return
    }
    try {
      await navigator.clipboard.writeText(stars + "/5 – " + text.trim())
      setNotice("A véleményt kimásolta. Az oldalon nem jelent meg.")
    } catch {
      setNotice("A böngésző letiltotta a másolást. A szöveget kézzel is kijelölheti.")
    }
  }

  return <form className="review-draft" aria-label="Vélemény írása" onSubmit={copyReview}>
    <fieldset>
      <legend>Hogyan értékeli a munkát?</legend>
      <div className="stars">
        {[1,2,3,4,5].map(value =>
          <label key={value}>
            <input type="radio" name="stars" value={value} aria-label={value + " csillag"}
              checked={stars === value} onChange={() => {setStars(value); setNotice("")}} />
            <Star size={26} fill={value <= stars ? "currentColor" : "none"} />
          </label>
        )}
      </div>
    </fieldset>
    <div className="field">
      <label htmlFor="review">Mi volt a hiba, és hogyan sikerült a javítás?</label>
      <textarea id="review" rows={3} maxLength={1500} value={text}
        onChange={event => {setText(event.target.value); setNotice("")}}/>
    </div>
    <p className="note">Az előnézetben csak másolni tudja a véleményt. Az oldal nem teszi közzé.</p>
    <ClientButton className="button navy"><ButtonContent icon={<Copy />}>Vélemény másolása</ButtonContent></ClientButton>
    <p role="status">{notice}</p>
  </form>
}

export function TickerControl() {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause
  return <ClientButton type="button" className="ticker-control" data-paused={paused}
    aria-label={paused ? "Vélemények folytatása" : "Vélemények megállítása"}
    onClick={() => setPaused(!paused)}>
    <Icon size={16} fill="currentColor" />
  </ClientButton>
}
