# Publishing content

The public website uses shared templates and separate JSON records. Work manages publishing; no CMS account or browser editor is configured.

## Publish only approved material

This GitHub repository is public. Keep unapproved personal drafts and photographs in private working material, not in this repository or a public branch. A `draft` flag and `noindex` do not provide privacy.

After owner approval, add a JSON record to articles/, pets/, rescue/ or resources/. Its filename must match its permanent lowercase-hyphenated slug. The loader publishes only records with `status: "published"` and `approved: true`, with a publication date no later than today in America/Chicago. Validation errors stop the build. Do not change an established slug without a redirect.

Fields: slug, title, summary, status, approved, author, publishedAt (YYYY-MM-DD), optional updatedAt, sections (an array of heading, paragraphs and/or bullets). Articles require one topic from lib/content.ts. Optional image and gallery objects require real public image paths and alt text. Optional sources require a title and HTTPS URL. Optional related records identify a collection and slug; only published destinations render. Optional productIds refer to content/products.json. Never fabricate sources or author credentials.

The body is structured text, not arbitrary HTML or executable code. For rich content beyond paragraphs/lists, extend the shared schema/template once rather than creating a separate coded page for each article.

Resources additionally require download: {href, fileType, sizeLabel}; href must identify a real file under public/downloads/. Images must exist under public/images/. Referenced files are checked before publication. Use genuine approved family/rescue photographs for personal profiles; the homepage lifestyle images are illustrative.

Homepage, Shop and related-product cards share products.json. Preserve existing URLs and $7.99 binder prices unless separately approved.

## Before publishing

1. Obtain the owner's editorial/photo approval.
2. Verify facts, source links, authorship, captions and rights; check article-specific medical statements against appropriate primary guidance.
3. Add the approved record and assets, run npm run build, and test the rendered route and links.
4. Check that no private/unapproved content has been added to the public repository.
5. Publish, verify the live page, and confirm it appears in its collection and sitemap.

The five introductory hubs stay noindex and outside the sitemap until genuine content is available. About remains noindex until its actual founder story is approved and its metadata is deliberately updated. No draft content is needed to demonstrate or test templates.
