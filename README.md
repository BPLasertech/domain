# bplasertech.com

Next.js site in German and English, exported as static files. A script on `/` sends visitors to the version matching their browser language; without JavaScript, `/` shows a link to each.

```bash
npm ci
npm run dev                      # open http://localhost:3000/de/
npm run build && npm test        # the build writes out/, the tests serve it and request its pages
```

All text and company details are in `lib/content.ts`.

## Deployment

nginx serves the files in the domain's web root; no Node.js runs on the server. Every push to `main` is checked and built by `.github/workflows/deploy.yml`, which uploads `out/` over SFTP. Deployment is skipped until `SFTP_PATH` is set.

Create these in GitHub under Settings > Environments > Production:

| Name | Type | Value |
|---|---|---|
| `SFTP_HOST` | Secret | Server hostname |
| `SFTP_USER` | Secret | The Jabali account that owns the domain |
| `SFTP_KEY` | Secret | Private key made only for this purpose, without a passphrase. Add its public half in Jabali under SSH Keys of that account |
| `SFTP_KNOWN_HOSTS` | Secret | Output of `ssh-keyscan -t ed25519 <host>`, compared with the server's real fingerprint |
| `SFTP_PATH` | Variable | The domain's web root, for example `domains/bplasertech.com/public_html` |

The upload deletes nothing. A removed page stays online until it is also deleted on the server.
