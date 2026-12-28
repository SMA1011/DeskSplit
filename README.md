# DeskSplit

Calculate recruiter commissions, compare two offers and agree on a partner split. Run the free calculator offline without creating an account.

[**Download DeskSplit (ZIP)**](https://desksplit.dapperspice4097.chatgpt.site/api/github-zip) · [Try DeskSplit online](https://desksplit.dapperspice4097.chatgpt.site/?src=github) · [See the Agency Kit demo](https://desksplit.dapperspice4097.chatgpt.site/agency?src=github&sample=10#demo)

## Run the app

1. Download the ZIP above or choose **Code → Download ZIP** on GitHub.
2. Extract the ZIP.
3. Open **index.html** in a modern desktop browser. No server or installation is needed. You can keep this single HTML file and run it offline.

![DeskSplit showing a $1,050 recruiter commission and the partner split](preview.png)

## Try a split placement

Use the example salary of $100,000, a placement fee of 15%, a partner share of 30% and a recruiter commission of 10%. Select **Compare commission bases**.

| Commission basis | Calculation | Recruiter earns |
| --- | --- | ---: |
| Full fee | $15,000 × 10% | $1,500 |
| After the partner split | ($15,000 − $4,500) × 10% | $1,050 |

The difference is **$450 per placement**. The goal planner shows how many placements you need for a monthly target. The partner worksheet lets you print fee splits and responsibilities without disclosing salary or internal commission rates. The guide includes a downloadable practice exercise with an answer key.

## Privacy and scope

The download button above goes through DeskSplit to GitHub. DeskSplit counts download link activations by day without storing visitor identifiers. Use **Code → Download ZIP** to go directly through GitHub.

The offline calculator runs locally with no tracking. Copy or print results before leaving a tool. Deal links include the numbers you enter and can appear in browser history. Share only with people you trust. Shared links open the hosted calculator. The online video and Agency Kit demo also require internet access.

Changing the currency changes the label without converting amounts. Estimates exclude taxes and operating costs. Check your agreement for the applicable commission basis.

This free download does not include the separate paid Agency Kit, payment processing or customer records.

## Development

Use Node.js 22.13 or later. From the extracted project directory run the following commands.

```sh
npm ci
npm test
npm run build
```

The build creates a self-contained index.html, including the fonts and exercise. The tests cover percentage and flat fees, rounding, invalid inputs, goal calculations and worksheet transfers.

## Use

You may download and use the free DeskSplit calculator for personal or business calculations. Bundled dependencies and fonts retain their respective licenses in [third-party notices](THIRD-PARTY-NOTICES.txt).
