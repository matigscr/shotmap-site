# Scrapline support and privacy pages

Created December 10, 2026. Operator confirmed by owner: Matigs Productions Inc.
Contact: matigsprod@gmail.com. Owner approved deletion of support correspondence
90 days after resolution, or sooner on request, except legal obligations/active disputes.
This is an operational commitment: the website does not automate mailbox deletion.

## Public routes
- Support: https://shotmapstudio.com/scrapline
- Privacy: https://shotmapstudio.com/scrapline/privacy
The existing domain redirects to www. Both remain public, unlinked and noindex;
noindex is not access control. Sharing this domain is visible in the address bar.

## Implementation
Exact Next.js rewrites serve standalone HTML from public/scrapline, bypassing the
Shotmap root layout and its animated background. No JavaScript, analytics, cookies,
forms or remote fonts. Scoped CSP blocks scripts, frames and network connections.
Existing Shotmap pages/navigation/source are unchanged. No sitemap was present;
no Scrapline entries or inbound links were added. All resources are locally hosted.
Original approved nameplate and Audiowide font/license reused; small SVG favicon.

## Verification
Production build, lint/type checks passed. Browser inspected desktop and 320px
privacy layout; no horizontal overflow (305px content inside 320px viewport).
Both route aliases and direct HTML passed HTTP 200, noindex headers, no Set-Cookie,
zero script tags and local asset loading. All mailto links use the approved email.
No shared analytics scripts found in application/layout source. Live checks follow
publication. Hosting infrastructure may still process request logs as disclosed.

## App inspection and remaining Apple work
Reviewed Scrapline iOS build 206 source, native privacy manifest, local save storage,
CSP and navigation restrictions. Game uses local saves/settings/high scores/error
records, no account, analytics/ad SDK or automatic game-data upload. Manifest has
no collected data types or tracking. Apple platform diagnostics/backups are separate.

The app currently has no accessible Privacy Policy link. Add a small privacy/support
entry in Settings or the main menu using native Safari opening for these explicit
URLs; preserve local-only WKWebView navigation. No iOS code was changed in this task.

Enter the two URLs above in App Store Connect Support URL and Privacy Policy URL.
Review App Privacy answers against actual shipping implementation; no questionnaire
was edited and current answers were not verified in this task. Optional, infrequent
support disclosures may qualify for Apple's optional disclosure exception only if
all conditions apply. Do not equate hosting/email processing with zero data overall.

Official references:
- https://developer.apple.com/app-store/review/
- https://developer.apple.com/app-store/review/guidelines/ (5.1.1)
- https://developer.apple.com/app-store/app-privacy-details/
- https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/
- https://vercel.com/legal/privacy-notice
- https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business

The pages support App Store submission; they do not guarantee approval or full legal
compliance. Revisit the policy if app features, SDKs or website processing change.
