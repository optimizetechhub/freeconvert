FreeConvertSEO site source

How it is organised
- vercel.json: routes, redirects and headers. Every page request is rewritten to /api/ready.
- api/page.js: base page template (header, footer, tool and article pages).
- api/_site.js to api/_site5.js: page registry and content (tools, services, guides and legal pages). api/editorial.js contains the long-form blog article bodies, and api/tool-guidance.js contains tool-specific examples and limitations.
- api/seo-page.js, partner.js, app.js, svc.js, fx.js, ready.js: layers that wrap the page output (SEO tags, theme, services, icons and hero, extra content).
- api/meta.js: robots.txt, sitemap.xml, llms.txt, llms-full.txt, ads.txt.
- api/audit.js, suggest.js, compare.js, authority.js: server tools.
- tools.js, tools2.js, tools3.js: browser tools. contact.js: contact form. site.js: cookie consent and analytics. fx.js and fx.css: menu, animation, hero and footer styles. style.css: base styles.

SEO, editorial and AdSense notes
- The 11 revised blog articles are in api/editorial.js. Original publication dates are retained and modified dates are set to 24 December 2026. Tool-specific examples and limitations are in api/tool-guidance.js.
- Set SITE_NAME=FreeConvertSEO in Vercel. Set ADSENSE_CLIENT=ca-pub-8579722999632863 when ready to connect the site in AdSense.
- /ads.txt is generated from ADSENSE_CLIENT. Verify it after configuration.
- The bundled cookie banner uses Google Consent Mode defaults but is not a Google-certified IAB TCF CMP. Before serving personalized ads to EEA, UK or Swiss visitors, configure a Google-certified CMP integrated with IAB TCF or Google's certified Privacy & messaging option.
- Keep existing GA_MEASUREMENT_ID, GSC_VERIFICATION and contact-form environment variables intact. Verify values and privacy disclosures before deployment.
- This is a prepared source revision, not a live deployment. Run tests before production.

Environment variables (Vercel project settings): SITE_NAME, CONTACT_EMAIL, GSC_VERIFICATION, GA_MEASUREMENT_ID, ADSENSE_CLIENT, WEB3FORMS_KEY, SAME_AS, MOZ_ACCESS_ID, MOZ_SECRET_KEY, OPR_API_KEY.
