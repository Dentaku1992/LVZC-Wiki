# Een melding afhandelen

Deze pagina volgt één (fictieve) melding van *Nieuw* tot *Afgesloten*: **AIR-2026-00025 – Kabelbreuk op 80 m tijdens lesvlucht**.

::: tip Het stappenplan in het kort
1. Open de melding en lees ze volledig.
2. Controleer de **classificatie** en de gegevens (*Bewerken*).
3. Zet de status op **In behandeling**.
4. Meldingsplichtig? Laat de SM de [E5X-melding aan DGLV](/air/beheer/eccairs) doen – **binnen 72 uur**.
5. Analyseer: contacteer melder en betrokkenen, gebruik **berichten**, bijlagen en de **IGC-reconstructie**.
6. Vul de **genomen safety maatregel** in.
7. Zet **Nagekeken door club** aan.
8. Zet de status op **Opgelost** of sluit af (**Afgesloten**).
9. Optioneel: de safety coördinator maakt het voorval [publiek](/air/beheer/publiek).
:::

## 1. Het dossier

Klik op het dashboard op de referentie. Rechtsboven staan de knoppen **Exporteer PDF**, **Exporteer E5X**, **Afsluiten** en **Bewerken** (afhankelijk van je rechten).

![Detailpagina van een melding](/air/img/beheer-dossier.png)

| Hoofdkolom | Zijbalk |
|---|---|
| **Behandeling** – status en schakelaars | **Melder** – naam, e-mail, telefoon |
| Voorval details, omschrijving, toestel | **Admin notities** – geel kader, enkel voor beheerders |
| ECCAIRS 2 / E5X – met de ontbrekende velden | Tijdstempels |
| Schade, weersomstandigheden | **Gevarenzone** – verwijderen (`kan verwijderen`) |
| **Genomen safety maatregel** | |
| Vluchtlog (IGC), bijlagen, berichten | |
| Publieke reacties, wijzigingshistorie | |

::: warning Vertrouwelijk
De gegevens van de melder, de admin notities en de berichten zijn **nooit publiek**. Ga er discreet mee om en deel geen screenshots van echte dossiers buiten de beheerders.
:::

## 2. Status en het blok Behandeling

De vier statussen staan als stappen naast elkaar. De huidige stap is blauw, voorbije stappen hebben een groen vinkje. Met `kan bewerken` klik je op een stap om de status te wijzigen.

![Behandeling – nieuwe melding](/air/img/beheer-behandeling-nieuw.png)

