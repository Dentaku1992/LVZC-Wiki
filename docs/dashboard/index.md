# LVZC Admin-dashboard (secretariaat)

Het **LVZC Admin-dashboard** is het werkinstrument van het LVZC-secretariaat en de DTO. Het haalt de gegevens van alle aangesloten clubs uit de [ZweefApp](/zweefapp/) op en toont ze op één plek: leden, lidmaatschappen, vloot, instructeurs, leerlingen en hun voortgang. Je kunt er ook facturatierondes uitvoeren, rapporten en PDF's maken en de LVZC-competenties van alle clubs gelijk houden.

::: danger 🔒 Alle gegevens op de schermafbeeldingen zijn vervaagd
Het dashboard bevat persoonsgegevens: rijksregisternummers, adressen, medische keuringen, enzovoort. **Alle schermafbeeldingen in deze wiki zijn gemaakt met fictieve testgegevens, en bovendien is alle inhoud vervaagd.** Alleen de vaste schermteksten blijven leesbaar: titels, kolomkoppen, veldlabels en knoppen.
:::

::: warning Vertrouwelijk
Gegevens uit het dashboard zijn persoonsgegevens in de zin van de GDPR. Deel ze alleen met wie ze voor een LVZC- of DTO-taak nodig heeft. Zie [OHB §2.4 Persoonsgegevens](/dto/handboek/gegevensbeheer).
:::

## Toegang

- Het dashboard staat op **dashboard.lvzc.be**. De webserver beschermt het met een gebruikersnaam en wachtwoord (basic auth). Het dashboard heeft zelf geen gebruikersbeheer: wie binnen is, ziet alles en kan alles.
- Twee soorten adressen zijn wel openbaar, zodat leden ze kunnen openen:
  - de **ondertekende documentlinks** (`/doc/...`) die het dashboard in het profiel van een lid in de ZweefApp schrijft (zie [Sync en taken](/dashboard/sync#documenten-sync));
  - de **steekkaarten** van de clubs (`/files/steekkaarten/...`).
- Het dashboard werkt met de API van elke club in de ZweefApp. Wijzigingen die je in het dashboard doet (LVZC-nummer, facturatie, competenties) worden **rechtstreeks in de ZweefApp** opgeslagen.

## Het startscherm

![Het startscherm van het dashboard](/dashboard/img/home.png)

Het startscherm heeft twee blokken:

- **LVZC**: snelkoppelingen naar de overzichten over alle clubs heen: *Alle leden*, *DTO vloot*, *DTO instructeurs*, *DTO leerlingen* en *Rapportage*.
- **Clubs**: een tabel met alle clubs. Per club ga je direct naar *Leden*, *Facturatie*, *Steekkaart*, *Vloot* en *Activiteitenverslag*. Bovenaan staat een zoekveld.

## Navigatie

| Menu | Inhoud |
|---|---|
| **Dashboard** | Het startscherm |
| **Clubs** | Kies een club. Je komt op de ledenlijst, met tabbladen naar de andere clubpagina's ([Clubpagina's](/dashboard/club)) |
| **Alle leden** | De leden van alle clubs samen ([Leden](/dashboard/leden)) |
| **DTO** | Opleiding (leerlingen, voortgang), Instructeurs, Vloot (DTO-vloot, vlootwijzigingen) ([DTO](/dashboard/dto)) |
| **Rapportage** | Ledenlijsten per competentie, als CSV of PDF ([Rapportage](/dashboard/rapportage)) |
| **Beheer** | Competenties, voortgangsregels en documenten ([Beheer](/dashboard/beheer)) |
| **Acties** | *Documenten Sync* en *Taken Uitvoeren* ([Sync en taken](/dashboard/sync)) |
| **Sync** | Alle clubgegevens opnieuw ophalen uit de ZweefApp ([Sync en taken](/dashboard/sync#sync)) |

<div class="dash-row">

![Menu Clubs](/dashboard/img/menu-clubs.png)

![Menu DTO](/dashboard/img/menu-dto.png)

</div>

## Gemeenschappelijke werking van de lijsten

Bijna alle overzichten zijn tabellen met dezelfde bediening:

- **Kengetallen** bovenaan, zoals het totaal aantal leden of toestellen. Ze passen zich aan aan de zoekopdracht en de filters.
- **Zoeken** in alle kolommen tegelijk. **Wis filters** zet alles terug.
- **Sorteren** door op een kolomkop te klikken: oplopend, aflopend, uit (↕).
- **Filteren** met het trechtertje in een kolomkop: vink de waarden aan en klik **Toepassen**.
- **Exporteer CSV** (geschikt voor Excel) en **Exporteer PDF**. De export volgt de huidige zoekopdracht en filters.
- Lange lijsten worden verdeeld over pagina's (*‹ Vorige* / *Volgende ›*).

## In deze sectie

- [Leden en lidgegevens](/dashboard/leden)
- [Clubpagina's: facturatie, steekkaart, vloot, activiteitenverslag](/dashboard/club)
- [DTO: leerlingen, voortgang, instructeurs, vloot](/dashboard/dto)
- [Rapportage](/dashboard/rapportage)
- [Beheer: competenties, voortgangsregels, documenten](/dashboard/beheer)
- [Sync en nachtelijke taken](/dashboard/sync)
