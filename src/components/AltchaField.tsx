'use client'

import { createElement, useEffect } from 'react'

// ALTCHA check for the contact form. The widget is a web component, loaded in the browser only.
// It starts its proof-of-work when the visitor first focuses the form and adds a hidden "altcha" field.
export function AltchaField() {
  useEffect(() => {
    void import('altcha')
  }, [])
  return (
    <div className="altcha-field">
      {createElement('altcha-widget', {
        challenge: '/altcha',
        name: 'altcha',
        auto: 'onfocus',
        language: 'en',
        configuration: JSON.stringify({ hideFooter: true }),
      })}
    </div>
  )
}
