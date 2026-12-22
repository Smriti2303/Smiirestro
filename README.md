# Restaurant order studio

[**Launch interactive workbench**](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant) · [Original code](https://github.com/Smriti2303/Smiirestro/tree/main) · [Portfolio](https://smriti2303.github.io/smriti-portfolio/)

## What it does

Category and price filters, basket quantities, calculated sample receipt and CSV export.

**Scope:** No real orders/payments.

## Visual preview

[![Actual tested application interface](https://raw.githubusercontent.com/Smriti2303/smriti-portfolio/main/demos/lab/screenshots/restaurant.jpg)](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant)

Screenshot captured by the portfolio browser test workflow. Select it to launch the workbench.

## Run locally

No installation is needed for the browser workbench. From the repository root, run:

```bash
python -m http.server 8080
```

Open `http://localhost:8080/workbench/`. Reset sample restores the original fixtures. Toggle Theme to switch light/dark appearance. CSV exports neutralize spreadsheet formula prefixes.

```bash
node --test workbench/test.cjs
```

The tests cover shared data-processing functions. Responsive, interactive checks run in the [portfolio repository](https://github.com/Smriti2303/smriti-portfolio/actions).



## Interactive acceptance walkthrough

[Open the live workbench](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant) · [Run the portfolio's live QA checks](https://smriti2303.github.io/smriti-portfolio/qa/index.html)

Create a dine-in or takeaway order, adjust quantities, apply a valid discount, view the itemized sample receipt, and export session order history.

The browser workbench uses synthetic data and simulates the listed workflows; it does not connect to production services or perform real transactions. Run `node --test workbench/test.cjs` to verify the shared local data-processing engine.
