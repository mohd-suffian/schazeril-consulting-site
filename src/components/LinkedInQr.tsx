// LinkedIn QR code to Schazeril's personal profile (SC email, 20 Dec 2026), same image as the coming soon page.
// The QR image encodes https://www.linkedin.com/in/schazerilshamsuddin/; replace the image if that profile address changes.
// Hidden on phones and touch screens, where a QR code cannot be scanned.
export function LinkedInQr({ href, dark = false }: { href: string; dark?: boolean }) {
  return (
    <a className={dark ? 'qr dark' : 'qr'} href={href} target="_blank" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/img/linkedin-qr.png" alt="QR code to Schazeril Shamsuddin on LinkedIn" width={84} height={84} />
      <span>
        <strong>Connect on LinkedIn</strong>
        Scan with your phone for leadership insights
      </span>
    </a>
  )
}
