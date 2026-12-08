# Level 3 · Test: write the test before the code

The tests are Ali's needs, written so a machine can check them. Write them first, so Claude can't bend them to fit its code.

Step 1, the tests:

> Write tests in test/report.test.js for every rule in "What Ali needs" in the README, with node:test. Use a few sample lines in each test, not the whole CSV, so I can work out the right answer by hand. Don't write src/report.js yet. Run npm test and show me that the new tests fail.

Read each test, and work out one expected number on paper. Then commit the tests.

Step 2, the code:

> Now write src/report.js so the tests pass. Don't change the tests. Run npm test after every change.

Check:

- `git diff test/` must be empty after step 2. If Claude changed a test to make it pass, reject it.
- All tests pass? Good, but you're not done: see Level 4.
