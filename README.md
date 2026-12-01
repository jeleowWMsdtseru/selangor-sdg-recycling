# Selangor SDG and recycling map

Eighteen measures across 13 UN goals by district, recycling by council, the tonnes needed to reach the 30% target, and proposed metrics for the gaps.

![Selangor SDG and recycling map](docs/preview.webp)

[Live demo](https://www.aitraining2u.com/selangor/sdg-recycling) · [Deployment guide with screenshots, EN/BM](https://www.aitraining2u.com/selangor/deploy) · [All Selangor exercises](https://www.aitraining2u.com/selangor)

> Independent analysis of public records, not an official state, DOSM or United Nations document. **Official recycling figures conflict** (7.84% to 34.2%), and the page shows where instead of merging them. The estimated rates and the target slider are planning estimates, and targets marked “proposed” are ours.

## Deploy

Anyone can copy this repository. It is plain HTML, CSS and JavaScript: there is nothing to build.

### Option 1: GitHub Pages (browser only)

1. Sign in to GitHub. Click **Use this template**, then **Create a new repository**.

   ![The Use this template menu](docs/steps/1-template.webp)

2. Choose your council's account, give it a name and set it to **Public** (Pages needs a paid plan for private repositories). Click **Create repository**.

   ![The form for the new repository](docs/steps/2-create.webp)

3. In your new repository open **Settings**, then **Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.

   ![Pages settings with main and root chosen](docs/steps/3-pages.webp)

5. Wait a minute or two and refresh. Your address is shown at the top, in the form `https://YOUR-ACCOUNT.github.io/YOUR-REPOSITORY/`.

### Option 2: Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/jeleowWMsdtseru/selangor-sdg-recycling)

Sign in, follow the prompts to name your copy, and deploy it. Leave the build settings as they are. Vercel's free plan is for personal, non-commercial use, so check its terms or use a paid plan for council work.

### Option 3: your own server

![The Code menu with the clone address and Download ZIP](docs/steps/5-clone.webp)

```bash
git clone https://github.com/jeleowWMsdtseru/selangor-sdg-recycling.git
```

Copy the folder to any web server (IIS, Apache or Nginx). To try it on your own computer first:

```bash
cd selangor-sdg-recycling
```

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Change it for your council

| File | What it holds |
| --- | --- |
| `data.js` | `window.SDG`: `D` district names; `M` measures (`goal`, `ind` indicator, `name`, `unit`, `year`, `v` value by district, `state` Selangor figure, `bad` is `hi` or `lo` for the worse direction, `src`, `py`/`pv` previous year, `note`); `C` councils with recycling tonnes (`t24`, `t25`, `q26`, and `mr`/`mc` recycled and collected for 2021 to 2023); `pop` population; `pts` recycling points; `ew` e-waste points; `geo` district shapes. |
| `app.js` | `SRC` and `SL` hold the source links, `LP` the label positions, `PM` and `GM` the proposed metrics, and `MINR` the smallest colour range for near-equal measures. |
| `index.html` | The wording, including the recycling-rate comparison, which is typed by hand. |
| `selangor-sdg-district-data.csv` and `selangor-council-recycling.csv` | The same figures for download. |
| `i18n/sdg.js` | Malay text. The English on the left must match the page. In Malay, run `SelangorLang.missing()` in the browser console to list text without a translation. |

Before you publish:

- Replace the AITraining2U logo and contact email with your own. The logo is a trademark and is not covered by the licence.
- Check every figure, rate and phone number.
- Search engines are told not to index the page. When you are ready, remove the `robots` line in `index.html` and the header in `vercel.json`.

## Ringkasan Bahasa Melayu

1. Klik **Use this template**, kemudian **Create a new repository**. Pilih akaun PBT anda dan tetapkan sebagai **Public**.
2. Buka **Settings**, kemudian **Pages**. Pilih **Deploy from a branch**, **main** dan **/ (root)**, dan klik **Save**.
3. Tunggu satu hingga dua minit. Alamat laman anda dipaparkan di bahagian atas.

Panduan penuh dengan tangkapan skrin: [www.aitraining2u.com/selangor/deploy](https://www.aitraining2u.com/selangor/deploy?lang=ms)

## Licence

Code: [PolyForm Noncommercial 1.0.0](LICENSE.md). Government bodies, schools, charities and individuals may use, change and deploy it. Commercial use needs permission: hi@aitraining2u.com. Keep the `NOTICE` file.

Third-party data and content keep their own terms:

- District figures: Department of Statistics Malaysia open data and the Selangor SDG report 2023; Royal Malaysia Police through data.gov.my. Check the terms on each site.
- Tree cover loss: Global Forest Watch (University of Maryland and partners).
- Council recycling: Selangor State Assembly written answers, linked in the page. Recycling centres: OpenStreetMap, KDEB Waste Management and one State Assembly answer.
- The United Nations has not approved this content, and it does not reflect its views.
- Map data and street tiles: OpenStreetMap contributors, ODbL. Keep the attribution. The tiles come from the free openstreetmap.org service, which is for light use: choose a paid tile provider or your own GIS tiles before heavy public use.

An independent proof of concept by AITraining2U. Not an official government service. Provided as is, without warranty.
