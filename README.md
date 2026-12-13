# [til](https://til.zqureshi.in/)

Trying to jot down anything new that I encounter.

## Write and preview

Install Hugo and set `EDITOR` to your preferred editor. The Kiss theme lives in
`themes/kiss/`. Pass a slug to `./new` and it will add the `.md` extension.

```bash
brew install hugo
./new my-awesome-post
make server
```

Open [localhost:1313](http://localhost:1313/). This preview includes drafts.

## Check the production build

With Hugo, Node.js and npm installed, run these commands from the repository root.

```bash
npx wrangler@4 deploy --dry-run
npx wrangler@4 dev --local
```

Both commands run the Hugo build in [wrangler.jsonc](wrangler.jsonc). Hugo
regenerates `public/` without drafts. Wrangler serves only that directory.
Check the [archive](http://localhost:8787/), a [note](http://localhost:8787/abbreviations-in-vim/),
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
Confirm a missing URL returns HTTP 404 with the Kiss error page.
