# pairrun playground

A place to try [pairrun](https://github.com/abhinav077/pairrun) on real pull requests. It holds pairrun's example shop (a small Next.js and Postgres store) and a workflow, [`.github/workflows/pairrun.yml`](.github/workflows/pairrun.yml), that runs pairrun on every pull request.

Open a pull request that plants one of the shop's performance bugs, for example:

```bash
git switch -c try-slow-image
npm run plant -- slow-image
git commit -am "Try the slow image" && git push -u origin try-slow-image
```

The run's summary page shows pairrun's result, and the changed line gets a note.

The shop itself is described in [SHOP.md](SHOP.md). Nothing here is for sale.

