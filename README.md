# LVZC Wiki

Kennisbank van de Liga van Vlaamse Zweefvliegclubs vzw, gebouwd met [VitePress](https://vitepress.dev) en gepubliceerd via GitHub Pages.

## Structuur

| Map | Inhoud |
|---|---|
| `docs/index.md` | Startpagina |
| `docs/dto/` | DTO BE.DTO.130: overzicht en formulierenpagina |
| `docs/dto/handboek/` | Online versie van het DTO-organisatiehandboek (OHB v.05), één pagina per hoofdstuk |
| `docs/dto/procedures/` | Online versie van Bijlage 1 – Overzicht opleiding: Aanmelding – Procedures – Documenten |
| `docs/zweefapp/` | ZweefApp (in opbouw) |
| `docs/air/` | AIR – Accident & Incident Reporting: gids *Melden* (`melden/`) en gids *Beheer & afhandeling* (`beheer/`); screenshots in `docs/public/air/img/` (fictieve testdata) |
| `docs/dashboard/` | LVZC Admin-dashboard (secretariaat); screenshots in `docs/public/dashboard/img/` (fictieve testdata, alle inhoud vervaagd) |
| `docs/public/dto/handboek/` | Officiële PDF's van het OHB en Bijlage 1 |
| `docs/public/dto/formulieren/` | Alle LVZC-DTO-formulieren als PDF, bestandsnaam = formuliercode (bv. `Form.DTO-F.301-08.pdf`) |
| `docs/.vitepress/config.js` | Navigatie en zijbalk |

## Een formulier bijwerken

1. Vervang of voeg de PDF toe in `docs/public/dto/formulieren/` met de formuliercode als bestandsnaam.
2. Pas bij een nieuwe code de links aan in `docs/dto/formulieren.md` en in de betrokken procedurepagina.

## Lokaal bekijken

```bash
npm ci
npm run docs:dev
```

Paragraafnummers (§) in de wiki volgen die van de officiële PDF's; bij een verschil primeert de ondertekende PDF.
