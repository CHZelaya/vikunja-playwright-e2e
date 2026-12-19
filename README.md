# Vikunja/Playwright End to End Tests

End-to-End Playwright suite for Vikunja, running in a disposable Docker Compose environment.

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

# Runs the report in your browser 
# Uncomment the following line if you have Node.js + pnpm installed on your machine

# pnpm playwright show-report
```
If you would still like to view the report after the tests have completed, without installing Node.js + pnpm, you can open the report in your browser by opening the `playwright-report/index.html` file.


## Optional

If you would like to keep the Vikunja container running after the tests have completed, you can run the following command:

``` bash
docker compose up --build
```

The tests will run once Vikunja is ready, and the container will remain running after the tests have completed. You can then access Vikunja at http://localhost:3456.


## Status
- Actively being developed.

## Goal

The goal of this project was to challenge myself to better learn Playwright, and to create an environment that allows me (or anyone) to easily run end-to-end tests against a running instance of Vikunja.

In achieving this goal, it proves that this testing environment can be used to test any web application that can be run in a Docker container, and is not limited to Vikunja.
