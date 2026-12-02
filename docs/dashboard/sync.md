# Sync en nachtelijke taken

Het dashboard bewaart de gegevens die het uit de ZweefApp haalt **24 uur** in een cache. Daardoor laden de pagina's snel, maar een wijziging in de ZweefApp is niet meteen zichtbaar in het dashboard. Elke nacht worden alle gegevens opnieuw opgehaald. Overdag kun je dat zelf doen met **Sync**.

::: tip 🔒 Vervaagd
Alle schermafbeeldingen tonen fictieve gegevens, en de inhoud is bovendien vervaagd.
:::

## Sync {#sync}

De knop **Sync** rechtsboven haalt de gegevens van **alle clubs** opnieuw op uit de ZweefApp en bouwt de overzichten opnieuw op. Dat duurt even, en zolang verschijnt er een laadscherm.

Gebruik Sync wanneer je net iets in de ZweefApp gewijzigd hebt en dat meteen in het dashboard wilt zien. Een voorbeeld is een lidmaatschap toekennen vóór je een facturatieronde doet. Wijzigingen die je *in* het dashboard doet (LVZC-nummer, facturatie, competenties) worden meteen verwerkt; daarvoor hoef je niet te syncen.

Faalt het ophalen bij een club, dan blijft de vorige kopie van die club gebruikt, zodat de pagina's blijven werken.

## Het menu Acties

![Het menu Acties](/dashboard/img/menu-acties.png)

### Documenten Sync {#documenten-sync}

Leden kunnen hun documenten (bv. lidkaart, liervergunning, opleidingssteekkaart) zelf openen via een link in hun **ZweefApp-profiel** (veld *LVZC documenten*). Die links zijn **ondertekend**: ze werken alleen voor dat ene lid en dat ene document, en zijn zonder wachtwoord van het dashboard te openen.

![Documenten Sync](/dashboard/img/modal-sync.png)

1. Kies **Acties › Documenten Sync**.
2. Vink de **clubs** en de **documenten** aan.
3. Klik op **Start Sync**. Het dashboard schrijft de links naar het profiel van elk betrokken lid. Het resultaat toont per club hoeveel leden er waren, hoeveel er bijgewerkt werden en hoeveel fouten er waren.

Doe een Documenten Sync nadat je een nieuw document actief gezet hebt in [Beheer › Documenten](/dashboard/beheer#documenten). Elke nacht gebeurt dit ook automatisch.

### Taken Uitvoeren {#nachtelijke-taken}

De geplande taken draaien automatisch op de server. Met **Acties › Taken Uitvoeren** start je ze ook met de hand: kies het schema (*Dagelijks*, *Wekelijks* of *Maandelijks*) en klik **Uitvoeren**. Je krijgt per taak de status, de duur en een bericht.

![Taken Uitvoeren](/dashboard/img/modal-taken.png)

De **dagelijkse** taken zijn, in deze volgorde:

| Taak | Wat ze doet |
|---|---|
| `refresh-data` | Haalt de gegevens van alle clubs opnieuw op (zoals de knop Sync). Faalt een club, dan blijft de vorige kopie gelden |
| `rebuild-aggregates` | Bouwt de overzichten opnieuw op (leden, vloot, instructeurs, leerlingen, facturatie, steekkaarten) |
| `generate-steekkaarten` | Bewaart de [steekkaart](/dashboard/club#steekkaart) van elke club als PDF op het vaste, openbare adres |
| `sync-document-links` | Schrijft de documentlinks naar de ZweefApp-profielen (zoals Documenten Sync) |
| `fleet-diff` | Vergelijkt de DTO-vloot met die van gisteren en mailt de wijzigingen ([Vlootwijzigingen](/dashboard/dto#vlootwijzigingen)) |

Voor de wekelijkse en maandelijkse schema's zijn er momenteel geen taken.
