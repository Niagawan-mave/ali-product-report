# Ali's product analysis report

A practice repository for Niagawan interns. All the data in it is made up.

## The story

It's Friday, 5pm. Ali runs a shop: he sells drinks, groceries and fresh food, and delivers to offices. He asks for a **product analysis report for November, as a web page**. He meets his supplier on Monday morning.

His till exported November's sales to `data/sales.csv`. Build the report from that file.

You have **2 hours**. There's no right or wrong: show your lead what you finish.

## What Ali needs

1. **Month summary**
   - Gross sales: the total of every sales line.
   - Refunds: the total of every refund line, shown as a positive amount. A refund is a line with a negative quantity.
   - Net sales: gross sales minus refunds.
   - Receipts: how many different receipts have sales lines.
2. **Sales by product**: for each product, the quantity sold and the net sales, both after refunds (10 sold and 1 refunded shows 9). Highest net sales first.
3. **Top 5 products** by net sales, as a bar chart. Plain HTML and CSS bars are fine.
4. **Sales by category**: the net sales of each category, and its share of all net sales in %, with one decimal.
5. **November only**: the export also has a few lines from 1 December. Leave them out.

Ali added three more wishes in a hurry, and some details are missing. **Don't guess.** Find out what's unclear, and ask your lead, who answers for Ali.

6. **Order list for December**: what to order from his supplier, based on what sold in November.
7. **Week by week**: net sales for each week of November.
8. **Spend per visit**: how much a customer spends on one visit, on average.

Short on time? Do them in order, starting with 1.

Show every amount as RM with 2 decimals and a thousands separator, for example `RM 1,234.50`.

## Done when

- `npm test` passes, with a test for every rule above.
- After `npm start`, http://localhost:3000 shows the report.
- The numbers on the page are the same as in your tests.
- What you asked Ali, and his answers, are written down in `NOTES.md`.

## The data

`data/sales.csv` has one line per item sold.

| Column | Example | Meaning |
| --- | --- | --- |
| `date` | `07/11/2026` | The day, as DD/MM/YYYY |
| `receipt_no` | `R0012` | The receipt the line is on (refunds are on `RF…` receipts) |
| `product` | `Rice 10kg` | What was sold |
| `category` | `Groceries` | Drinks, Groceries, Fresh or Services |
| `quantity` | `2` | How many; vegetables are sold by weight (`0.75` kg). Negative for a refund |
| `unit_price` | `32.00` | The price of one, in RM. A line's amount is quantity × unit_price |

## How to start

You need Git and Node.js 20 or later (check with `node -v`). There's nothing to install with npm.

```
git clone https://github.com/Niagawan-mave/ali-product-report.git
cd ali-product-report
claude
```

- `npm test` runs the tests in `test/` with Node's built-in test runner.
- `npm start` serves this folder at http://localhost:3000. Run it in a second terminal.

## Rules

- Plain HTML, CSS and JavaScript: no frameworks and no npm packages.
- Put the calculations in `src/report.js` as plain functions, so they can be tested.
- Never change `data/sales.csv`.
- Commit after every step that works.
