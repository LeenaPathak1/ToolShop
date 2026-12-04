# ToolShop Playwright Test Automation

An automated test suite for [Practice Software Testing](https://practicesoftwaretesting.com/), focused on validating the ToolShop storefront through its web UI and API.

## What this project demonstrates

- Browser and API testing with Playwright Test and TypeScript.
- Reusable Page Object Model classes and custom Playwright fixtures.
- API-based authentication for protected customer endpoints.
- UI/API cross-checking when filtering products.
- Network interception to verify the empty-results state.
- HTML test reporting and optional Azure Playwright service configuration.

## Test coverage

### Web (`tests/web`)

- Filter products by tool category and compare the displayed products with the API response.
- Verify that filtering can show the no-products state when the API response is intercepted and replaced with an empty result.
- Select a product, open its details, add it to the cart, and verify the cart contains the item, add billing info, checkout as guest, make payment and place order.

### API (`tests/api`)

- Retrieve a product by ID and validate the response structure.
- Authenticate with the test account and retrieve the authenticated customer's information.


## Tech stack and structure

- **Playwright Test** for browser automation, API requests, fixtures, and assertions.
- **TypeScript** for tests and page objects.
- **Page Object Model** to keep UI locators and actions reusable.
- **dotenv** and **cross-env** for environment-specific configuration.
- **Azure Playwright** integration as an optional remote execution configuration.

```text
fixtures/
  api/                 API authentication fixture
  web/                 Page Object Model fixture
pages/                 Page objects and UI actions
testdata/              Product test data and API response fixture
tests/
  api/                 API tests and authentication setup
  web/                 Storefront UI tests
playwright.config.ts   Local Playwright configuration
playwright.service.config.ts
                       Optional Azure Playwright service configuration
```

## Prerequisites

- Node.js LTS and npm.
- Access to the Practice Software Testing site and a valid test account for authenticated API tests.

Install dependencies and the Chromium browser:

```sh
npm ci
npx playwright install chromium
```

## Configuration

Create a local staging environment file from the example:

```powershell
Copy-Item .env.example .env.staging
```

Or, in Bash:

```sh
cp .env.example .env.staging
```

Set these values in `.env.staging`:

| Variable | Purpose |
| --- | --- |
| `BASE_URL` | Base URL of the web application |
| `API_BASE_URL` | Base URL of the API |
| `CUSTOMER_EMAIL` | Test account email |
| `CUSTOMER_PASSWORD` | Test account password |

The configuration defaults to `.env.staging`; set `TEST_ENV` to use another `.env.<environment>` file. Keep credentials private. `.env` files other than `.env.example` are ignored by Git.

## Run tests

Run the full suite:

```sh
npx playwright test
```

Run only the web regression tests:

```sh
npm run test:staging-regression
```

Run only the API tests:

```sh
npm run test:staging-api
```

Open the HTML report after a run:

```sh
npx playwright show-report
```

## Optional: Azure Playwright service

`playwright.service.config.ts` configures remote execution through Azure Playwright. It uses `DefaultAzureCredential`, so configure Azure credentials and the required Playwright workspace settings for your environment before running:

```sh
npx playwright test --config=playwright.service.config.ts --workers=4
```
