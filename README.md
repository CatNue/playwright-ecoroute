# EcoRoute End-to-End Automation (Playwright + TypeScript)

Isolated Playwright suite for **EcoRoute AI** (https://ecorouteai.com), a waste-collection app for
Barangay Talamban, Cebu City. Structure and conventions follow https://github.com/deanbarquio/playwright-automation.

## Setup
```
npm install
npx playwright install chromium
copy .env.example .env    (macOS/Linux: cp)  then add a real test account (username or email)
```
Without credentials, logged-in tests are skipped.

## Run
| Command | What it does |
| --- | --- |
| `npm test` | All tests, headless |
| `npm run test:headed` | Visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open the HTML report |

## Structure
```
tests/e2e/{auth,routes,profile-or-settings,fixtures}/   specs and fixtures
pages/       page objects (locators/actions only, no expect)
utils/       helpers (network failure simulation)
test-data/   users, paths
playwright.config.ts, package.json
```

## Standards
Page Object Model + fixtures, user-facing locators (`getByRole`, `getByPlaceholder`), web-first
assertions only, no hardcoded sleeps, independent tests (fresh context, UI login per test),
screenshot/trace/video retained on failure, HTML report enabled.

## Test Case Matrix
| ID | Title | Module / Feature Area | Priority | Spec File Path |
| --- | --- | --- | --- | --- |
| TC-01 | Login page shows heading, fields and Log In button | Authentication | High | tests/e2e/auth/login.spec.ts |
| TC-02 | Login page shows Barangay Talamban description | Authentication | Low | tests/e2e/auth/login.spec.ts |
| TC-03 | Inputs show placeholder text | Authentication | Low | tests/e2e/auth/login.spec.ts |
| TC-04 | Page title contains EcoRoute | Authentication | Low | tests/e2e/auth/login.spec.ts |
| TC-05 | Password field masks input | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-06 | Show/hide button toggles password | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-07 | Remember me checkbox toggles | Authentication | Low | tests/e2e/auth/login.spec.ts |
| TC-08 | Valid credentials land on welcome page | Authentication | High | tests/e2e/auth/login.spec.ts |
| TC-09 | Wrong password shows invalid message | Authentication | High | tests/e2e/auth/login.spec.ts |
| TC-10 | Unknown username shows invalid message | Authentication | High | tests/e2e/auth/login.spec.ts |
| TC-11 | Empty form does not sign in | Authentication | High | tests/e2e/auth/login.spec.ts |
| TC-12 | Username without password does not sign in | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-13 | Password without username does not sign in | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-14 | Whitespace-only credentials rejected | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-15 | SQL injection text rejected | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-16 | Enter key submits login form | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-17 | Network failure keeps user on login | Authentication | Medium | tests/e2e/auth/login.spec.ts |
| TC-18 | Logged-out visit to /welcome redirects to login | Session | High | tests/e2e/auth/login.spec.ts |
| TC-19 | Welcome heading shown after login | Welcome & Process | High | tests/e2e/routes/welcome-process.spec.ts |
| TC-20 | Welcome shows Barangay Talamban, Cebu City | Welcome & Process | Low | tests/e2e/routes/welcome-process.spec.ts |
| TC-21 | Process lists four steps | Welcome & Process | High | tests/e2e/routes/welcome-process.spec.ts |
| TC-22 | DATA step text | Welcome & Process | Low | tests/e2e/routes/welcome-process.spec.ts |
| TC-23 | PREDICTION step text | Welcome & Process | Low | tests/e2e/routes/welcome-process.spec.ts |
| TC-24 | ROUTE step text | Welcome & Process | Low | tests/e2e/routes/welcome-process.spec.ts |
| TC-25 | COLLECTION step text | Welcome & Process | Low | tests/e2e/routes/welcome-process.spec.ts |
| TC-26 | Get Started visible and enabled | Welcome & Process | High | tests/e2e/routes/welcome-process.spec.ts |
| TC-27 | Get Started leaves welcome page | Welcome & Process | High | tests/e2e/routes/welcome-process.spec.ts |
| TC-28 | Session persists after reload | Session | Medium | tests/e2e/routes/welcome-process.spec.ts |
| TC-29 | Sign up link opens /signup | Account | High | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-30 | Sign-up page shows a form | Account | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-31 | Empty sign-up submit stays on page | Account | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-32 | Sign-up links back to login | Account | Low | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-33 | Forgot password link opens recovery page | Account | High | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-34 | Forgot-password page shows input | Account | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-35 | Empty forgot-password submit stays | Account | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-36 | Forgot-password links back to login | Account | Low | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-37 | Login usable on mobile viewport | Responsive | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-38 | Login usable on desktop viewport | Responsive | Low | tests/e2e/profile-or-settings/account-responsive.spec.ts |
| TC-39 | Welcome Get Started visible on mobile | Responsive | Medium | tests/e2e/profile-or-settings/account-responsive.spec.ts |
