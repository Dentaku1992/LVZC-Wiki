# Publiek maken en leren van voorvallen

Een voorval waar andere clubs iets uit kunnen leren, kan de **safety coördinator (super admin)** publiek maken. Het is dan leesbaar voor **alle geregistreerde gebruikers** van alle clubs – zonder persoonsgegevens.

## Voorwaarden

De schakelaar **Publiek** in het blok *Behandeling* is pas bruikbaar als:

- de status **Opgelost** of **Afgesloten** is, én
- het voorval **nagekeken door club** is.

Zolang dat niet zo is, toont de schakelaar wat er nog ontbreekt. Zet iemand later de status terug of schakelt hij *Nagekeken door club* uit, dan vraagt AIR een bevestiging en is het voorval niet langer publiek.

![Afgesloten, nagekeken en publiek](/air/img/beheer-behandeling-afgesloten.png)

## Wat is wel en niet publiek?

| Wel publiek | Niet publiek |
|---|---|
| Referentie, titel, datum en tijdstip, vliegveld | Naam, e-mail en telefoon van de melder |
| Classificatie, status | Clubnaam |
| Type bedrijf, activiteit, subcategorie, soort vlucht | Toestelregistratie |
| Type toestel, eigenaar, type vergunning, letsel | ECCAIRS-gegevens |
| Omschrijving, schade, weer | Foto's, video's en documenten |
| **Genomen safety maatregel** | Admin notities, berichten, wijzigingshistorie |
| IGC-track met stappen (zonder pilootnaam, bestandsnaam of download) | |

::: warning Lees het relaas na vóór je publiceert
AIR verbergt de velden van de melder, maar **niet** wat er in de vrije tekst staat. Staan er in het relaas, de schade of de maatregel namen, registraties of andere herkenbare details? Pas die eerst aan via **Bewerken** (bv. *de leerling*, *de lierist*, *het clubtoestel*).
:::

## Publieke meldingen bekijken

Iedereen met een account vindt in de zijbalk **Publieke meldingen**: een lijst met filters op periode, classificatie en type bedrijf.

![Lijst van publieke meldingen](/air/img/beheer-publieke-lijst.png)

Een publiek voorval ziet er zo uit:

![Een publiek voorval](/air/img/beheer-publiek-voorval.png)

Onderaan kan elke gebruiker een **reactie** plaatsen (met naam, zichtbaar voor alle gebruikers). Reacties verschijnen in het dossier ook in het blok *Publieke reacties*. Wordt een voorval weer niet-publiek, dan blijven de reacties bewaard.

## Periode-PDF voor briefings en nieuwsbrief

Op de pagina **Publieke meldingen** kies je een periode (*Van* / *Tot en met*) en klik je op **Exporteer periode als PDF**: één PDF met alle publieke voorvallen van die periode, ideaal voor een clubbriefing, de nieuwsbrief of een refresher.

Er is ook een deelbare link die **zonder login** werkt (bv. om in een mail of WhatsApp-groep te zetten):

```
https://air.lvzc.be/api/reports/public/pdf?range=last-month
https://air.lvzc.be/api/reports/public/pdf?start=2026-01-01&end=2026-03-31
```

`range=last-month` = de laatste 35 dagen; een periode mag maximaal 366 dagen zijn. De PDF bevat enkel publieke voorvallen, met dezelfde beperkte gegevens.
