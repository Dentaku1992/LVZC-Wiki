# Beheer & afhandeling – overzicht

Deze gids is voor iedereen die meldingen in AIR **opvolgt**: clubverantwoordelijken (club admin), de CAO admin, de veiligheidscoördinator (VC), de Safety Manager (SM) en de beheerders van het platform.

| Ik wil… | Ga naar |
|---|---|
| weten welke rol en rechten ik heb, en hoe ik aanmeld | deze pagina |
| de meldingen van mijn club bekijken, zoeken en filteren | [Dashboard](/air/beheer/dashboard) |
| een melding afhandelen tot *Afgesloten* | [Afhandeling](/air/beheer/afhandeling) |
| een voorval aan DGLV melden via ECCAIRS 2 | [ECCAIRS 2 / E5X](/air/beheer/eccairs) |
| een voorval delen met alle clubs | [Publiek maken](/air/beheer/publiek) |
| cijfers, grafieken of een Excel-export | [Export & rapportages](/air/beheer/export-rapportages) |
| gebruikers, clubs, keuzelijsten beheren (super admin) | [Administratie](/air/beheer/administratie) |
| statussen, classificaties en veelgestelde vragen | [Referentie & FAQ](/air/beheer/referentie) |

## Wie doet wat?

De rollen in AIR sluiten aan bij de verantwoordelijkheden uit [OHB §6.2.5](/dto/handboek/veiligheid#_6-2-5-verantwoordelijkheden):

| Functie (OHB) | Typische rol in AIR | Taak in AIR |
|---|---|---|
| Clubverantwoordelijke / AHoT / OPS-manager | **Club admin** van de eigen club | Meldingen van de club opvolgen, analyse, safety maatregel, *Nagekeken door club*, afsluiten |
| CAO-verantwoordelijke | **CAO admin** | Alle meldingen *Grondbedrijf → CAO* en *Techniek* van alle clubs opvolgen |
| Veiligheidscoördinator (VC) | Club admin van de betrokken club(s) of super admin | Melders ondersteunen, vooronderzoek, meldingen in AIR indragen en opvolgen |
| Safety Manager (SM) | **Super admin** met `kan E5X bewerken` | Melding aan DGLV binnen 72 uur (ECCAIRS 2), opvolging van analyse en maatregelen, voorvallen publiek maken |
| Bestuursleden die enkel meelezen | **Lezer (viewer)** | Meldingen van hun club(s) lezen |

## Rollen en rechten

| Rol | Ziet | Kan |
|---|---|---|
| **Lezer (viewer)** | Meldingen van de toegewezen clubs | Lezen; publieke meldingen lezen en erop reageren. Geen wijzigingen, geen export. |
| **Club admin** | Meldingen van de toegewezen clubs | Altijd: *Nagekeken door club*. Verder volgens de rechten hieronder. Krijgt een e-mail bij elke nieuwe melding van de club(s). |
| **CAO admin** | Enkel *Grondbedrijf → CAO*, *Grondbedrijf → Techniek* en *Vliegbedrijf → Techniek*, van **alle** clubs | Op die meldingen altijd bewerken, verwijderen, exporteren en E5X bewerken. Krijgt enkel e-mails voor dat domein. Geen beheerschermen. |
| **Super admin** (safety coördinator) | Alles | Alle rechten, plus publiek maken, ECCAIRS-registratie ongedaan maken, gebruikers/clubs/instellingen en het Admin-menu. |

Per gebruiker kunnen deze **rechten** afzonderlijk aan- of uitgezet worden:

| Recht | Geeft toegang tot |
|---|---|
| `kan bewerken` | Melding bewerken, status wijzigen, berichten en bijlagen toevoegen, safety maatregel, IGC-stappen |
| `kan verwijderen` | Meldingen en bijlagen definitief verwijderen |
| `kan exporteren` | CSV-, PDF- en E5X-export, pagina *Export (Excel)* |
| `kan gebruikers beheren` | Gebruikers aanmaken en bewerken, keuzelijsten (Instellingen) |
| `kan E5X bewerken` | ECCAIRS/E5X-velden invullen, *Opgeladen in ECCAIRS* aanvinken |

::: info Een account aanvragen
Accounts worden aangemaakt door de safety coördinator (super admin) of een gebruiker met `kan gebruikers beheren`. Vraag je account aan met vermelding van je club en functie. Zie [Gebruikers beheren](/air/beheer/administratie#gebruikers).
:::

## Aanmelden

Ga naar [air.lvzc.be](https://air.lvzc.be) en klik rechtsboven op **Admin Login** (of ga rechtstreeks naar [air.lvzc.be/login](https://air.lvzc.be/login)).

![Aanmelden](/air/img/beheer-login.png)

- **Wachtwoord vergeten?** Klik op de link onder het formulier, vul je e-mailadres in en je ontvangt een herstellink (60 minuten geldig).
- **Wachtwoord wijzigen** en **afmelden**: rechtsboven via *Change Password* en *Logout*.

## Navigatie

Na het aanmelden kom je op het [dashboard](/air/beheer/dashboard). De zijbalk toont – afhankelijk van je rol en rechten:

| Menu | Voor |
|---|---|
| Dashboard | iedereen |
| Rapportages | iedereen |
| Publieke meldingen | iedereen |
| Export (Excel) | `kan exporteren` |
| Gebruikers, Instellingen | super admin of `kan gebruikers beheren` |
| Clubs & vliegvelden, Admin | super admin |
| Handleiding | iedereen – de ingebouwde handleiding van AIR |
| Public Report Form | iedereen – opent het [meldformulier](/air/melden/formulier) |
