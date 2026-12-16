export type ScanField = {
  name: string;
  label: string;
  type?: 'text' | 'textarea' | 'select' | 'radio' | 'email' | 'tel';
  options?: string[];
  hint?: string;
  placeholder?: string;
  autocomplete?: string;
  optional?: boolean;
  half?: boolean;
  forPlan?: 'geo' | 'website';
  max?: number;
};

export const plans = ['Beter vindbaar in AI', 'Een nieuwe website', 'Allebei'];

export const scanSteps: { title: string; label: string; fields: ScanField[] }[] = [
  {
    label: 'Bedrijf',
    title: 'Je bedrijf en je plannen',
    fields: [
      { name: 'interesse', label: 'Waar wil je aan werken?', type: 'radio', options: plans },
      {
        name: 'bedrijf',
        label: 'Bedrijfsnaam',
        autocomplete: 'organization',
        half: true,
        placeholder: 'Naam van je bedrijf of merk',
      },
      {
        name: 'website',
        label: 'Huidige website',
        autocomplete: 'url',
        half: true,
        optional: true,
        placeholder: 'voorbeeld.nl',
        max: 300,
      },
      {
        name: 'aanbod',
        label: 'Waar wil je vooral voor gevonden worden?',
        type: 'textarea',
        placeholder: 'Bijvoorbeeld maatwerkkasten voor schuine wanden, inclusief montage.',
        hint: 'Noem je belangrijkste product of dienst. Ook als je website nog niet live is.',
      },
    ],
  },
  {
    label: 'Klanten',
    title: 'Wie wil je bereiken?',
    fields: [
      {
        name: 'doelgroep',
        label: 'Wie is je ideale klant?',
        type: 'textarea',
        placeholder:
          'Bijvoorbeeld huiseigenaren die een kleine zolder als slaapkamer willen gebruiken.',
      },
      {
        name: 'werkgebied',
        label: 'In welke regio of markt werk je?',
        placeholder: 'Bijvoorbeeld Noord-Holland of heel Nederland en België',
      },
      {
        name: 'klantvragen',
        label: 'Welke vragen stellen klanten voordat ze kiezen?',
        type: 'textarea',
        optional: true,
        placeholder:
          'Wat kost een inbouwkast onder een schuin dak? Wie kan die in Haarlem plaatsen?',
        hint: 'Eén of twee voorbeelden zijn genoeg. Laat namen en persoonlijke gegevens weg.',
      },
      {
        name: 'concurrenten',
        label: 'Met wie vergelijken klanten je?',
        optional: true,
        placeholder: 'Namen of websites van andere aanbieders',
      },
      {
        name: 'onderscheid',
        label: 'Waarom kiezen klanten voor jou?',
        optional: true,
        placeholder: 'Bijvoorbeeld een eigen werkplaats en montage binnen twee weken',
      },
    ],
  },
  {
    label: 'Doelen',
    title: 'Wat wil je bereiken?',
    fields: [
      {
        name: 'doel',
        label: 'Wat is je belangrijkste doel?',
        type: 'select',
        options: [
          'Meer passende aanvragen',
          'Meer verkopen via mijn webshop',
          'Meer afspraken of boekingen',
          'Vaker genoemd worden in AI-antwoorden',
          'Meer bekendheid in mijn regio',
          'Een nieuw aanbod of merk lanceren',
          'Een ander doel',
        ],
      },
      {
        name: 'resultaat',
        label: 'Wanneer is het voor jou geslaagd?',
        type: 'textarea',
        placeholder: 'Bijvoorbeeld elke maand vijf extra offerteaanvragen voor maatwerkkasten.',
      },
      {
        name: 'vindbaarheid',
        label: 'Wat doe je al om beter gevonden te worden?',
        type: 'textarea',
        forPlan: 'geo',
        optional: true,
        placeholder:
          'Denk aan SEO, klantreviews, artikelen of eerdere tests met ChatGPT. Wat werkt al en wat mis je?',
      },
      {
        name: 'websitewensen',
        label: 'Wat moeten bezoekers op je nieuwe site kunnen doen?',
        type: 'textarea',
        forPlan: 'website',
        optional: true,
        placeholder:
          'Bijvoorbeeld een prijs berekenen, een afspraak boeken of online bestellen. Welke functies of koppelingen zijn belangrijk?',
      },
      {
        name: 'platform',
        label: 'Huidig of gewenst platform',
        optional: true,
        forPlan: 'website',
        placeholder: 'Bijvoorbeeld WordPress, Shopify of nog geen voorkeur',
      },
      {
        name: 'planning',
        label: 'Gewenste start of livegang',
        type: 'select',
        half: true,
        optional: true,
        options: [
          'Zo snel mogelijk',
          'Binnen 1 tot 3 maanden',
          'Over 3 tot 6 maanden',
          'Over meer dan 6 maanden',
          'Ik oriënteer me nog',
        ],
      },
      {
        name: 'budget',
        label: 'Budget voor een vervolg',
        optional: true,
        half: true,
        placeholder: 'Bijvoorbeeld € 3.000 of nog open',
      },
    ],
  },
  {
    label: 'Contact',
    title: 'Waar mag ik je scan naartoe sturen?',
    fields: [
      {
        name: 'naam',
        label: 'Je naam',
        autocomplete: 'name',
        half: true,
        placeholder: 'Voor- en achternaam',
      },
      {
        name: 'email',
        label: 'E-mailadres',
        type: 'email',
        autocomplete: 'email',
        half: true,
        placeholder: 'naam@bedrijf.nl',
        max: 254,
      },
      {
        name: 'telefoon',
        label: 'Telefoonnummer',
        type: 'tel',
        autocomplete: 'tel',
        optional: true,
        placeholder: 'Als je liever gebeld wordt',
        max: 35,
      },
      {
        name: 'toelichting',
        label: 'Wat wil je me nog meegeven?',
        type: 'textarea',
        optional: true,
        placeholder: 'Bijvoorbeeld een belangrijke deadline of een pagina waar je over twijfelt.',
      },
    ],
  },
];

