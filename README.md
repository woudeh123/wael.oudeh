# wael.oudeh — personal portfolio

**Live:** https://wael.oudehonline.com

Wael Oudeh's personal Cloud DevOps Engineer portfolio. Angular 17 static site,
deployed to AWS (CloudFront + S3 + Route 53) via GitHub Actions with OIDC.

## Stack

- **Frontend:** Angular 17 (standalone components, TypeScript, SCSS)
- **Hosting:** S3 (private, OAC) + CloudFront (HTTP/3, TLS 1.2+)
- **DNS:** Route 53 (existing `oudehonline.com` hosted zone)
- **TLS:** ACM wildcard `*.oudehonline.com` (owned by the yazan-shop-cert stack in us-east-1 — reused, never modified)
- **IaC:** AWS CloudFormation (`infra/template.yaml`, `infra/template-iam.yaml`)
- **CI/CD:** GitHub Actions with OIDC (no static AWS keys after bootstrap)

## Architecture

```
GitHub Actions  ── OIDC ──► IAM role: wael-portfolio-deploy-prod
                                            │
                                            ▼
                            CloudFormation: wael-portfolio-prod  (eu-central-1)
                              ├─ S3 (private origin, versioned, encrypted)
                              ├─ CloudFront Distribution
                              │     ├─ Origin Access Control → S3
                              │     └─ ViewerCert: *.oudehonline.com (from us-east-1)
                              └─ Route 53 A + AAAA alias  →  CloudFront
```

Everything is in one stack (`wael-portfolio-prod`). The IAM/OIDC bootstrap
lives in a separate one-time stack (`wael-portfolio-iam`).

## Project layout

```
wael.oudeh/
├── src/                          # Angular app
│   ├── app/
│   │   ├── components/           # One folder per section
│   │   └── data/portfolio.data.ts  ← edit here to update CV content
│   ├── index.html                # SEO metadata + JSON-LD lives here
│   └── styles.scss               # Design tokens + global styles
├── public/                       # Copied verbatim to site root
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── cv/                       ← drop your CV PDF here
├── infra/
│   ├── template.yaml             # Main stack (S3 + CloudFront + Route 53)
│   └── template-iam.yaml         # One-time IAM/OIDC bootstrap
├── .github/workflows/
│   ├── deploy-iam.yml            # Manual: bootstrap the deploy role once
│   └── deploy-prod.yml           # Automatic: push to main → live
└── README.md
```

---

## First-time setup (~15 min, one-off)

You need this once. After it's done, every push to `main` deploys automatically.

### 1. Push this repo to GitHub

Already done if you're reading this from `github.com/woudeh123/wael.oudeh`.
Otherwise:

```powershell
git remote add origin https://github.com/woudeh123/wael.oudeh.git
git push -u origin main
```

### 2. Add temporary AWS access keys to GitHub Secrets

Bootstrap needs regular AWS credentials to create the OIDC deploy role.
Create a temporary IAM user with CloudFormation + IAM permissions, then:

- GitHub → repo Settings → Secrets and variables → **Actions** → Secrets → New repository secret
  - `AWS_ACCESS_KEY_ID` = _(your temp access key)_
  - `AWS_SECRET_ACCESS_KEY` = _(your temp secret)_

**These will be deleted in step 5** — they only exist for the bootstrap run.

### 3. Look up your existing OIDC provider ARN

Since yazan-shop is already deployed in this AWS account, the GitHub OIDC
provider already exists. Get its ARN:

```powershell
# In the AWS console: IAM → Identity providers → token.actions.githubusercontent.com
# Copy the ARN — it looks like:
#   arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com
```

### 4. Run the IAM bootstrap workflow

- GitHub → Actions → **Deploy IAM (OIDC bootstrap)** → Run workflow
  - `create_oidc_provider` = `false`
  - `existing_oidc_provider_arn` = _(the ARN from step 3)_

Wait for it to succeed. In the workflow log, note the printed `Deploy role: arn:aws:iam::...:role/wael-portfolio-deploy-prod`.

### 5. Set GitHub repository variables

GitHub → repo Settings → Secrets and variables → Actions → **Variables** → New repository variable

