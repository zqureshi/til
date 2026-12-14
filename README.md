# [TILs](https://til.zqureshi.in/)

Things I’ve picked up while building and running software.

## Write and preview

Install Hugo and set `EDITOR` to your preferred editor. Pass a slug to
`./new` and it will add the `.md` extension.

```bash
brew install hugo
./new my-awesome-post
make server
```

Open [localhost:1313](http://localhost:1313/). This preview includes drafts.

Hugo lists TILs from `content/` in reverse chronological order and creates a page
for each tag. Press `/` to search titles, topics, text and code. The browser loads
`index.json` from this site the first time you open search.

## Theme

Edit the templates in `layouts/` and the styles and interactions in
`static/til.css` and `static/til.js`. The fonts, favicon, palette and theme
switcher match [zqureshi.in](https://zqureshi.in/). The Newsreader and Inter
licenses are in `static/type/`. The theme defaults to light from 8 a.m.
to 8 p.m. local time. Each site remembers its own setting.

The archive and link previews use the Toronto Harbour panorama in
`static/waterfront.webp`. The 404 page uses `static/notebook.webp`.

## Check the production build

With Hugo, Node.js and npm installed, run these commands from the repository root.

```bash
npx wrangler@4 deploy --dry-run
npx wrangler@4 dev --local
```

Both commands run the Hugo build in [wrangler.jsonc](wrangler.jsonc). Hugo
regenerates `public/` without drafts. Wrangler serves only that directory.
Check the [archive](http://localhost:8787/), a [TIL](http://localhost:8787/abbreviations-in-vim/),
the [RSS feed](http://localhost:8787/index.xml) and a [missing page](http://localhost:8787/missing/).

## Cloudflare Workers Builds

Connect the GitHub repository in Workers & Pages. Use the following settings.

| Setting | Value |
| --- | --- |
| Worker name | `til-zqureshi-in` |
| Repository | `zqureshi/til` |
| Production branch | `master` |
| Root directory | Repository root |
| Build command | Leave blank. Wrangler runs Hugo. |
| Deploy command | `npx wrangler@4 deploy` |

Wrangler disables the `workers.dev` address and per-version URLs. In
[Settings → Build → Branch control](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/),
leave **Enable Preview Builds** unchecked to prevent separate branch previews.

Before the first production deployment, save the existing `til` CNAME target
for rollback and remove only that CNAME. The [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
in `wrangler.jsonc` lets Cloudflare create the record for `til.zqureshi.in`.
Leave the apex domain and mail records alone.

After the switch, check the [sitemap](https://til.zqureshi.in/sitemap.xml),
[RSS feed](https://til.zqureshi.in/index.xml) and a [tag archive](https://til.zqureshi.in/tags/vim/).
Confirm a missing URL returns HTTP 404 with a link back to all TILs.
