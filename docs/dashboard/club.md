# Clubpagina's

Per club zijn er vijf tabbladen: **Leden** (zie [Leden](/dashboard/leden)), **Facturatie**, **Steekkaart**, **Vloot** en **Activiteitenverslag**. Je komt er via het menu *Clubs* of via de clubtabel op het startscherm.

::: tip 🔒 Vervaagd
Alle schermafbeeldingen tonen fictieve gegevens, en de inhoud is bovendien vervaagd.
:::

## Facturatie {#facturatie}

Hier volg je op welke leden hun LVZC-lidmaatschap al gefactureerd kregen, en voer je een facturatieronde uit.

![Facturatie van een club](/dashboard/img/facturatie.png)

- Elke rij is een lid, met naam, leeftijd en een kolom per **lidmaatschapstype** en functie (bv. *Vol*, *Jul*, *Crew*, *Admin*). Een ✔ betekent dat het lid die competentie heeft.
- De kolom **Facturatie** toont of het lid al gefactureerd is. Dat is de competentie `LVZC.ADMIN.01` (*Facturatie compleet*) in de ZweefApp.
- Kleuren (zie de legende boven de tabel):

| Kleur | Betekenis |
|---|---|
| 🟢 groen | **Gefactureerd** |
| 🟠 oranje | **Klaar voor facturatie**: precies één lidmaatschap en nog niet gefactureerd. Alleen deze rijen hebben een selectievakje |
| 🔴 rood | **Meerdere lidmaatschappen**: eerst rechtzetten in de ZweefApp. Deze leden kunnen niet gefactureerd worden |

**Een facturatieronde uitvoeren**

1. Vink de leden aan die je wilt factureren. Het vakje in de kolomkop selecteert alle zichtbare leden.
2. Klik op **Facturatie uitvoeren** en bevestig.
3. Het dashboard kent elk lid de competentie *Facturatie compleet* toe in de ZweefApp, met als opmerking *Bulk facturatieronde*. Het resultaat verschijnt bovenaan, één regel per lid: *gefactureerd* of *overgeslagen*, met de reden.

**Exporteer CSV** geeft de hele lijst. **Exporteer PDF** geeft alleen de aangevinkte leden.

## Steekkaart {#steekkaart}

De steekkaart is de contactlijst van de club: per functie wie ze bekleedt, met e-mail en telefoon. Voorbeelden van functies zijn voorzitter, secretaris, penningmeester, vertegenwoordiger AV LVZC, OPS manager, AHoT, veiligheidscoördinator en sportcommissaris. Is een functie niet toegekend, dan staat er *Niet ingevuld*.

![Steekkaart van een club](/dashboard/img/steekkaart.png)

- De functies komen uit de competenties *Functie(s) binnen eigen club* in de ZweefApp. Een wijziging doe je dus in de ZweefApp, niet hier.
- **Exporteer PDF** maakt de steekkaart als PDF.
- Elke nacht wordt de steekkaart van elke club ook als PDF bewaard op een vast adres (`/files/steekkaarten/<club>_steekkaart.pdf`), dat zonder wachtwoord bereikbaar is (zie [Sync en taken](/dashboard/sync#nachtelijke-taken)).

## Vloot {#vloot}

Alle toestellen van de club, niet alleen die van de DTO.

![Vloot van een club](/dashboard/img/club-vloot.png)

- Kengetallen: *Totaal vliegtuigen*, *Waarvan in DTO*, *Eenzitters*, *Tweezitters*.
- Kolommen: roepnaam, registratie, type, categorie (club of privé), configuratie (zweefvliegtuig of sleepvliegtuig), zitplaatsen en **In DTO** (ja/nee).
- Of een toestel in de DTO zit, wordt in de ZweefApp ingesteld (materiaal → *In DTO*). De DTO-vloot van alle clubs samen staat onder [DTO › Vloot](/dashboard/dto#vloot).

## Activiteitenverslag {#activiteitenverslag}

Het activiteitenverslag geeft de cijfers voor het jaarverslag van een club, berekend uit de vluchten in de ZweefApp.

![Activiteitenverslag](/dashboard/img/activiteitenverslag.png)

1. Kies het **jaar**.
2. Controleer de **thuisveld(en)** (ICAO-code). Standaard staat hier het vliegveld van de club uit de ZweefApp. Meerdere velden scheid je met een komma.
3. Klik op **Maak verslag**.

Het verslag maakt onder meer deze onderscheidingen:

- eigen vloot tegenover bezoekende toestellen;
- vluchten vanaf het eigen veld, vanaf andere Belgische velden en in het buitenland;
- weekend (zaterdag, zondag en Belgische wettelijke feestdagen) tegenover weekdagen.

De sleepvliegtuigen haalt het dashboard zelf uit de vluchtgegevens. Logboektotalen (vluchten langer dan 24 uur, of zonder tijden en met meer dan 50 starts) worden niet meegeteld. Elke overgeslagen vlucht staat in de tabel **Controle** onderaan, zodat je ze kunt nakijken. Het verslag kan ook als PDF.
