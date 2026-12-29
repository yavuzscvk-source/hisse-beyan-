# hisse-beyan

Free tax calculator for individual investors in Türkiye who own foreign stocks.
Türkiye'deki bireysel yatırımcılar için yurt dışı hisse vergisi hesaplayıcısı.

**Live site:** https://hisse-beyan.vercel.app (Turkish)

## What it does

- Imports Interactive Brokers activity statements (CSV); trades from other brokers can be entered by hand
- Matches buys and sells with FIFO, including stock splits
- Converts each trade to Turkish lira with the central bank (TCMB) buying rate
- Applies producer price (Yİ-ÜFE) indexation to the cost when the increase is 10% or more
- Offsets gains and losses within the same year and handles dividends and withholding tax
- Exports the matched lots as CSV

Statements are processed in the browser. They are not sent to a server.

## Use the engine in Node

`engine.js` has no dependencies.

```js
const fs = require('fs');
const Engine = require('./engine.js');

const rates = JSON.parse(fs.readFileSync('rates.json', 'utf8'));
const ppi = JSON.parse(fs.readFileSync('yufe.json', 'utf8'));
const statement = Engine.parseIBKR(fs.readFileSync('statement.csv', 'utf8'), 'statement.csv');

const result = Engine.hesapla(Engine.birlestir([statement]), rates, ppi, {});
console.log(result.eslesmeler); // matched lots
```

Function names and comments are in Turkish: `birlestir` merges statements, `hesapla` calculates.

## Data

| File | Content | Updated |
|---|---|---|
| `rates.json` | Daily TCMB buying rates for 10 currencies since 2015 | Weekdays, by GitHub Actions (`rates.py`) |
| `yufe.json` | Monthly TÜİK domestic producer price index (2003=100) since 2014 | By hand |

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step.

## Status

Early stage. There is no automated test suite yet; it is the next priority.
Bug reports and corrections are welcome in the issues. Please do not post real account statements.

## Disclaimer

This project gives an estimate, not tax advice. Check the result with official sources or a tax adviser before filing.

## License

Code is under the [MIT License](LICENSE). The Schibsted Grotesk font in `font/` is under the SIL Open Font License (`font/OFL.txt`). Exchange rates come from TCMB and index values from TÜİK; their own terms apply to that data.