| Name                       | Value                                                                              |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `AWS_DEPLOY_ROLE_ARN_PROD` | ARN printed at the end of step 4                                                   |
| `DOMAIN_NAME`              | `oudehonline.com`                                                                  |
| `HOSTED_ZONE_ID`           | Route 53 hosted zone ID for `oudehonline.com` (same value used by yazan-shop repo) |

### 6. Delete the temporary access-key secrets

GitHub → repo Settings → Secrets and variables → Actions → Secrets → delete
`AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`. From now on, deploys use
OIDC exclusively.

Then deactivate/delete that temporary IAM user in AWS.

### 7. Trigger the first production deploy

- GitHub → Actions → **Deploy to Prod** → Run workflow (branch: main)
- Or push any commit to `main`.

The workflow will build Angular, deploy the CloudFormation stack, sync the
build to S3, and invalidate CloudFront. First run takes ~10 min (CloudFront
provisioning). Subsequent deploys take 3–5 min.

At the end you'll see `Deployed → https://wael.oudehonline.com` in the log.

---

## Day-to-day updates

Everything is a git push to `main`.

### Update your CV PDF

1. Drop the new PDF at `public/cv/wael-oudeh-cv.pdf` (exact filename).
2. `git add`, commit, push.
3. Deploy workflow runs and CloudFront cache is invalidated. New CV live in ~3 min.

### Update text / experience / projects / certifications

Edit `src/app/data/portfolio.data.ts` — all content lives there in one file.
Commit, push, done.

### Update styling / layout

Global tokens live in `src/styles.scss`. Component-specific styles are inline
in each component (e.g. `src/app/components/hero/hero.component.ts`).

### Add a new certification with verification link

In `portfolio.data.ts`, add to the `certifications` array:

```ts
{
  name: 'AWS Certified DevOps Engineer — Professional',
  issuer: 'Amazon Web Services',
  verificationUrl: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/…',
}
```

The verify link automatically renders as a `Verify →` action on the card.

### Add a new project

Add an entry to the `projects` array in `portfolio.data.ts`. Set `featured: true`
to give it the highlighted card treatment.

---

## Local development

Requires Node 20+ and npm.

```powershell
npm ci
npm start              # Dev server on http://localhost:4200
npm run build          # Production build → dist/wael-portfolio/browser/
```

Node/npm are not required on your machine for deploys — GitHub Actions handles
that in CI.

---

## Costs

Portfolio-scale traffic on AWS:

- **CloudFront** — free tier: 1 TB out + 10M requests/month for 12 months, then ~$0.085/GB
- **S3** — pennies for a few MB of static assets
- **Route 53** — $0.50/month per hosted zone (already paid via oudehonline.com)
- **ACM cert** — free (reusing existing wildcard)

Expected monthly cost after AWS free tier: **~$1**.

---

## Security review

- No secrets in the repo. `.env*` and `*.pem` are `.gitignore`d.
- CI/CD auth is OIDC — no long-lived AWS keys after bootstrap.
- Deploy role trust policy is scoped to `repo:woudeh123/wael.oudeh:ref:refs/heads/main` — only pushes to `main` in this exact repo can assume it.
- S3 bucket is private with all public access blocked; readable only by the CloudFront distribution via OAC.
- CloudFront enforces HTTPS (redirect-to-https), TLS 1.2+, and applies the AWS managed `SecurityHeadersPolicy` response headers.
- No client-side environment variables, no API keys, no third-party trackers.
- The existing `shop.oudehonline.com` infrastructure, `yazan-shop-cert`, `yazan-shop-*` stacks, and the OIDC provider are **not modified** by this project — only the wildcard cert ARN is _read_ for the CloudFront viewer certificate.

---

## Troubleshooting

- **"Wildcard cert not found"** — the `yazan-shop-cert` stack doesn't exist in `us-east-1`. Deploy it once from `yazan-shop/backend/template-cert.yaml`, or change `CERT_STACK_NAME` in `.github/workflows/deploy-prod.yml`.
- **`AWS_DEPLOY_ROLE_ARN_PROD is not set`** — you skipped step 5 of first-time setup. Set the repo variable.
- **CloudFront still serves the old version** — a `/*` invalidation runs after every deploy but can take a couple of minutes. Hard-refresh (Ctrl+F5) if impatient.
- **`Download CV` returns 404** — you haven't placed `public/cv/wael-oudeh-cv.pdf` yet. Drop the file and push.
