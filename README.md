# Vikunja/Playwright End to End Tests

End-to-End Playwright suite for Vikunja, running in a disposable Docker Compose environment.

***This is an unofficial test suite independent of the official Vikunja Project***

## Quick Start
**Prerequisites:** Docker and Docker Compose installed on your machine.

Clone this repository and run the following command to start Vikunja, it will run a health check, run the tests once Vikunja is ready and exit with a pass/fail code. Test results will be saved on the host machine.

``` bash
docker compose up --build --exit-code-from tests
echo "Test results saved in ./playwright-report"

# Runs the report in your browser
pnpm playwright show-report
```

## Optional

If you would like to keep the Vikunja container running after the tests have completed, you can run the following command:

``` bash
docker compose up --build
```

The tests will run once Vikunja is ready, and the container will remain running after the tests have completed. You can then access Vikunja at http://localhost:3456.


## Status
- Actively being developed.

## Goal
One command (`docker compose up`) starts Vikunja, runs a health check, runs the tests once Vikunja is ready and exits with a pass/fail code. Saves test results on host machine.
