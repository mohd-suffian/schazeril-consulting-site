import { Fragment } from 'react'

// Renders text with every ™ as superscript (SC feedback, 20 Dec 2026). Use for text that comes from the CMS or settings;
// static JSX writes <sup className="tm">™</sup> directly.
export function Tm({ text }: { text: string }) {
  const parts = text.split('™')
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <sup className="tm">™</sup>}
          {part}
        </Fragment>
      ))}
    </>
  )
}
