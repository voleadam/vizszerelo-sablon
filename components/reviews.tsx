"use client"

import {ClientButton} from "./client-button"

import { ArrowLeft, ArrowRight, Copy, Quote, Star } from "lucide-react"
import { useState, type FormEvent } from "react"
import type { Review } from "@/app/content"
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

export function ReviewPanel({items}: {items: Review[]}) {
  const [index, setIndex] = useState(0)
  const review = items[index]
  if (!review) return <ReviewDraft />
  return <div className="review-panel">
    <div aria-live="polite">
      <Quote size={36}/>
      <p className="score">{review.stars} / 5 <span className="sample">Mintavélemény</span></p>
      <blockquote>{review.text}</blockquote>
      <p>{review.author} · {review.job}</p>
    </div>
    {items.length > 1 && <div className="flex items-center gap-3">
      <ClientButton className="tile" aria-label="Előző vélemény"
        onClick={() => setIndex((index + items.length - 1) % items.length)}><ArrowLeft/></ClientButton>
      {index + 1} / {items.length}
      <ClientButton className="tile" aria-label="Következő vélemény"
        onClick={() => setIndex((index + 1) % items.length)}><ArrowRight/></ClientButton>
    </div>}
  </div>
}
