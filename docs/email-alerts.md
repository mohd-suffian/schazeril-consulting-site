# Inquiry email alerts

When someone sends the Start a Conversation form, the site saves the inquiry and then emails an alert.
The email goes out after the visitor has seen the thank-you message, so a slow mail server never slows the form.
If the email fails, the inquiry is still saved in the admin and the server log shows
`Inquiry alert email not sent for inquiry <id>` (no personal data in the log).

The alert is plain text with the name, job title, company, email, interest, the time in Malaysia time and the message.
Its Reply-To is the visitor, so pressing Reply answers them directly. It ends with a link to the inquiry in the admin.

All settings live in the server's `.env` (chmod 600). Changing them needs only a container restart:
`docker compose up -d` in the env folder. No code change, no new image.

| Variable | Meaning |
| --- | --- |
| `ENQUIRY_ALERT_TO` | Comma-separated recipients. Empty means no alerts. |
| `MAIL_FROM` | Sender address. |
| `SMTP_HOST`, `SMTP_PORT` | SMTP sending (stage 1). Port defaults to 587 with TLS. |
| `SMTP_USER`, `SMTP_PASS` | Only if the SMTP server needs a login. Not needed for the Google relay. |
| `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET` | Microsoft Graph sending (stage 2). When these are set, Graph is used and the SMTP lines are ignored. |

Recipients by environment:

- Staging: `ENQUIRY_ALERT_TO=hello@kltech.my` only, so SC never gets test inquiries.
- Production at go-live: `ENQUIRY_ALERT_TO=schaz@schazerilconsulting.com,hello@kltech.my`. Remove hello@kltech.my at handover.

## Thank-you email to the sender

Optional, set in the admin: Site settings > Thank-you email to the sender. A tick box turns it on, and the subject
and message can be edited there. The message is plain text with `{firstName}`, `{topic}` and `{phone}` filled in.
It uses the same sending setup as the alerts. Off by default.

- It never repeats the visitor's message, so a stranger's address typed into the form gets nothing harmful.
- Limits: one per email address, three per sender IP and thirty in total, per hour (in memory, reset on restart).
- Replies go to SC's public email from Site settings.
- Keep it off while the sender is noreply-sc@kltech.my. Turn it on once mail goes out as noreply@schazerilconsulting.com.

## Stage 1 (interim): Google Workspace SMTP relay, sender noreply-sc@kltech.my

No cost: an alias on an existing user and the relay are part of the Workspace plan.

In Google Admin (admin.google.com):

1. Directory > Users > suffian@kltech.my > User information > Alternate email addresses: add `noreply-sc`.
2. Apps > Google Workspace > Gmail > Routing > SMTP relay service > Configure:
   - Allowed senders: Only addresses in my domains.
   - Authentication: Only accept mail from the specified IP addresses. Add the server IP (staging dyn-1 62.238.8.33; production VPS IP when it exists). Leave "Require SMTP Authentication" off.
   - Encryption: Require TLS encryption.
   - Save. It can take up to an hour to take effect.
3. Apps > Google Workspace > Gmail > Authenticate email: check DKIM is on for kltech.my. kltech.my SPF already includes `_spf.google.com`.

Server `.env`:

```
MAIL_FROM=noreply-sc@kltech.my
SMTP_HOST=smtp-relay.gmail.com
SMTP_PORT=587
ENQUIRY_ALERT_TO=hello@kltech.my
```

Hetzner blocks outbound ports 25 and 465. Port 587 is open.

## Stage 2 (final): Microsoft Graph, sender noreply@schazerilconsulting.com

Mail leaves from SC's own Microsoft 365, so SPF (`spf.protection.outlook.com`) and DKIM already cover it and no DNS change is needed.
SMTP with a password is not used because Exchange Online turns off SMTP basic auth by default from the end of December 2026.

The app gets its right to send from Exchange Online RBAC for Applications, limited to the one mailbox.
It does not get tenant-wide Mail.Send in Entra, so no Global Administrator consent is needed and a leaked secret
could only send as noreply@.

### 1. Schazeril (about 5 minutes, guided on Meet)

Microsoft 365 admin center (admin.microsoft.com):

1. Users > Active users > Add a user, for example `kltech.admin@schazerilconsulting.com`. No license needed.
2. On that user, Manage roles > Admin center access: tick **Exchange Administrator** and **Application Administrator**. Save.
3. Send the sign-in to Suffian by a separate channel. Suffian sets up MFA on first sign-in.

Remove the user when the work is done, or keep it for the care plan. SC decides.

### 2. Suffian (about 20 minutes)

a. Shared mailbox (free): Exchange admin center (admin.exchange.microsoft.com) > Recipients > Mailboxes > Add a shared mailbox,
   name `SC Website`, address `noreply@schazerilconsulting.com`.

b. App registration: Entra admin center (entra.microsoft.com) > App registrations > New registration.
   - Name `SC website mail`, single tenant, no redirect URI.
   - Do not add any API permissions.
   - Certificates & secrets > New client secret, 24 months. Copy the value now; it is shown once. Put the expiry date in the care plan calendar.
   - Note the Directory (tenant) ID and Application (client) ID from Overview.
   - Enterprise applications > `SC website mail`: note its Object ID (this is the service principal, not the one on App registrations).

c. Scope the send right (PowerShell on your laptop):

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser   # once
Connect-ExchangeOnline -UserPrincipalName kltech.admin@schazerilconsulting.com

New-ServicePrincipal -AppId <client ID> -ObjectId <enterprise app object ID> -DisplayName "SC website mail"
New-ManagementScope -Name "SC website noreply" -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'noreply@schazerilconsulting.com'"
New-ManagementRoleAssignment -App <client ID> -Role "Application Mail.Send" -CustomResourceScope "SC website noreply"

# Check: should be True for noreply@, False for schaz@
Test-ServicePrincipalAuthorization -Identity <client ID> -Resource noreply@schazerilconsulting.com
Test-ServicePrincipalAuthorization -Identity <client ID> -Resource schaz@schazerilconsulting.com
```

The permission can take up to an hour to apply.

d. Server `.env`: remove the `SMTP_*` lines and set

```
MAIL_FROM=noreply@schazerilconsulting.com
MS_TENANT_ID=<tenant ID>
MS_CLIENT_ID=<client ID>
MS_CLIENT_SECRET=<secret value>
```

Restart, send a test inquiry, then remove the `noreply-sc` alias in Google Admin.

### Sender photo (optional, after stage 2)

Gmail's brand logo next to a sender comes from BIMI: DMARC at quarantine or reject, a VMC or CMC logo certificate
(roughly USD 1,000 to 3,000 a year; a CMC needs the logo in public use on the domain for 12 months) and a DNS record.
Not worth it for SC now. Free options once mail goes out as noreply@schazerilconsulting.com:

- Microsoft 365 admin center: set the SC logo as the photo of the noreply@ shared mailbox. Outlook shows it for mail inside SC's organization, so on the alerts.
- A free Google account created with the address noreply@schazerilconsulting.com, with the SC logo as its photo. Gmail often shows it to Gmail recipients. Not guaranteed by Google.

## Go-live check

After adding schaz@ to `ENQUIRY_ALERT_TO` on production, send one test inquiry and ask Schazeril to confirm it reached
his Inbox, not Junk. If it is in Junk, mark it Not junk once (stage 1 sends from an outside domain, kltech.my).
