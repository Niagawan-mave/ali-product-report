# Level 4 · Observe: look at the real page

Tests can pass while the page is broken. Only looking proves it.

Run `npm start` in a second terminal, and open http://localhost:3000.

Check with your own eyes:

- Every part of "What Ali needs" is on the page.
- Every amount looks like `RM 1,234.50`. No `NaN`, no `undefined`, no empty table.
- The longest bar in the top 5 is the product with the highest sales.
- The numbers on the page are the same as in your tests.

Something wrong? Tell Claude exactly what you see:

> On the page, I see <what you see>. I expected <what you expected>. Find out why, then fix it. Don't change the tests.

If Claude has a browser tool (for example Claude in Chrome), it can look too:

> Open http://localhost:3000, take a screenshot, and check it against "Done when" in the README. Tell me what's wrong before you change anything.
