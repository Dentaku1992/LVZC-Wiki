# Export en rapportages

## Export naar Excel (CSV)

Via **Export (Excel)** in de zijbalk (`kan exporteren`) download je meldingen als CSV-bestand, bijvoorbeeld voor een jaarverslag of een eigen analyse in Excel. Je exporteert enkel de meldingen waartoe je toegang hebt.

![Export naar Excel](/air/img/beheer-export.png)

| Keuze | Opties |
|---|---|
| **Welke voorvallen?** | Alle, of een periode (datum van het voorval) met snelkeuzes *Dit jaar*, *Vorig jaar*, *Laatste 12 maanden*, *Vorige maand* |
| **Club** | Alle clubs of één club |
| **Bestandsformaat** | Puntkomma (Excel Nederlands/Belgisch – aanbevolen) of komma (internationaal). Staat alles in Excel in één kolom? Kies het andere scheidingsteken. |
| **Persoonsgegevens van de melder** | Enkel opgenomen als je dit aanvinkt |

::: warning Persoonsgegevens
Laat *Persoonsgegevens van de melder opnemen* **uit** voor alles wat gedeeld wordt. Elke export wordt gelogd. De knop **Exporteer CSV** op het dashboard neemt de gegevens van de melder wél op (met de filters van het dashboard).
:::

Andere exports:

| Export | Waar | Inhoud |
|---|---|---|
| **PDF van één dossier** | detailpagina → *Exporteer PDF* | Zie [Afhandeling](/air/beheer/afhandeling#pdf-rapport) |
| **E5X** | detailpagina → *Exporteer E5X* | Zie [ECCAIRS](/air/beheer/eccairs) |
| **Periode-PDF publieke meldingen** | *Publieke meldingen* | Zie [Publiek maken](/air/beheer/publiek#periode-pdf-voor-briefings-en-nieuwsbrief) |

## Rapportages

**Rapportages** in de zijbalk toont grafieken en tabellen over de meldingen waartoe je toegang hebt.

![Rapportages](/air/img/beheer-rapportages.png)

**Snelkeuzes** bovenaan: *Voorvallen over tijd*, *Classificatie*, *Status*, *Per club*, *Type bedrijf*, *Activiteit*, *Vluchtfase*, *Type toestel*, *Letsel*.

**Configuratie**:

| Instelling | Mogelijkheden |
|---|---|
| Grafiektype | lijn, staaf, gestapelde staaf, taart, donut |
| Tijdsperiode | per maand, per kwartaal, per jaar |
| Groeperen op | classificatie, status, club, type bedrijf, activiteit, subcategorie, soort vlucht, type toestel, letsel, voorvalcategorie (ECCAIRS), vliegtuigcategorie, vliegveld, eigenaar, type vergunning, club nagekeken, … |
| Club | één club of alle (die je mag zien) |
| Datum van / tot | periode |
| Filter op veld + filterwaarde | een tweede dimensie, bv. *Groeperen op activiteit* met *filter classificatie = Incident* |

Klik op **Bijwerken**. Onder de grafiek staat de **gegevenstabel** met de aantallen; **Exporteer CSV** downloadt die tabel.

::: tip Voorbeelden
- **Jaaroverzicht van de club**: Club = jouw club, periode = vorig jaar, *Per kwartaal*, groeperen op *Classificatie*, gestapelde staaf.
- **Waar gaat het mis bij de lierstart?** Groeperen op *Subcategorie*, filter *Activiteit = Lierstart*, taart.
- **Vergelijking tussen clubs** (super admin): snelkeuze *Per club*.
:::
