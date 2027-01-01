# Vikunja/Playwright End to End Tests
[![Playwright Tests](https://github.com/CHZelaya/vikunja-playwright-e2e/actions/workflows/playwright.yaml/badge.svg)](https://github.com/CHZelaya/vikunja-playwright-e2e/actions/workflows/playwright.yaml)

End-to-end tests for Vikunja, an open-source task manager, using Playwright + TypeScript against the official Docker image, in a disposable Compose environment and on every push via GitHub Actions.

***This is an unofficial test suite independent of the official Vikunja Project***

## Quick Start

**Prerequisites** 
- Docker and Docker Compose installed on your machine.
- (OPTIONAL) Node.js + pnpm installed on your machine (for running the Playwright report).

<br>

Clone this repository

```bash
git clone https://github.com/CHZelaya/vikunja-playwright-e2e.git && cd vikunja-playwright-e2e
```

Run the following command to start Vikunja, it will run a health check, run the tests once Vikunja is ready and exit with a pass/fail code. Test results will be saved on the host machine.

``` bash
docker compose up --build --exit-code-from tests
```
 
Shows the report in your browser

``` bash
pnpm install
pnpm playwright show-report
```

If you would still like to view the report after the tests have completed, without installing Node.js + pnpm, you can open the report in your browser by opening the `playwright-report/index.html` file.

## How it works

- The `compose.yaml` file defines two services: `vikunja` and `tests`. The `vikunja` service runs the official Vikunja Docker image, while the `tests` service runs the Playwright tests against the running Vikunja instance.
- The `tests` service waits for the `vikunja` service to be healthy before running the tests. Once the tests have completed, the `tests` service exits with a pass/fail code, and the `vikunja` service is stopped.
- `tmpfs` is used for the `vikunja` service for a clean slate on every run. 
- `BASE_URL` is set so that the tests run locally and in CI/CD pipelines without needing to change the code.
- Upon completion of the tests, a report is generated in the `playwright-report` directory on the host machine.

## Optional

If you would like to keep the Vikunja container running after the tests have completed, you can run the following command:

``` bash
VIKUNJA_PUBLICURL=http://localhost:3456 docker compose up -d vikunja
```

The tests will run once Vikunja is ready, and the container will remain running after the tests have completed. You can then access Vikunja at http://localhost:3456.


## Status
- Actively being developed.

