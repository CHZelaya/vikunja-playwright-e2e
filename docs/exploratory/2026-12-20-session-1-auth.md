# Exploratory Session 1 - Vikunja Auth
Date: December 20, 2026 | 75-minute + 15 minute environment fix | Vikunja 2.7.1 (Docker) | Chrome | Windows 11/WSL

## Findings
| # | Type | Finding | Status |
|---|---|---|---|
| 1 | Bug | Registration accepts a whitespace-only password (8 spaces); login with it works | To file (product) |
| 2 | UX | Two different invalid-email messages: client ("Please enter a valid email address.") vs server ("a@b does not validate as an email.") | Note for test plan |
| 3 | Question | Registration reveals "A user with this username already exists" (username enumeration via sign-up) | Common trade-off, likely intended |
| 4 | Env | Host browser can't reach the API with default compose settings | VPEDTS-13 |
| 5 | Positive | Generic "Wrong username or password" for both wrong user and wrong password | Covered |
| 6 | Positive | Login rate-limited after repeated failures (429 Too Many Requests) | Covered |
| 7 | Positive | After logout, back button and pasted URLs redirect to /login | Covered |
| 8 | Insight | Login accepts username or email (two partitions) | Test plan |
| 9 | Needs retest | Duplicate email accepted at 2:25 but rejected at 2:35; likely data wiped by container restart | Retest from clean state |



## Summary 

~ 75 Minutes on Auth (Login and Registration) with Vikunja 2.7.1 (Docker) on Chrome/Windows 11/WSL. (15 minutes spent fixing environment issues with Docker Compose networking).

Happy Paths and basic validation working as expected. 1 product bug found (whitespace-only password accepted).

Not covered: password reset, very long inputs, session expiry.


## Charter
Explore `Login & Registration Page` with `odd inputs, empty fields, wrong passwords and browser manipulation (back button)` to discover `validation, error messages and session handling behaviors`.


## Notes

*1:15*

- TESTED: Opened Vikunja login page and attempted login with empty fields.
  - EXPECTED: Error message about empty fields.
  - OBSERVED: Error message displayed: "Please provide a username/password."
- TESTED: Attempted login with user "`VikunjaUser`" and empty password field.
  - EXPECTED: Error message about empty password field.
  - OBSERVED: Error message displayed: "Please provide a password."
- TESTED: Attempted login with a user "`VikunjaUser`" and password "`P@ssW0rd`" (Unregistered User).
  - EXPECTED: Error message about unregistered user.
  - OBSERVED: Error message displayed: "Wrong username or password."

*1:20*

- TESTED: Registered a new user "`VikunjaUser`" and email "`vikunjauser@example.com`" with password "P@ssW0rd".
  - EXPECTED: Successful registration and redirect to login page.
  - OBSERVED: Successful registration and redirect to User Dashboard.

*1:25*

- TESTED: Logged out and attempted back button as quickly as possible to get back to user dashboard.
  - EXPECTED: Redirect to login page or session expired message.
  - OBSERVED: Redirected to login page (`localhost:3456/login`).
- TESTED: "`VikunjaUser`" in username field, empty password field, and clicked login.
  - EXPECTED: Error message about empty password field.
  - OBSERVED: Error message displayed: "Please provide a password."
- TESTED: "`vikunjauser@example.com`" in username field, empty password field, and clicked login.
  - EXPECTED: Error message about empty password field.
  - OBSERVED: Error message displayed: "Please provide a password."

*1:30*

- TESTED: Attempted login with "`VikunjaUser`" and wrong password "`WrongP@ss`".
  - EXPECTED: Error message about wrong password.
  - OBSERVED: Error message displayed: "Wrong username or password."
- TESTED: Attempted login with "`vikunjauser@example.com`" and wrong password "`WrongP@ss`".
  - EXPECTED: Error message about wrong password.
  - OBSERVED: Error message displayed: "Wrong username or password."
- TESTED: Attempted login with "vikunjauser@example.com" and correct password "`P@ssW0rd`".
  - EXPECTED: Successful login and redirect to user dashboard.
  - OBSERVED: Successful login and redirect to user dashboard.
- TESTED: Logged out and logged in again with "`VikunjaUser`" and correct password "`P@ssW0rd`".
  - EXPECTED: Successful login and redirect to user dashboard.
  - OBSERVED: Successful login and redirect to user dashboard.

*1:30 - 1:45*

- TESTED: Logging back in with the same user after logging out and closing the browser.
  - EXPECTED: Successful login and redirect to user dashboard.
  - OBSERVED: "FAILED TO FETCH" error message displayed.
  - QUESTION: Is this a browser issue or a server issue?
  - BUG: Environment Issue, see VPEDTS-13 Below.

*2:25*

- TESTED: Registered "`VikunjaUser2`" with existing email "`vikunjauser@example.com`"
  - EXPECTED: "email already exists" error
  - OBSERVED: Registration succeeded
  - NOTE: Likely invalid. The container was restarted for VPEDTS-13 before this,
    and tmpfs wiped the original user. Retest from a clean state.

