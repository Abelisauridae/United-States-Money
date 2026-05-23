# United States Money Atlas

A static, GitHub-ready educational atlas of United States money from the
Revolutionary War through 2026.

The atlas covers:

- Revolutionary-era Continental Currency and colonial/state paper context
- Foreign coin legal tender and the Spanish milled dollar
- Federal coinage from the 1792 Mint Act through current 2026 programs
- Civil War Demand Notes, United States Notes, Fractional Currency, and Treasury issues
- National Bank Notes, Gold Certificates, Silver Certificates, Treasury/Coin Notes
- Federal Reserve Notes, Federal Reserve Bank Notes, emergency WWII issues
- High-denomination notes: $500, $1,000, $5,000, $10,000, and the $100,000 Gold Certificate
- Current 2026 note and coin snapshots, bullion coins, commemoratives, and Semiquincentennial coins

## Run Locally

This is a no-build static site.

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080/
```

You can also upload the folder directly to a GitHub repository and enable
GitHub Pages from the repository root.

## Project Structure

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   └── money-data.js
├── README.md
├── LICENSE
└── .gitignore
```

## Data Model

All atlas entries live in `data/money-data.js`. Each entry includes:

- `title`, `years`, `start`, `end`
- `era`, `type`, `status`, `legalStatus`
- `issuer`, `denominations`, `summary`
- optional `image` with remote official image URL, alt text, and credit
- `sourceIds` pointing to the source ledger in the same file
- `tags` for search

The site intentionally groups money by form, system, or denomination family.
It does not attempt every plate variety, signature combination, seal change,
mint mark, year-date, or commemorative reverse.

## Source and Image Notes

Primary sources include the U.S. Code, U.S. Currency Education Program,
Bureau of Engraving and Printing, Federal Reserve, and United States Mint.
Images are linked remotely to official source pages whenever possible. Entries
without a dependable embeddable official image use local generated atlas
illustrations so the GitHub Pages site never shows broken or clipped picture
fallbacks.

Important image-use reminder: U.S. currency image reproduction is regulated.
This project displays reduced educational web thumbnails. Do not use this repo
as guidance for printing, merchandise, advertising, or other reproductions of
currency images. Check the current rules from the U.S. Currency Education
Program, BEP, Treasury, and Secret Service before reusing images.

## GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder.
3. In the repository settings, enable Pages from the root of the default branch.
4. Visit the GitHub Pages URL after deployment finishes.

## License

Code and original text in this repository are released under the MIT License.
External images remain governed by their source agencies and any applicable
currency-image reproduction rules.
