# Bhuleshwar Namkeen — Marathi E-commerce Demo

## Project structure

```text
Bhuleshwar-Namkeen/
├── index.html
├── style.css
├── script.js
├── vercel.json
├── .gitignore
├── README.md
└── assets/
    ├── logo.jpg
    ├── banana-chips.jpg
    ├── tomato-kurkure.jpg
    ├── aalu-bhujia.jpg
    ├── bhakarwadi.jpg
    ├── chakali.jpg
    ├── chivda.jpg
    └── brand-video.mp4
```

## Deploy on Vercel using Git

1. Extract this ZIP.
2. Upload **all files and the `assets` folder** to the root of your GitHub repository. Do not upload only `index.html`.
3. In Vercel, import that GitHub repository.
4. Framework Preset: **Other**. Build Command: leave empty. Output Directory: `.` (root). Install Command: leave empty.
5. Deploy. If the repository already contains an old deployment, push the new commit and redeploy.

## Why images/video may be missing

The HTML references files using relative paths such as `./assets/chivda.jpg` and `./assets/brand-video.mp4`. Those files must exist in a folder named exactly `assets` at the same repository level as `index.html`. File names are case-sensitive on Vercel/Linux. Keep the complete `assets` folder in Git.

The brand video is configured to autoplay muted, loop, and play inline. Some browsers may wait for a user interaction or data connection before playing; the controls remain available.

## Local preview

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before accepting orders

Set the WhatsApp number in `script.js` (`const phone = ''`) using country code + number, digits only. Add confirmed prices and pack sizes. This is a frontend demo: it does not yet process online payments or store orders in a database.
