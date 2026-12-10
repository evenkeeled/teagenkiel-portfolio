# teagenkiel-portfolio

Source for [teagenkiel.com](https://teagenkiel.com). Next.js (App Router), fully statically generated, deployed on Vercel. Vocabulary lives in [CONTEXT.md](./CONTEXT.md).

```bash
pnpm dev     # http://localhost:3000
pnpm build   # production build; every page prerenders
```

## Editing content

- **Landing page Panes** — `src/content/experience.ts`. Source of truth is the Master resume (`~/Documents/Job docs/Teagen_Kiel_Resume_Master`). One entry per company, newest first.
- **Native Post** — add `src/content/posts/<slug>.mdx` starting with:

  ```mdx
  export const meta = { title: "My post", date: "2027-01-15" };
  ```

  It appears in the Feed and at `/blog/<slug>`. Post typography is in `src/mdx-components.tsx`.
- **External Post** — add an entry to `src/content/external-posts.ts`.
