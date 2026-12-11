# Workshop seats (practice)

A very small project used in the "CI/CD foundation and GitHub lab" module. It exists only so
learners can practise carrying one small change through a pull request, automated checks, a test
deployment and an undo.

Everything in it is synthetic: the workshops, the numbers and the bookings are made up.

## What is in it

| File | What it is |
| --- | --- |
| `src/seats.js` | Two small functions: `seatsLeft` and `statusLabel` |
| `test/seats.test.js` | Five tests for those functions |
| `index.html`, `src/page.js` | A page that lists three synthetic workshops and their seat labels |
| `src/latest.js`, `test/latest.test.js` | Loads the newest revision and its page code instead of a browser's cached copy; two separate checks, not among the lesson's five seat tests |
| `build.mjs` | The build check: copies the page into `dist/` and writes the revision shown on the page |

There is nothing to install apart from Node.js (checked on version 24; the lab workflow uses version 22). The project has no dependencies.

## Run it on your own machine (instructor demonstration)

```
npm test
npm run test:latest
npm run build
```

`npm test` runs the lesson's five seat tests with Node's built-in test runner. `npm run test:latest` checks the fresh-loading behaviour separately. `npm run build` creates `dist/`.

## What is deliberately not in it

- No workflow files. Learners add `.github/workflows/ci.yml` in Lab 2 and
  `.github/workflows/deploy.yml` in Lab 4, using the exact text in the lesson steps.
- The label for exactly one free seat reads "1 seats left". Correcting it is the change learners
  make in Lab 1.

## Test bookings

"Book one seat" saves a test booking in the browser you are using, nowhere else. In Lab 5 these
bookings stand in for data: undoing a code change does not remove them. "Clear my test bookings"
removes them.

## Instructor set-up

Publish the contents of this folder as its own GitHub repository and mark it as a template
repository. The steps are in the instructor guide inside the course app. Until an instructor has
done that, no shared practice repository exists.

## Limits

A green check on this project means only that these five tests and the build check succeeded. It
says nothing about whether any other software is correct, safe or fit for real users.