| Status | Gebruik |
|---|---|
| **Nieuw** | Net gemeld, nog niet bekeken. |
| **In behandeling** | Je bent ermee bezig (onderzoek, contact met de melder, wachten op info). |
| **Opgelost** | Nagekeken, maatregel bepaald, nog niet formeel afgesloten. |
| **Afgesloten** | Volledig afgehandeld. Vereist een ingevulde [safety maatregel](#_4-safety-maatregel-invullen). |

Onder de stappen staan drie schakelaars:

| Schakelaar | Wie | Meer info |
|---|---|---|
| **Nagekeken door club** | club admins en super admins | [stap 5](#_5-nagekeken-door-club) |
| **Publiek** | enkel super admin | [Publiek maken](/air/beheer/publiek) |
| **Opgeladen in ECCAIRS** | `kan E5X bewerken` (uitvinken: enkel super admin) | [ECCAIRS](/air/beheer/eccairs#opgeladen-in-eccairs-registreren) |

## 3. Gegevens nakijken en bewerken

Klik op **Bewerken** om de melding aan te vullen of te corrigeren, bijvoorbeeld een andere classificatie of activiteit, een vergeten registratie of het vliegveld.

![Bewerken](/air/img/beheer-bewerken.png)

Het formulier is ingedeeld in genummerde secties:

| Sectie | Velden |
|---|---|
| 1. Behandeling | Status, classificatie, *Nagekeken door club*, *Publiek* |
| 2. Wanneer & waar | Datum, tijdstip, club, vliegveld, ICAO-code |
| 3. Type bedrijf & activiteit | Type bedrijf, activiteit, subcategorie, soort vlucht |
| 4. Toestel | Registratie, type, eigenaar, vergunning, personen aan boord |
| 5. Omschrijving | Titel, relaas, schade, weer |
| 6. Safety maatregel | Genomen safety maatregel |
| 7. Melder | Naam, e-mail, telefoon |
| 8. Intern | **Admin notities** (niet zichtbaar voor de melder, nooit publiek), *duplicaat van* (referentie van de oorspronkelijke melding) |
| 9. ECCAIRS 2 / E5X | Enkel met `kan E5X bewerken` – zie [ECCAIRS](/air/beheer/eccairs) |

Klik op **Opslaan**. Elke wijziging komt in de [wijzigingshistorie](#wijzigingshistorie), met oude en nieuwe waarde.

::: tip Dubbele meldingen
Hebben twee getuigen hetzelfde voorval gemeld? Vul bij de tweede melding onder *8. Intern* het referentienummer van de eerste in als **duplicaat van**, neem nuttige info over in de eerste melding en sluit de tweede af.
:::

### Berichten

Gebruik **berichten** voor overleg tussen beheerders over dit dossier (bv. club admin ↔ VC ↔ SM). Berichten tonen naam, rol en tijdstip, zijn **nooit publiek** en komen niet in de PDF. Je kunt je eigen berichten bewerken; enkel een super admin kan berichten verwijderen.

![Berichten](/air/img/beheer-berichten.png)

::: info Admin notities of berichten?
**Admin notities** zijn één vrij tekstveld (bv. een samenvatting of een to-do). **Berichten** zijn een gesprek met tijdstempels. Geen van beide is zichtbaar voor de melder of publiek.
:::

### Bijlagen

Met `kan bewerken` voeg je onderaan het blok **Bijlagen** extra bestanden toe (tot 5 per keer; foto's, PDF, Word, Excel, video, IGC). Foto's verschijnen als miniaturen, video's zijn afspeelbaar, documenten downloadbaar. Met `kan verwijderen` kun je een bijlage definitief verwijderen; dat wordt gelogd.

### Vluchtlog (IGC) en reconstructie

Een `.igc`-bijlage wordt automatisch ingelezen:

![Vluchtlog (IGC)](/air/img/beheer-igc.png)

- **Track** op de kaart, gekleurd volgens hoogte of vario; keuze tussen OpenStreetMap en OpenTopoMap.
- **Barogram** onder de kaart en **afspelen** aan ×1, ×5 of ×20.
- **Meerdere tracks** (bv. bij een bijna-botsing) worden samen en gesynchroniseerd getoond, met de **dichtste nadering** (afstand en hoogteverschil).
- **Stappen**: klik op **+ Marker plaatsen** en klik op de track om genummerde stappen toe te voegen (*Beslissing*, *Gebeurtenis*, *Afwijking*, *Impact*, *Andere*) met commentaar. Zo reconstrueer je het verloop. Kaart, barogram en stappen komen ook in de PDF.

## 4. Safety maatregel invullen

De **genomen safety maatregel** beschrijft wat er gedaan is om herhaling te voorkomen. Het veld is **verplicht om af te sluiten**. Zolang het leeg is, heeft het blok een oranje rand en kun je de tekst rechtstreeks invullen; daarna kun je hem via **Bewerken** aanpassen.

![Genomen safety maatregel](/air/img/beheer-maatregel.png)

Voorbeelden:

- *Briefing gegeven aan alle piloten over het correct gebruik van de lier bij sterke crosswind.*
- *Toestel ter inspectie aangeboden aan de technische dienst. Goedgekeurd voor verdere vluchten.*
- *Procedure voor buitenlandingen herzien en gecommuniceerd tijdens de clubvergadering van [datum].*
- *Geen bijkomende maatregel nodig: procedure correct toegepast; voorval besproken als leerrijk voorbeeld.*

## 5. Nagekeken door club

Met **Nagekeken door club** geeft de club aan dat ze het voorval beoordeeld heeft en akkoord gaat met de verwerking. Dit staat los van de status en is zichtbaar in de kolom *Club OK* op het dashboard.

![Behandeling – in behandeling en nagekeken door de club](/air/img/beheer-behandeling-nagekeken.png)

## 6. Afsluiten

Klik op **Afsluiten** (rechtsboven) of op de stap **Afgesloten**.

- Is de safety maatregel **al ingevuld**, dan bevestig je enkel de vraag *Voorval afsluiten?*.
- Is hij **nog leeg**, dan verschijnt een venster waarin je hem eerst invult:

![Afsluiten met verplichte safety maatregel](/air/img/beheer-afsluiten.png)

*Gegevens van de melder en interne notities zijn in deze screenshot vervaagd.*

AIR onthoudt wie het voorval wanneer heeft afgesloten. Daarna kan de safety coördinator het voorval [publiek maken](/air/beheer/publiek):

![Behandeling – afgesloten en publiek](/air/img/beheer-behandeling-afgesloten.png)

## Wijzigingshistorie

Onderaan elk dossier staat wie wat wanneer gedaan heeft: aanmaken, statuswijzigingen, berichten, bijlagen, club-nazicht, publiek maken, ECCAIRS-registratie, enz. Bij bewerkingen zie je de oude waarde (rood, doorgestreept) en de nieuwe (groen).

![Wijzigingshistorie](/air/img/beheer-historie.png)

| Kleur | Betekenis |
|---|---|
| 🟢 groen | voorval aangemaakt |
| 🟡 geel | status gewijzigd |
| 🔵 blauw | bericht geplaatst of bewerkt |
| 🟣 paars | bijlage toegevoegd |
| ⚪ grijs | andere wijziging |
| 🔴 rood | verwijderd |

## PDF-rapport

**Exporteer PDF** (rechtsboven, `kan exporteren`) maakt een rapport van het dossier: alle gegevens, omschrijving, melder, safety maatregel, de lijst van bijlagen en de IGC-kaart met barogram en stappen. Berichten en de wijzigingshistorie zitten er **niet** in. Het rapport bevat persoonsgegevens: deel het enkel met wie het nodig heeft.