- TESTED: Logged in with correct credentials, and then logged out. Attempted to copy paste the URL from the dashboard and hit enter (http://localhost:3456/tasks/by/upcoming).
  - EXPECTED: Redirect to login page or session expired message.
  - OBSERVED: Redirected to login page (`localhost:3456/login`).
- TESTED: Registering with an existing username "`VikunjaUser`" and email "`vikunjauser@example.com`".
  - EXPECTED: Error message about existing username and email.
  - OBSERVED: Error message displayed: "A user with this username already exists."
  - QUESTION: Is there a separate error message for existing email? Is it intended behaviour to confirm a user exists with that username?

- TESTED: Attempted to register with "`VikunjaUser`" and invalid email "`a@b`".
  - EXPECTED: Error message about invalid email.
  - OBSERVED: Error message displayed: "a@b does not validate as an email."
- TESTED: Attempted to register with "`VikunjaUser`" and invalid email "`vikunjauserexample.com`".
  - EXPECTED: Error message about invalid email.
  - OBSERVED: Error message displayed: "Please enter a valid email address."

*2:35*

- TESTED: Attempted to register with "`VikunjaUser3  `" and valid email and password.
  - EXPECTED: Whitespace will be trimmed and successful registration followed by redirect to dashboard.
  - OBSERVED: Error message: "The username must not contain spaces".
  - NOTE: This is the preferred behaviour to prevent whitespace in usernames.
- TESTED: Attempted to register with "`VikunjaUser3`" and valid email and password of 8 spaces.
  - EXPECTED: Error message about password length or password validity.
  - OBSERVED: Error message displayed: "A user with this email address already exists."
  - QUESTION: Did I not already make two users with the same email address? Did I enter a different email address?

*2:40*

- TESTED: Attempted to register with "`VikunjaUser3`" and valid email "`vikunjauser3@example.com`" and password of 8 spaces.
  - EXPECTED: Error message about password length or password validity.
  - OBSERVED: Successfully registered with a password of eight spaces.
  - NOTE: This is not the preferred behaviour as it allows users to register with a password that is not secure.

*2:45*

- TESTED: Attempted to log in with VikunjaUser3 and password of 8 spaces.
  - EXPECTED: Successful login and redirect to user dashboard.
  - OBSERVED: Successful login and redirect to user dashboard.
  - NOTE: This is not the preferred behaviour as it allows users to log in with a password that is not secure.
- TESTED: Attempted to register with "`VikunjaUser4`" and valid email "`vikunjauser4@example.com`" and password of 7 spaces.
  - EXPECTED: Error message about password length or password validity.
  - OBSERVED: Error message: "Password must have at least 8 characters."
- TESTED: Attempted to register with "`VikunjaUser4`" and valid email "`vikunjauser4@example.com`" and password of 7 spaces + 1 character.
  - EXPECTED: Successful account creation and redirect to dashboard.
  - OBSERVED: Successful account creation and redirect to dashboard.
  - NOTE: Spaces count towards the password length.
- TESTED: Attempted to log in with "`VikunjaUser4`" and password of 7 spaces + 1 character.
  - EXPECTED: Successful login and redirect to user dashboard.
  - OBSERVED: Successful login and redirect to user dashboard.
- TESTED: Attempted to log in with "`VikunjaUser`" and wrong password repeatedly.
  - EXPECTED: Error message about wrong password and account lockout after a certain number of attempts.
  - OBSERVED: Error message displayed: "Wrong username or password." followed by "Too Many Requests". Console codes are 403 and 429.

## Environment Bug
[Jira Ticket VPEDTS-13](https://chzelaya1201.atlassian.net/browse/VPEDTS-13?atlOrigin=eyJpIjoiNmZiMzhiZWRmNzY2NGJjZWI1ZTIyZDAxZmQ2MmQxMzMiLCJwIjoiaiJ9)


Refreshing the page results in the browser displaying a "FAILED TO FETCH" error message for everything, including the login and registration pages. The issue persists in an incognito window and after clearing the cache. The issue persists even after restarting the docker container.

The console is displaying a `net::ERR_NAME_NOT_RESOLVED` error message, indicating that the browser is unable to resolve the hostname for the Vikunja server. This suggests a potential DNS resolution issue or misconfiguration in the Docker network settings.

My guess is a cached hostname (`localhost:3456`) on the browser was in play and being used to run Vikunja correctly; upon refresh the browser was using the `vikunja:3456` hostname which is not resolvable in the browser.

## The Fix
Console logs indicate that the issue is the address `vikunja:3456` is not resolving in the browser as it's the address for the test suite to run correctly in the docker container. The fix is to use `localhost:3456` in the browser. 

Running the command `VIKUNJA_PUBLICURL=http://localhost:3456 docker-compose up -d vikunja` will fix the issue and allow the browser to resolve the hostname correctly.