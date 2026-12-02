// docs/.vitepress/config.js
import { defineConfig } from 'vitepress'

const dtoSidebar = [
  {
    text: 'DTO BE.DTO.130',
    items: [
      { text: 'Overzicht', link: '/dto/' },
      { text: 'Formulieren & downloads', link: '/dto/formulieren' }
    ]
  },
  {
    text: 'Organisatiehandboek (OHB)',
    collapsed: false,
    items: [
      { text: '1. Doel en toepassingsgebied', link: '/dto/handboek/' },
      { text: '2. Organisatie', link: '/dto/handboek/organisatie' },
      { text: '2.4 Persoonsgegevens', link: '/dto/handboek/gegevensbeheer' },
      { text: '3. Infrastructuur', link: '/dto/handboek/infrastructuur' },
      { text: '4. Documentbeheer en revisie', link: '/dto/handboek/documentbeheer' },
      { text: '5. Handhavingsbeleid', link: '/dto/handboek/handhaving' },
      { text: '6. Veiligheidsbeleid (VMS)', link: '/dto/handboek/veiligheid' },
      { text: '7. Opleiding', link: '/dto/handboek/opleiding' },
      { text: '8. Permanente vereisten', link: '/dto/handboek/permanente-vereisten' },
      { text: '9. Operaties', link: '/dto/handboek/operaties' },
      { text: '10–11. Bijlagen en afkortingen', link: '/dto/handboek/afkortingen' }
    ]
  },
  {
    text: 'Procedures (Bijlage 1)',
    collapsed: false,
    items: [
      { text: 'Inleiding en wie doet wat', link: '/dto/procedures/' },
      { text: 'Opleiding SPL (stap 1–8)', link: '/dto/procedures/spl' },
      { text: 'Opleidingen op TMG', link: '/dto/procedures/tmg' },
      { text: 'Bijkomende startwijzen', link: '/dto/procedures/startwijzen' },
      { text: 'Opleidingen voor instructeurs', link: '/dto/procedures/instructeurs' },
      { text: 'Refreshers voor instructeurs', link: '/dto/procedures/refreshers' },
      { text: 'Andere procedures', link: '/dto/procedures/andere' },
      { text: 'Stickers', link: '/dto/procedures/stickers' },
      { text: 'Oefeningen en beoordeling', link: '/dto/procedures/oefeningen' }
    ]
  }
]

export default defineConfig({
  title: 'LVZC Wiki',
  description: 'Kennisbank van de Liga van Vlaamse Zweefvliegclubs: DTO, ZweefApp en AIR',
  base: '/LVZC-Wiki/',
  lang: 'nl-BE',
  cleanUrls: false,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'DTO',
        activeMatch: '^/dto/',
        items: [
          { text: 'Overzicht', link: '/dto/' },
          { text: 'Organisatiehandboek', link: '/dto/handboek/' },
          { text: 'Procedures', link: '/dto/procedures/' },
          { text: 'Formulieren', link: '/dto/formulieren' }
        ]
      },
      { text: 'ZweefApp', link: '/zweefapp/', activeMatch: '^/zweefapp/' },
      {
        text: 'AIR',
        activeMatch: '^/air/',
        items: [
          { text: 'Overzicht', link: '/air/' },
          { text: 'Voorval melden', link: '/air/melden/' },
          { text: 'Beheer & afhandeling', link: '/air/beheer/' }
        ]
      },
      { text: 'Dashboard (secretariaat)', link: '/dashboard/', activeMatch: '^/dashboard/' }
    ],

    sidebar: {
      '/dto/': dtoSidebar,
      '/dashboard/': [
        {
          text: '🗄️ Dashboard (secretariaat)',
          items: [
            { text: 'Overzicht en toegang', link: '/dashboard/' },
            { text: 'Leden en lidgegevens', link: '/dashboard/leden' },
            { text: "Clubpagina's", link: '/dashboard/club' },
            { text: 'DTO', link: '/dashboard/dto' },
            { text: 'Rapportage', link: '/dashboard/rapportage' },
            { text: 'Beheer', link: '/dashboard/beheer' },
            { text: 'Sync en nachtelijke taken', link: '/dashboard/sync' }
          ]
        }
      ],
      '/zweefapp/': [
        { text: 'ZweefApp', items: [{ text: 'Overzicht', link: '/zweefapp/' }] }
      ],
      '/air/': [
        { text: 'AIR', items: [{ text: 'Overzicht', link: '/air/' }] },
        {
          text: '🪂 Melden (alle piloten)',
          collapsed: false,
          items: [
            { text: 'Wat, wanneer en waarom', link: '/air/melden/' },
            { text: 'Het formulier stap voor stap', link: '/air/melden/formulier' },
            { text: 'Na de melding', link: '/air/melden/na-de-melding' }
          ]
        },
        {
          text: '🗂️ Beheer & afhandeling',
          collapsed: false,
          items: [
            { text: 'Rollen, rechten en aanmelden', link: '/air/beheer/' },
            { text: 'Dashboard', link: '/air/beheer/dashboard' },
            { text: 'Een melding afhandelen', link: '/air/beheer/afhandeling' },
            { text: 'ECCAIRS 2 / E5X', link: '/air/beheer/eccairs' },
            { text: 'Publiek maken', link: '/air/beheer/publiek' },
            { text: 'Export en rapportages', link: '/air/beheer/export-rapportages' },
            { text: 'Gebruikers, clubs, instellingen', link: '/air/beheer/administratie' },
            { text: 'Referentie en FAQ', link: '/air/beheer/referentie' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Dentaku1992/LVZC-Wiki' }
    ],

    footer: {
      message: 'Liga van Vlaamse Zweefvliegclubs vzw – BE.DTO.130',
      copyright: 'Copyright © 2026 LVZC'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Zoeken',
            buttonAriaLabel: 'Zoeken'
          },
          modal: {
            noResultsText: 'Geen resultaten voor',
            resetButtonTitle: 'Reset zoekopdracht',
            footer: {
              selectText: 'om te selecteren',
              navigateText: 'om te navigeren',
              closeText: 'om te sluiten'
            }
          }
        }
      }
    },

    docFooter: {
      prev: 'Vorige pagina',
      next: 'Volgende pagina'
    },

    outline: {
      label: 'Op deze pagina',
      level: [2, 3]
    },

    lastUpdated: {
      text: 'Laatst bijgewerkt'
    },

    returnToTopLabel: 'Terug naar boven',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Weergave',

    editLink: {
      pattern: 'https://github.com/Dentaku1992/LVZC-Wiki/edit/main/docs/:path',
      text: 'Bewerk deze pagina op GitHub'
    }
  }
})
