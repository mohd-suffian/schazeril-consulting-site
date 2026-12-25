'use client'

import { useEffect, useState } from 'react'

import { NO_TRACK_KEY, NO_TRACK_PARAM } from '@/lib/noTrack'

// Confirms the "don't count me" link. Shown only when the page is opened with ?notrack=1 or ?notrack=0.
export function NoTrackNotice() {
  const [text, setText] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get(NO_TRACK_PARAM)
    if (p !== '1' && p !== '0') return
    let message: string
    try {
      if (p === '1') localStorage.setItem(NO_TRACK_KEY, '1')
      else localStorage.removeItem(NO_TRACK_KEY)
      message = p === '1' ? 'Visits from this browser are not counted.' : 'Visits from this browser are counted again.'
    } catch {
      message = 'This browser blocks saved settings, so your choice could not be saved.'
    }
    const t = setTimeout(() => setText(message), 0)
    return () => clearTimeout(t)
  }, [])

  if (!text) return null
  return (
    <div className="notrack-note" role="status">
      <span>{text}</span>
      <button type="button" onClick={() => setText('')}>Close</button>
    </div>
  )
}
