# ComplianceKit

A static, local-first toolkit for creating app Privacy Policies and Terms & Conditions. It is built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, and shadcn/ui.

## Privacy model

- Form answers are processed in the browser.
- Drafts are stored only in the browser's `localStorage` under the legacy-compatible `app-policy-generator:draft:v1` key.
- There are no accounts, analytics, advertising, cookies, databases, or form-submission endpoints.
- HTML, XML, JSON, Markdown, text, and print/PDF exports are created with browser APIs.

The generated documents are customizable templates and are not legal advice or a guarantee of compliance.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The main generator is at `/generator/`.

Quality checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Static hosting

`next.config.ts` uses `output: "export"`. After `npm run build`, deploy the generated `out/` directory to any static host.

Generated standalone HTML files contain their own styles and no runtime dependencies. Upload the file to a stable, publicly accessible HTTPS URL, then use that URL in App Store Connect or Google Play Console.

## Template maintenance

- The draft schema version is defined in `lib/policy/types.ts` and validated in `lib/policy/schema.ts`.
- The legal template version is defined in `lib/policy/constants.ts`.
- Conditional document generation lives in `lib/policy/generator.ts`.
- All export formats consume the same neutral document model in `lib/policy/exporters.ts`.
- When template language changes materially, increment `TEMPLATE_VERSION` and add regression tests for affected clauses.

Review third-party service URLs and official platform guidance periodically. Do not add a clause that asserts a practice unless the wizard captures the information needed to support that assertion.
