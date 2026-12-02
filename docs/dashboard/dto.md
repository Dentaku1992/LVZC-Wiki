# DTO: opleiding, instructeurs en vloot

Het menu **DTO** bundelt de overzichten die de DTO (BE.DTO.130) over alle clubs heen nodig heeft. De regels waarop ze steunen staan in het [organisatiehandboek](/dto/handboek/) en de [procedures](/dto/procedures/).

![Het DTO-menu](/dashboard/img/menu-dto.png)

::: tip 🔒 Vervaagd
Alle schermafbeeldingen tonen fictieve gegevens, en de inhoud is bovendien vervaagd.
:::

## Leerlingen {#leerlingen}

Alle leden met een **lopende opleiding** in de ZweefApp, over alle clubs heen.

![DTO leerlingen](/dashboard/img/dto-leerlingen.png)

- Kengetallen: het totaal aantal leerlingen en het aantal per club.
- Kolommen: club, voornaam, achternaam, opleiding en de status van het **medisch attest**.
- Per leerling zijn er drie knoppen: **Info** (de [lidfiche](/dashboard/leden#lidfiche)), **Voortgang** (zie hieronder) en **Steekkaart**. Die laatste maakt de opleidingssteekkaart als PDF.

## Voortgang {#voortgang}

**DTO › Voortgang** toont per leerling hoe ver de opleiding gevorderd is, op basis van de competenties op de opleidingssteekkaart in de ZweefApp. Het dashboard leest alleen; het schrijft niets naar de ZweefApp.

![Voortgang van alle leerlingen](/dashboard/img/dto-voortgang.png)

- **Mijlpalen**: bv. *Klaar voor eerste solo*, *Klaar voor theorie-examen*, *Klaar voor eerste overlandvlucht*, *Klaar voor praktijkexamen*. Een badge is groen als de mijlpaal bereikt is, geel als de leerling er nog aan werkt en grijs als de leerling nog niet begonnen is. Een gestreepte badge betekent dat de club een vereist onderdeel niet heeft.
- Kengetallen: het aantal leerlingen en hoeveel er klaar zijn voor de eerste solo en voor het praktijkexamen. Daarnaast het aantal leerlingen *met aandachtspunten*.
- Kolommen: programma, mijlpalen, voortgang, laatste vlucht, en het aantal **solo**- en **dubbel**vluchten dit seizoen.
- **Vernieuwen** haalt de gegevens opnieuw op. **Regels beheren** gaat naar [Beheer › Voortgang](/dashboard/beheer#voortgang).

Klik op een leerling voor de detailpagina:

![Voortgang van één leerling](/dashboard/img/dto-voortgang-leerling.png)

- Per mijlpaal staat wat al **behaald** is en wat **nog nodig** is.
- *Behaald* betekent: "ja" bij ja/nee-onderdelen, of een score vanaf de ingestelde drempel bij beoordeelde onderdelen. Briefing en demo tellen niet mee.
- Daaronder staan het medisch attest, de vluchten dit seizoen (solo, dubbel, overige; tijden in uren:minuten), de **feedback van instructeurs** en de opleiding per cluster.
- De feedback is alleen zichtbaar voor instructeurs en komt niet in de PDF.
- Met **PDF** maak je een overzicht dat je aan de leerling of aan het examen kunt meegeven.

## Instructeurs {#instructeurs}

Alle instructeurs van de DTO, met de geldigheid van wat ze nodig hebben om les te geven (zie [OHB §8 Permanente vereisten](/dto/handboek/permanente-vereisten)).

![DTO instructeurs](/dashboard/img/dto-instructeurs.png)

- Kengetallen: *Totaal instructeurs*, *Geldig*, *Aandacht (FIS)* en *Ongeldig*.
- Kolommen: club, naam, **medisch**, **SPL**, **FIS**, **barometer** en **refresher**.
- Rijkleur:

| Kleur | Betekenis |
|---|---|
| geen | Alles geldig |
| 🟠 oranje | Mag vliegen, maar **niet lesgeven**: de FI(S) is niet (meer) geldig |
| 🔴 rood | Mag **niet vliegen**: medisch attest of SPL niet geldig |

Een SPL telt als geldig als de ZweefApp de drie recency-eisen (checks, starts en vliegduur) geldig vindt, of als de FI(S) geldig is.

**Info** opent de fiche van de instructeur: contactgegevens, medische keuring, vergunning en recency, instructeursbevoegdheden, examens en trainingen.

![Fiche van een instructeur](/dashboard/img/dto-instructeur-detail.png)

## Vloot {#vloot}

**DTO › Vloot** toont alle toestellen die in de ZweefApp als *In DTO* aangeduid zijn, over alle clubs heen. Dit is de vlootlijst van de DTO.

![DTO vloot](/dashboard/img/dto-vloot.png)

- Kengetallen: *Totaal DTO vliegtuigen*, *Eenzitters*, *Tweezitters*.
- Filters op club, type, categorie, configuratie en zitplaatsen.
- Bij de export kies je tussen **Exporteer Alles** (alle kolommen) en **Exporteer Zichtbaar**. Die laatste laat kolommen weg waarop je gefilterd hebt.

## Vlootwijzigingen {#vlootwijzigingen}

Een wijziging aan de DTO-vloot moet aan DGLV gemeld worden. Daarom vergelijkt het dashboard **elke nacht** de DTO-vloot van elke club met die van de vorige dag.

![Vlootwijzigingen](/dashboard/img/dto-vlootwijzigingen.png)

- Elke wijziging verschijnt als **open wijziging**: *Staat nu in de DTO-vloot van …* of *Staat niet meer in de DTO-vloot van …*. Het dashboard stuurt er ook een e-mail over, hoogstens één per dag.
- Je kunt filteren op status (open, aanvaard, alle), club en soort wijziging.
- Heb je de wijziging verwerkt (bv. gemeld aan DGLV), vink ze dan aan en **aanvaard** ze.
- **Nu controleren** start de vergelijking meteen, zonder op de nacht te wachten.
- Een club die niet geantwoord heeft, of een verdacht lege of veel kleinere vloot doorgaf, wordt **niet gecontroleerd**. Voor die club blijft de vorige vloot gelden, zodat toestellen niet onterecht als "verdwenen" gemeld worden.
- Heeft de controle meer dan 36 uur niet gedraaid, dan toont het dashboard een waarschuwing en wordt de beheerder verwittigd.
- De allereerste keer legt het dashboard alleen de huidige vloot vast.
