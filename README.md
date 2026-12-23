# bplasertech.com

Next.js site in German and English. `/` sends visitors to the version matching their browser language.

```bash
npm ci
npm run dev                      # open http://localhost:3000
npm run build && npm test        # tests start the built site and request its pages
```

All text and company details are in `lib/content.ts`.

## Deployment

The site runs as a Node.js app in Jabali (type `npm run <script>`, script `start`). Every push to `main` is checked by `.github/workflows/deploy.yml`, then the source is uploaded over SFTP and Jabali is asked to rebuild and restart the app. Deployment is skipped until `SFTP_PATH` is set.

Create these in GitHub under Settings > Environments > Production (the SFTP username is read from the Jabali app):

| Name | Type | Value |
|---|---|---|
| `SFTP_HOST` | Secret | Server hostname |
| `SFTP_KEY` | Secret | Private key made only for this purpose, without a passphrase. Add its public half in Jabali under SSH Keys of the account that owns the app |
| `SFTP_KNOWN_HOSTS` | Secret | Output of `ssh-keyscan -t ed25519 <host>`, compared with the server's real fingerprint |
| `JABALI_TOKEN` | Secret | Jabali API token with only the `read:apps` and `write:apps` scopes |
| `JABALI_URL` | Secret | Panel address, for example `https://panel.example.com:8443` |
| `SFTP_PATH` | Variable | The app directory entered in Jabali, for example `domains/bplasertech.com/app` |

A green run means Jabali accepted the rebuild. The build itself finishes a little later, and its result is shown in Jabali.

The upload never deletes files. If you remove or rename a file here, delete the old one on the server too, or an old page stays online.
