# skills.ronykax.com

Rony's [Agent Skills](https://agentskills.io).

## Rules

- Do not read `.env` files. Assume that the variables in `wrangler.json` are already set.
- Work usually focuses on one page at a time. After a page is named, assume later requests apply to that same page until another page is named. Read only that page's route folder and the files it imports; skip unrelated pages.
- Use Base UI (`@base-ui/react`) for all interactive primitives, imported per component (`@base-ui/react/popover`). Docs: https://base-ui.com/llms.txt.
- Write code clean and conventional enough to explain itself, so it doesn't need comments. When code needs a comment to be understood, rename or restructure the code first. Only comment a real gotcha the code can't show, like a quirk of an outside API or a race condition. Never comment what a line does.

## Development

When starting the dev server, use background mode:

```sh
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build. Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
