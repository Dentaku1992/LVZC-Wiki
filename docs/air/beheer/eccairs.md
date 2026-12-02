# ECCAIRS 2 / E5X – melden aan DGLV

Meldingsplichtige voorvallen moeten **binnen 72 uur** na kennisname aan DGLV gemeld worden via het Europese rapporteringsportaal **ECCAIRS 2** ([aviationreporting.eu](https://aviationreporting.eu)). Binnen de LVZC is de **Safety Manager** daarvoor verantwoordelijk ([OHB §6.2.5](/dto/handboek/veiligheid#_6-2-5-verantwoordelijkheden)). AIR maakt het bestand voor die melding aan: een **E5X-bestand** dat je in ECCAIRS 2 kunt opladen.

::: warning Termijnen voor de SM
| Wat | Termijn |
|---|---|
| Melding aan DGLV (ECCAIRS 2) | binnen **72 uur** na kennisname |
| Voorlopige analyse en maatregelen aan DGLV | binnen **30 dagen** na de melding |
| Eindresultaten aan DGLV | zodra beschikbaar, in principe uiterlijk **3 maanden** |

Een wettelijke melding kan intern niet tegengehouden of uitgesteld worden. Bij een ongeval of ernstig incident blijven de **telefonische** meldingen aan de AAIU(Be) en DGLV nodig ([stappenplan](/air/#ongeval-of-ernstig-incident-eerst-dit)).
:::

## 1. Controleer welke velden ontbreken

Het blok **ECCAIRS 2 / E5X** op de detailpagina toont de huidige waarden en, in een oranje kader, welke velden nog ontbreken voor een volledige export.

![Blok ECCAIRS 2 / E5X met ontbrekende velden](/air/img/beheer-eccairs-blok.png)

Vereist voor een volledige E5X-export:

| Veld | Waar invullen |
|---|---|
| Datum van het voorval | meldformulier / *Bewerken → 2* |
| Classificatie | *Bewerken → 1* |
| Vliegtuigcategorie (1 = zweefvliegtuig, 2 = met vaste motor, 3 = met intrekbare motor) | *Bewerken → 9* |
| Letsel (ergste geval: geen / licht / zwaar / dodelijk) | *Bewerken → 9* |
| Personen aan boord | *Bewerken → 4* of *9* |
| ICAO-vliegveldcode – volgt uit het gekozen vliegveld | *Bewerken → 2* (vliegveld) |
| Voorvalcategorie (ECCAIRS-code, bv. LOC-I, GTOW, MAC, RE, CFIT) | *Bewerken → 9* |

## 2. Vul de ECCAIRS-velden in

Klik op **Bewerken** en open sectie **9. ECCAIRS 2 / E5X velden** (vereist `kan E5X bewerken`).

![Sectie ECCAIRS 2 / E5X in het bewerkingsformulier](/air/img/beheer-bewerken-e5x.png)

| Veld | Uitleg |
|---|---|
| Vliegtuigcategorie | ECCAIRS-categorie van het toestel |
| Massagroep | Voor de meeste zweefvliegtuigen *0 – 2 250 kg* |
| Letsel (ergste geval) | Geen, licht, zwaar of dodelijk letsel |
| Personen aan boord | Totaal aantal |
| ICAO-vliegveldcode | Afgeleid van het vliegveld (beheerd in *Instellingen → Vliegvelden*) |
| Voorvalcategorie (ECCAIRS) | De ECCAIRS occurrence category |

## 3. Exporteer en laad op

1. Klik rechtsboven op **Exporteer E5X**. AIR maakt een `.e5x`-bestand (ZIP met XML volgens de ECCAIRS-dataBridge-XSD). De **bijlagen** van het dossier worden automatisch meegenomen.
2. Meld je aan op [aviationreporting.eu](https://aviationreporting.eu) en laad het E5X-bestand op.
3. Kijk de melding in ECCAIRS na en dien ze in.

## Opgeladen in ECCAIRS registreren

Na het opladen klik je in het blok **Behandeling** op de schakelaar **Opgeladen in ECCAIRS** en bevestig je dat het voorval effectief opgeladen is.

![Opgeladen in ECCAIRS bevestigen](/air/img/beheer-eccairs-bevestigen.png)

AIR bewaart **wie** dit **wanneer** bevestigd heeft en toont dat onder de schakelaar. Per ongeluk aangevinkt? Enkel een **super admin** kan de registratie ongedaan maken; ook dat wordt gelogd.

## Configuratie (super admin)

Onder **Instellingen → E5X / ECCAIRS 2** staan de vaste gegevens voor de export:

![Instellingen E5X / ECCAIRS 2](/air/img/beheer-instellingen-e5x.png)

| Veld | Uitleg |
|---|---|
| Organisatiecode | Gebruikt als *Responsible Entity* en *Reporting Entity* in de XML (standaard `LVZC`; vervang door de officiële ECCAIRS 2-organisatiecode zodra die gekend is). |
| Landcode | ISO-landcode van de plaats van het voorval (standaard `BE`). |
