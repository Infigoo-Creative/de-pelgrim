# De Pelgrim — projectwebsite

Statische website (puur HTML/CSS/JS, geen build-stap nodig) voor het nieuwbouwproject De Pelgrim in Leerdam.

## Lokaal bekijken
Open `index.html` direct in je browser, of start een simpel lokaal servertje:

```
python3 -m http.server 8000
```
en ga naar `http://localhost:8000`.

## Live zetten via GitHub Pages
1. Maak op github.com een nieuwe (lege) repository, bijv. `de-pelgrim`.
2. Koppel deze map aan die repository en push:
   ```
   git remote add origin https://github.com/<jouw-gebruikersnaam>/de-pelgrim.git
   git branch -M main
   git push -u origin main
   ```
3. Ga in de repository naar **Settings → Pages**, kies branch `main` en map `/ (root)`.
4. Na een minuut staat de site live op `https://<jouw-gebruikersnaam>.github.io/de-pelgrim/`.
5. Wil je een eigen domeinnaam? Voeg die toe bij Settings → Pages → Custom domain.

## Mappenstructuur
- `index.html` — de pagina
- `css/style.css` — alle styling
- `js/main.js` — interactie (hero-slider, scroll-animaties, menu, galerij, formulier)
- `images/` — huidige (placeholder) beelden, makkelijk te vervangen door definitieve beelden met dezelfde bestandsnaam
- `downloads/` — hier komen de definitieve PDF's (brochure, verkooptekeningen, technische omschrijving)

## Nog te doen
- Definitieve interieurimpressies per appartementtype (nu gebruiken alle types dezelfde foto met een kleurtint).
- Echte downloads in `downloads/` plaatsen.
- Inschrijfformulier koppelen aan een echte backend (bijv. Formspree, Netlify Forms, of een eigen script) zodat inschrijvingen ergens binnenkomen — nu is het een front-end demo.
- Eventuele extra pagina's (bijv. losse pagina per type, nieuwsupdates) toevoegen als losse `.html`-bestanden.
