# Launch day checklist (metrofacility.in)

1. Build for the real domain: `npm run build` (no SITE_URL, so it uses https://www.metrofacility.in).
2. In `public/_headers`, delete the `X-Robots-Tag: noindex, nofollow` line, then build again.
3. Connect www.metrofacility.in in Netlify → Domain management. Turn on HTTPS.
4. Take the old hacked site offline. Change the hosting / cPanel / CMS passwords.
5. Add the site to Google Search Console. Submit https://www.metrofacility.in/sitemap.xml.
6. Check Search Console → Security issues for the old spam links.
7. Add the GA4 tag (Measurement ID from the client). Track form submits, Call clicks and WhatsApp clicks.
8. Test: submit the enquiry form and the job form from an Android phone and an iPhone.
9. Check old URLs (e.g. /about.aspx, /login/Default.aspx) redirect or show 404.
10. Run PageSpeed Insights (mobile) and securityheaders.com.

## Content still needed from the client
- PSARA licence number and validity (required for a security agency).
- GST, labour licence, PF and ESIC numbers (to show on the About page).
- Confirm: every guard is police-verified (the site says so now).
- Confirm: GeM seller registration is active.
- Google Business Profile link for the exact office map pin.
- Real photos: guards in Metro uniform, team, office (to replace stock photos).
- Original logo file (CDR / AI / PDF / large PNG).
- Which phone number is for Sales, HR, Office.
- Cleaned company profile PDF (without the personal PAN).
