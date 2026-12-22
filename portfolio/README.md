# Marco Korcak’s portfolio

A personal portfolio covering professional engineering contributions at Lowe’s, research, selected coursework, employment, and education. The homepage uses server-rendered sections and native HTML disclosures.

## Local development

Run commands from this directory with Node.js 22.13 or newer. Install dependencies with `npm ci`. The portable Vinext preview starts with `npm run dev` on port 5173.

On the configured Windows checkout, PowerShell can start the Next.js preview with the project-local Node installation:

```powershell
$env:Path = (Resolve-Path .sites-runtime/node-v22.22.0-win-x64).Path + ';' + $env:Path
node node_modules/next/dist/bin/next dev --webpack --hostname 127.0.0.1 --port 5173
```

## Content and assets

- `lib/profile.ts` holds work, project, experience, skill, and contact data.
- `app/page.tsx` renders the portfolio and item-creation time comparison. Education comes from `lib/portfolio-content.ts`.
- `app/profile.css` styles the portfolio. The separate monogram gallery remains available at `/brand-study/`.
- `public/Marco-Korcak-Resume.pdf` is the original résumé Marco approved for display. The approved timing comparison describes this particular ERP workflow. Additional private documents belong outside the public directory.

## Build and verify

Run `npm run lint`, `npm run check:types`, and `npm run check:browser` against the running local preview. Set `PORTFOLIO_PREVIEW_URL` to use another preview address. The browser checks use Playwright Chromium or a Chrome executable specified by `PORTFOLIO_CHROME`.

`npm run build` builds the Vinext site. The repository’s GitHub Pages workflow uses `npm run build:pages` and publishes the resulting `out` directory. Run the builds sequentially because both frameworks generate route types.

To check the project Pages export in PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/personal-website'
npm run build:pages
npm run check:pages
npm run check:public
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

The Pages check serves the exported files under the repository prefix and verifies navigation, responsive layouts, résumé access, metadata, and icons. The public-content check scans source and export files for private artifacts and recognized credential patterns.