# Етно Македонија

Static website (single page, hash routing — e.g. `index.html#recept-kachamak`).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/#recept-kachamak

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/` — the recipe is at `…/#recept-kachamak`.

## Structure

- `index.html` — the whole site (HTML, CSS, JS)
- `assets/img/`, `assets/audio/` — images and pronunciation audio
- `img/rec/` — recipe photos (add: kachamak.jpg, babina-chorba.jpg, pashino-kofte.jpg, prilepski-shirden.jpg, shtipska-pastrmajlija.jpg, tavche-gravche.jpg, turli-tava.jpg, zelnik.jpg — credits are in `index.html`, Wikimedia Commons, CC BY-SA 4.0)
- `img/int/` — interview photos (kitanoski.jpg, kitanoski-wide.jpg)

## Not working on GitHub Pages

GitHub Pages only serves static files, so these need a separate backend:

- `api/*.php` — newsletter signup, contact form, event submit/list, error reports
- `dict/*.json` — dictionary data (not included in the source page)
