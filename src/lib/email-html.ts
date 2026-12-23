// Shared pieces for the site's HTML emails. Email clients need tables and inline styles.

// Everything a visitor or editor typed goes through esc() before it reaches the HTML.
export const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export const oneLine = (v: unknown, max = 160) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)

// SC brand, from the site's style.css.
export const C = { navy: '#14234f', gold: '#a8874c', paper: '#f7f4ee', line: '#ddd7cb', ink: '#151a26', text: '#3b4150', slate: '#5b6676' }
export const FONT = 'Arial,Helvetica,sans-serif'
export const SERIF = "Georgia,'Times New Roman',serif"

export function button(href: string, label: string, primary: boolean) {
  const bg = primary ? C.navy : '#ffffff'
  const fg = primary ? '#ffffff' : C.navy
  return `<td style="padding:0 10px 10px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${bg}" style="border:1.5px solid ${C.navy};border-radius:999px"><a href="${esc(href)}" style="display:inline-block;padding:11px 22px;font-family:${FONT};font-size:14px;font-weight:bold;color:${fg};text-decoration:none;border-radius:999px">${esc(label)}</a></td></tr></table></td>`
}

/** Branded page: navy header with eyebrow and title, then the body rows. `preheader` is the inbox preview line. */
export function emailShell({ title, heading, preheader, body }: { title: string; heading: string; preheader: string; body: string }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${C.paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}${'&#847;&zwnj;&nbsp;'.repeat(90)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.paper}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid ${C.line};border-radius:10px;overflow:hidden">
<tr><td bgcolor="${C.navy}" style="padding:22px 28px">
<div style="font-family:${FONT};font-size:11px;font-weight:bold;letter-spacing:3px;color:#d8c39a">SCHAZERIL CONSULTING</div>
<div style="font-family:${SERIF};font-size:26px;line-height:32px;color:#ffffff;margin-top:6px">${esc(heading)}</div>
</td></tr>
${body}
</table>
</td></tr></table>
</body></html>`
}