export const scanFaq = [
  {
    question: 'Wat krijg ik precies per mail?',
    answer:
      'Ik stel twee vragen die passen bij jouw klanten aan ChatGPT Search, Google AI-modus en Perplexity. Per dienst laat ik zien of je naam voorkomt, welke andere aanbieders worden genoemd en naar welke bronnen het antwoord verwijst. Je krijgt drie concrete verbeterpunten voor je website.',
  },
  {
    question: 'Kan ik een scan aanvragen zonder website?',
    answer:
      'Ja. Vertel me wat je aanbiedt, voor wie en in welke markt. Ik kijk welke aanbieders en bronnen nu in beeld komen. Je krijgt advies over de vragen die je nieuwe site moet beantwoorden en de informatie die daarbij hoort.',
  },
  {
    question: 'Wat controleer je op mijn bestaande website?',
    answer:
      'Ik bekijk onder meer de toegang voor zoekrobots, de paginatitel en de hoofdkop. Ook kijk ik of je aanbod en werkgebied aansluiten op de vragen die ik heb getest.',
  },
  {
    question: 'Zit ik ergens aan vast?',
    answer:
      'De scan is gratis en vrijblijvend. Binnen twee werkdagen stuur ik je mijn bevindingen. Je kunt zelf met de tips aan de slag of me vragen om mee te helpen.',
  },
  {
    question: 'Krijgt iedere klant hetzelfde AI-antwoord?',
    answer:
      'Antwoorden kunnen verschillen per vraag, locatie en moment. De gratis scan is een momentopname. Voor een uitgebreider beeld kan ik meerdere vragen en bronnen vergelijken in een GEO-audit.',
  },
];
