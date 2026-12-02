# Administratie: gebruikers, clubs en instellingen

Deze pagina is voor de **super admin** (safety coördinator) en voor gebruikers met het recht `kan gebruikers beheren`.

## Gebruikers

Via **Gebruikers** in de zijbalk zie je alle gebruikers met hun rol, clubs, rechten en status.

![Gebruikersoverzicht](/air/img/beheer-gebruikers.png)

Klik op **Add User** om een gebruiker aan te maken:

![Nieuwe gebruiker](/air/img/beheer-gebruiker-nieuw.png)

| Veld | Uitleg |
|---|---|
| Full Name, Email, Username | Het e-mailadres wordt gebruikt voor de meldingsmails en voor wachtwoordherstel – gebruik dus een adres dat effectief gelezen wordt. |
| Password | Tijdelijk wachtwoord; laat de gebruiker het na de eerste aanmelding wijzigen. |
| Role | Viewer, Club Admin, CAO Admin of Super Admin – zie [Rollen en rechten](/air/beheer/#rollen-en-rechten). |
| Account active | Uitvinken blokkeert de toegang zonder het account te verwijderen. |
| Club Access | De clubs die de gebruiker ziet (niet nodig voor CAO admin en super admin). |
| Permissions | Can Edit, Can Delete, Can Export, Can Manage Users, Can Edit E5x. |

::: tip Aanbevolen instellingen
| Wie | Rol | Clubs | Rechten |
|---|---|---|---|
| Clubverantwoordelijke / AHoT | Club Admin | eigen club | Edit, Export |
| VC | Club Admin (of Super Admin) | de opgevolgde clubs | Edit, Export |
| CAO-verantwoordelijke | CAO Admin | – | (automatisch) |
| Safety Manager | Super Admin | – | (alles) |
| Bestuurslid dat meeleest | Viewer | eigen club | – |

Geef `kan verwijderen` zo weinig mogelijk: een verwijderde melding is definitief weg.
:::

Een gebruiker die zijn functie neerlegt: zet het account op **inactief** (of verwijder het) en pas zo nodig de clubtoegang van de opvolger aan.

## Clubs & vliegvelden (super admin)

Hier beheer je de clubs met hun afkorting (gebruikt in het dashboard) en **thuisvliegveld** (wordt automatisch ingevuld in het meldformulier). Een club die niet meer actief is, zet je op inactief.

![Clubs en vliegvelden](/air/img/beheer-clubs.png)

De vliegvelden zelf, met hun **ICAO-code** (nodig voor de E5X-export), beheer je onder *Instellingen → Vliegvelden*.

## Instellingen: keuzelijsten

Onder **Instellingen** beheer je alle keuzelijsten van het meldformulier en het bewerkingsscherm: vliegvelden (met ICAO-code), classificaties, statussen, type bedrijf, de activiteiten voor grond- en vliegbedrijf, de **subcategorieën per activiteit** (bv. *Sub: Lierstart*, *Sub: CAO*), soort vlucht, type toestel, type vergunning, …

![Instellingen – keuzelijsten](/air/img/beheer-instellingen.png)

Open een lijst om opties toe te voegen, te verwijderen of te verslepen naar een andere volgorde, en klik op **Opslaan**. Een optie verwijderen heeft geen invloed op bestaande meldingen die ze al gebruiken.

Ook de [E5X / ECCAIRS 2-configuratie](/air/beheer/eccairs#configuratie-super-admin) staat hier.

## Admin-menu (super admin)

Het menu **Admin** is enkel voor super admins. **Elke actie wordt gelogd.**

![Admin-menu](/air/img/beheer-admin.png)

| Functie | Gebruik |
|---|---|
| **Database importeren** | Historische meldingen (CSV uit het vroegere systeem) inladen. **Wist alle bestaande meldingen** – maak eerst een volledige download. |
| **Databasemigraties** | Na een update van AIR: voert de nodige databasewijzigingen uit (veilig om meermaals te doen). |
| **Volledige database downloaden** | Een kopie van alle gegevens (`.sqlite`). Bevat persoonsgegevens en wachtwoord-hashes: versleuteld bewaren, niet delen, verwijderen als het niet meer nodig is. |
| **Alle uploads downloaden** | ZIP met alle bijlagen en IGC-bestanden per dossier, met een `manifest.csv`; optioneel per periode. Bevat persoonsgegevens. |
| **Voorvallen in bulk afsluiten** | Bv. oude, geïmporteerde meldingen administratief afsluiten. |

### Bulk afsluiten

![Voorvallen in bulk afsluiten](/air/img/beheer-bulk-afsluiten.png)

1. **Selectie** – datum voorval *tot en met* (verplicht), optioneel *vanaf*, club, classificatie en huidige status, plus een verplicht **afsluitcommentaar** (bv. *Historische import – administratief afgesloten*).
2. **Voorvertoning** – toont hoeveel meldingen afgesloten zullen worden, per status en per club. Er verandert nog niets.
3. **Bevestigen** – typ het aantal (of `CLOSE`) en klik op afsluiten.

Bij een bulk-afsluiting is de safety maatregel **niet** verplicht, krijgt elk dossier een intern bericht met het commentaar en het batchnummer en worden **geen e-mails** verstuurd. Elke batch kan onder **Recente batches** ongedaan gemaakt worden (typ `UNDO`); dossiers die intussen nog gewijzigd zijn, worden dan overgeslagen.
