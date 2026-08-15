# sapdemo

SAP Cloud Application Programming Model (CAP) project on Node.js, ready to run locally and deploy to SAP BTP, Cloud Foundry.

The domain model currently holds the CAP *bookshop* sample (Books, Authors, Genres) as a placeholder — replace `db/schema.cds`, `srv/*` and `app/*` with the real domain.

## Layout

| Folder / file | Purpose |
|---|---|
| `db/` | domain model (`schema.cds`) and sample data (`db/data/*.csv`) |
| `srv/` | service definitions (`*.cds`) and custom logic (`*.js`) |
| `app/` | Fiori Elements UIs (`browse`, `admin-books`, `admin-authors`, `genres`) and the approuter |
| `test/` | Node tests and `.http` request files |
| `mta.yaml`, `xs-security.json` | Cloud Foundry deployment descriptor and XSUAA config |
| `.github/workflows/` | CI (lint, test, build) and CF deployment |

## Prerequisites

- Node.js 22+
- `npm i -g @sap/cds-dk`
- For deployment: Cloud Foundry CLI with the MultiApps plugin, and access to a BTP subaccount with HANA Cloud and XSUAA entitlements

## Local development

```sh
npm install
npm run watch     # cds watch — serves on http://localhost:4004 with an in-memory SQLite DB
npm test          # service tests
npm run lint
```

Services are served at `/odata/v4/catalog` (read-only catalog) and `/odata/v4/admin` (admin, requires the `admin` role). With mocked auth, log in as `alice` (admin) — see `srv/access-control.cds`.

## Deploy to SAP BTP (Cloud Foundry)

```sh
cf login -a <api-endpoint>
npm run build          # cds build --production
cds up                 # or: mbt build && cf deploy mta_archives/*.mtar
```

This creates the Node.js service module, the HDI container deployer for HANA Cloud, an XSUAA instance and the approuter, as defined in `mta.yaml`.

CI deployment is available via the manually triggered `Cloud Foundry` workflow; it needs the repository variables `CF_API`, `CF_ORG`, `CF_SPACE`, `CF_USERNAME` and the secret `CF_PASSWORD`.

## Learn more

<https://cap.cloud.sap>
