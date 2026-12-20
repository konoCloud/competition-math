# Competition Math

Free lessons, original practice problems and full solutions for AMC 10, AMC 12 and AIME.

Built with [Astro](https://astro.build) and [KaTeX](https://katex.org). It is a static site with no accounts: progress and the session timer are stored in the visitor's browser.

## Run it locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # checks every answer, then builds to dist/
```

## Adding content

- **Lessons** are MDX files in `src/content/lessons/<topic>/`. Write math with `$...$` inline and `$$` on its own lines for display math.
- **Problems** live in `src/data/problems/<topic>.yaml`. AMC problems have five `choices` and a letter `answer`. AIME problems have an integer `answer` from 0 to 999 and no choices.
- **Every problem needs a checker** in `scripts/verify-answers.mjs` that computes the answer independently (usually by brute force). The build fails if any answer is wrong or unchecked.
- **Topics** are listed in `src/data/topics.ts`. Set `ready: true` to publish one.

## Copyright

All problems and lessons on the site are original. Official AMC and AIME problems belong to the MAA and are linked (for example, to the AoPS Wiki), never copied.
