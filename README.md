# Portfolio — Rudy Devroey (Bouwkundig Tekenen · HOGENT)

Een persoonlijk, minimalistisch en interactief studentenportfolio opgebouwd rond eigen tekenwerk, BIM-modellen, renders en originele PDF-plannen.

## Mapstructuur

```text
portfolio-rudy-devroey/
├── index.html          # Hoofdpagina van het portfolio
├── styles.css          # Architecturale vormgeving, tekenbord-weergave & A4 print-stijl
├── data.js             # Alle teksten, projectdossiers, vaardigheden & contactgegevens
├── app.js              # Interactieve plannengalerij, zoom-lightbox, filters & PDF-lijst
├── docs/               # Originele PDF-plannen en hoge-resolutie render (19 bestanden)
│   ├── parkeergarage/
│   ├── zwalm-normenboek/
│   ├── detailtekenen/
│   └── brandweerplan/
├── previews/           # Haarscherpe voorbeeldafbeeldingen gerenderd uit de PDF-plannen
└── README.md           # Deze handleiding
```

## Direct openen

Dubbelklik op `index.html` om je portfolio direct in de browser te openen (werkt volledig zonder internet of server).

## Snel personaliseren

1. Open `data.js`.
2. Vul onderaan bij `contact` je echte **e-mailadres**, **telefoonnummer** (of laat leeg `""`) en eventueel je **LinkedIn-URL** in.
3. Pas bovenaan onder `profile` eventueel je bio, regio of beschikbaarheid aan (bijv. concrete stageperiode).
4. Sla `data.js` op en ververs de browser (`F5`).

## Extra projecten toevoegen

1. Plaats je nieuwe PDF's of renders in een nieuwe submap onder `docs/`.
2. Zet een voorbeeldafbeelding (JPG/PNG) in `previews/`.
3. Kopieer een projectblok in `data.js` onder `projects` en vul titel, schaal, beschrijving, `gallery` en `documents` in.

## Gratis online delen (bijv. bij een stage-aanvraag)

- **Netlify Drop:** Sleep de volledige map `portfolio-rudy-devroey` naar [app.netlify.com/drop](https://app.netlify.com/drop) om direct een eigen link te krijgen.
- **GitHub Pages:** Upload de map naar een GitHub-repository en schakel GitHub Pages in.
