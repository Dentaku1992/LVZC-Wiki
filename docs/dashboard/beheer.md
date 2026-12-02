# Beheer

Onder **Beheer** stel je in hoe het dashboard werkt en houd je de clubs op één lijn. Er zijn drie onderdelen: **Competenties**, **Voortgang leerlingen** en **Documenten**.

![Beheer](/dashboard/img/beheer.png)

::: danger Wijzigingen gaan rechtstreeks naar de ZweefApp
Wat je onder *Competenties* toepast, wordt meteen in de ZweefApp van de betrokken clubs opgeslagen. Het dashboard toont daarom altijd eerst een voorbeeld en vraagt een bevestiging.
:::

::: tip 🔒 Vervaagd
Alle schermafbeeldingen tonen fictieve gegevens, en de inhoud is bovendien vervaagd.
:::

![Menu Beheer](/dashboard/img/menu-beheer.png)

## Competenties {#competenties}

De LVZC-competenties in de clusters **LVZC**, **Vergunning**, **FAI** en **Examen** moeten bij alle clubs dezelfde sleutel en naam hebben. Alleen dan werken de lidmaatschappen, de facturatie, de rapportage en de DTO-overzichten correct. Het dashboard bewaart daarom een **LVZC-standaard** en vergelijkt elke club daarmee.

![Beheer › Competenties](/dashboard/img/beheer-competenties.png)

- Kengetallen: hoeveel competenties er in de standaard zitten, hoeveel er bij één of meer clubs verschillen en hoeveel clubs verschillen hebben.
- Per competentie (sleutel, naam) staat bij elke club een status:

| Status | Betekenis |
|---|---|
| **gelijk** | De club heeft de competentie zoals in de standaard |
| **wijkt af** | De club heeft de competentie, maar met andere gegevens (naam, instellingen …) |
| **ontbreekt** | De club heeft de competentie niet |
| **niet beschikbaar** | De gegevens van de club konden niet opgehaald worden |

- **Bekijken** toont de verschillen per club. Van daaruit kun je de standaard toepassen.
- **+ Nieuwe competentie** maakt een competentie aan bij alle clubs. Je kiest een bestaande categorie; nieuwe categorieën maak je in de ZweefApp zelf. De sleutel wordt voorgesteld en kan daarna niet meer gewijzigd worden.
- **Gegevens vernieuwen** haalt de competenties van alle clubs opnieuw op.

**Zo past het dashboard een wijziging veilig toe**

1. Je ziet eerst een **voorbeeld** per club. Er wordt dan nog niets opgeslagen.
2. Na je bevestiging bewaart het dashboard per club eerst een **reservekopie** en voert dan de wijziging uit. Je krijgt een resultaat met een referentie van de uitvoering.
3. Een nieuwe competentie overschrijft nooit een bestaande sleutel met een andere naam.
4. Het verplaatsen naar een andere categorie of groep kan de API niet. Dat meldt het dashboard als **handmatig** te doen in de ZweefApp.
5. Is er tussen het voorbeeld en je bevestiging iets gewijzigd, dan krijg je eerst het nieuwe voorbeeld te zien.

Bij elke competentie kun je ook instellen of ze **getoond wordt in het dashboard**. Een nieuwe competentie verschijnt vanzelf overal waar haar categorie gebruikt wordt: op de lidfiche, in Rapportage, bij de instructeurs, op de steekkaart en in de facturatie.

## Voortgang leerlingen {#voortgang}

Hier stel je de **mijlpalen** in voor [DTO › Voortgang](/dashboard/dto#voortgang): wanneer is een leerling "klaar voor eerste solo", "klaar voor theorie-examen", enzovoort.

![Beheer › Voortgang leerlingen](/dashboard/img/beheer-voortgang.png)

- Links staan de mijlpalen, in volgorde; met ↑ en ↓ verander je de volgorde. **+ Nieuwe mijlpaal** voegt er een toe.
- Per mijlpaal stel je in:
  - een **korte naam** (op de badges in het overzicht);
  - een **titel** (op de leerlingpagina en in de PDF);
  - een **omschrijving**;
  - een **interne code**, die alleen dient om mijlpalen aan elkaar te koppelen.
- **De mijlpaal is bereikt als** *alle groepen*, *één van de groepen* of *minstens N groepen* voldaan zijn. Een groep bevat oefeningen, losse onderdelen van de opleidingssteekkaart, voorwaarden of een andere mijlpaal (*Alles van …*). Met **+ Groep** voeg je er een toe.
- Onder **Instellingen** staan de algemene regels: *Behaald vanaf score* (standaard 4), welke onderdelen optioneel zijn, en of clusters zonder inschrijving of voortgang getoond worden.
- **Voorbeeld met een echte leerling**: kies een leerling en klik **Toon**. Je ziet dan wat de regels zouden geven, nog vóór je opslaat.
- Bij elke opslag wordt de vorige versie bewaard.

## Documenten {#documenten}

Het dashboard maakt PDF-documenten met de gegevens van een lid: de liervergunning, de opleidingssteekkaart, de lidkaart, de FI(r)-vluchtenlijst, … Sommige zitten vast in de code. Andere kun je hier zelf toevoegen als **PDF-formulier**.

![Beheer › Documenten](/dashboard/img/beheer-documenten.png)

**Een eigen document toevoegen**

1. Maak een invulbare PDF (bv. in Acrobat). Geef elk veld als naam de **parameter** die erin moet komen, bv. `voornaam`, `geboortedatum`, `totaal_solo_uren`. De lijst met alle parameters staat in het dashboard. Met een toevoeging na `__` kies je een andere opmaak, bv. `geboortedatum__lang`. Velden die met `vrij_` beginnen, blijven leeg, zodat het lid ze zelf invult.
2. Klik op **+ Nieuw document**, geef een naam en laad de PDF op. Die mag niet met een wachtwoord beveiligd zijn.
3. Het dashboard leest de velden en toont of het ze herkent. Bij een tikfout krijg je een suggestie (*Bedoel je …*).
4. Kies **voor wie** het document is: alle leden, leden met bepaalde competenties, of leden in opleiding. Stel ook het patroon van de **bestandsnaam** in, bv. `{document_titel}_{achternaam}`.
5. Test met een **voorbeeld**. Dat vult de PDF echt in voor een gekozen lid.
6. Zet de status op **Actief**. *Concept* is alleen hier te testen; *Gearchiveerd* wordt nergens meer aangeboden, maar blijft bewaard.
7. De leden zien de link in hun ZweefApp-profiel pas na een [Documenten Sync](/dashboard/sync#documenten-sync).

Een nieuwe versie van de PDF (bv. de lidkaart van volgend jaar) laad je op bij het bestaande document. Het dashboard toont welke velden erbij kwamen of verdwenen. Elke versie blijft bewaard.

::: info pdftk
Voor het invullen van PDF-formulieren gebruikt de server het programma **pdftk**. Ontbreekt het, dan toont deze pagina een rode waarschuwing *pdftk werkt niet op deze server*. Opladen en de velden controleren gaat dan nog wel, maar invullen (voorbeeld, downloads, links) niet.
:::
