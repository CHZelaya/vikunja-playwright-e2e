
## Introduction

In this test plan we are focusing on the login and functionality of Vikunja. Using the document `/exploratory/2026-12-20-session-1-auth.md` as a reference.

## In Scope

- Login Happy Path
- Registration Happy Path
- Registration Error cases
- All Login Error cases

## Out of Scope
- Any actions passed registration and login (creating Vikunja tasks, updating profile)

## Environment + Tools
- Pinned image (vikunja/vikunjua:2.7.1) in Docker Compose locally
- Github Actions CI in source control

## Assumptions 
- System under test is ready to be used. 
- Code changes are on the dev systems.

## Risks
- Assumes Vikunja passes its healthcheck before tests start.
- Tests share one Vikunja instance, parallel tests that re-use usernames collide. 
- Rate limiting failed logins can break unreleted tests. 
- Upgrading image version can change UI and break locators.


## Tests

- AUTH-01 Login with valid username -> land on home page
- AUTH-02 Login with valid email -> land on home page
- AUTH-03 Login, wrong password -> generic error, no specific field hint.
- REG-01 Register with valid username/email/password -> register and land on home page
- REG-02 Register, invalid email format -> email error
- REG-03 Register, password 7 chars -> "at least 8 characters"
- REG-04 Register, 8 chars -> accepted, redirect to home page. 
- REG-05 Register, password 8 spaces -> Should be rejected, but accepted and redirected to home page (BUG, test.fail)
- LOGOUT-01 Logout -> redirect to /login