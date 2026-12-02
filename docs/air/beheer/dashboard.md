# Dashboard: meldingen zoeken en filteren

Het dashboard toont alle meldingen waartoe jij toegang hebt: die van je eigen club(s), voor de CAO admin het CAO-/techniekdomein, voor de super admin alles.

![Het dashboard](/air/img/beheer-dashboard.png)

*In deze screenshot is de kolom met de naam van de melder vervaagd.*

## Kerncijfers

| Kaartje | Betekenis |
|---|---|
| **Totaal voorvallen** | Alle meldingen in jouw overzicht |
| **Nieuw / Open** | Meldingen met status *Nieuw* – die wachten op een eerste beoordeling |
| **Accidents** | Meldingen met classificatie *Accident* |
| **Deze maand** | Meldingen van de lopende kalendermaand |

## Zoeken en filteren

- **Zoekveld** – zoekt in referentie, titel, omschrijving, naam van de melder en toestelregistratie.
- **Status** – knoppen met het aantal per status (*Alle*, *Nieuw*, *In behandeling*, *Opgelost*, *Afgesloten*). Eén klik filtert.
- **Club, Classificatie, Activiteit, Subcategorie** en **datum van/tot**.
- **Snelkeuzes** – activiteit *CAO* of *Techniek*; periode *Deze maand*, *Laatste 3 maanden*, *Dit jaar*, *Vorig jaar*.
- **Meer filters** – type bedrijf, type toestel, *Nagekeken door club*, *Publiek* en het oude veld *Type vlucht*.

Actieve filters verschijnen als labels boven de tabel; klik op het kruisje om een filter te verwijderen.

::: tip Dagelijkse routine voor de club admin
Klik op **Nieuw** om de meldingen te zien die nog niemand bekeken heeft. Open ze, beoordeel ze en zet ze op *In behandeling* ([Afhandeling](/air/beheer/afhandeling)). Zo blijft het kaartje *Nieuw / Open* leeg.
:::

## De tabel

| Kolom | Betekenis |
|---|---|
| **Referentie** | `AIR-JJJJ-#####` – klik om het dossier te openen. Een 📎 betekent dat er bijlagen zijn. |
| **Titel, Datum, Club** | Club als afkorting; de volledige naam verschijnt bij aanwijzen. |
| **Classificatie** | 🟢 Voorval · 🟡 Incident · 🟠 Ernstig incident · 🔴 Accident |
| **Type** | Type bedrijf / activiteit |
| **Status** | 🔵 Nieuw · 🟡 In behandeling · 🟢 Opgelost · ⚪ Afgesloten |
| **Aanbev.** | ✅ = de genomen safety maatregel is ingevuld |
| **Club OK** | ✅ = nagekeken door de club |
| **Melder** | Naam van de melder |

Met **Exporteer CSV** onder de filters download je de meldingen met de **huidige filters** (inclusief gegevens van de melder). Voor een export per periode of zonder persoonsgegevens: zie [Export](/air/beheer/export-rapportages).
