/**
 * Contenuti editoriali del sito.
 * Tutte le informazioni provengono dalla presentazione del progetto
 * "Global Health Dashboard". Il sito descrive obiettivi e metodi:
 * non riporta risultati statistici, che saranno consultabili nella dashboard.
 */

export const PROJECT = {
  name: 'Global Health',
  fullName: 'Global Health Dashboard',
  subtitle: 'PIL, risorse sanitarie ed esiti di salute: analisi degli andamenti mondiali (2000–2023)',
  period: { start: 2000, end: 2023, label: '2000–2023' },
  authors: ['Giada Berardelli', 'Alessia Duca'] as const,
};

export const SOURCE = {
  name: 'World Development Indicators',
  short: 'WDI',
  publisher: 'Banca Mondiale',
  url: 'https://databank.worldbank.org/source/world-development-indicators',
  facts: [
    { value: '1.400+', label: 'indicatori ufficiali e comparabili a livello internazionale' },
    { value: '217', label: 'economie coperte dal database' },
    { value: '40+', label: 'aggregati regionali, esclusi dall’analisi' },
    { value: '1960', label: 'anno di inizio delle serie storiche' },
  ],
};

export type DimensionId = 'economia' | 'spesa' | 'risorse' | 'esiti';

export interface Indicator {
  name: string;
  unit: string;
  observes: string;
  note?: string;
}

export interface Dimension {
  id: DimensionId;
  index: string;
  name: string;
  short: string;
  question: string;
  description: string;
  indicators: Indicator[];
}

export const DIMENSIONS: Dimension[] = [
  {
    id: 'economia',
    index: '01',
    name: 'Contesto economico',
    short: 'Economia',
    question: 'Qual è il livello di ricchezza di ciascun Paese?',
    description:
      'Descrive il livello medio di ricchezza prodotta per abitante. È il punto di partenza dell’analisi: permette di collocare ogni Paese rispetto agli altri e di verificare in che misura le differenze economiche si accompagnano a differenze nelle risorse sanitarie e negli esiti di salute.',
    indicators: [
      {
        name: 'PIL pro capite',
        unit: 'US$ per abitante',
        observes:
          'Il livello medio di ricchezza prodotta per abitante; consente di confrontare Paesi con economie di dimensioni diverse.',
      },
    ],
  },
  {
    id: 'spesa',
    index: '02',
    name: 'Spesa e finanziamento sanitario',
    short: 'Spesa',
    question: 'Quante risorse sono destinate alla salute, e da chi provengono?',
    description:
      'Descrive l’entità delle risorse destinate alla salute e la loro ripartizione tra settore pubblico, settore privato e aiuti internazionali. Permette di distinguere quanto un Paese spende da come la spesa viene finanziata.',
    indicators: [
      {
        name: 'Spesa sanitaria corrente',
        unit: '% del PIL',
        observes: 'Il peso complessivo della spesa sanitaria rispetto alla ricchezza prodotta dal Paese.',
      },
      {
        name: 'Spesa pubblica interna',
        unit: '% della spesa sanitaria corrente',
        observes: 'La quota della spesa sanitaria sostenuta dal settore pubblico con risorse nazionali.',
      },
      {
        name: 'Spesa pubblica interna',
        unit: '% del PIL',
        observes: 'L’impegno finanziario pubblico per la salute in rapporto all’economia nel suo complesso.',
      },
      {
        name: 'Spesa privata interna pro capite',
        unit: 'US$ per abitante',
        observes: 'Le risorse per la salute provenienti da famiglie e soggetti privati del Paese, per abitante.',
      },
      {
        name: 'Spesa esterna pro capite',
        unit: 'US$ per abitante',
        observes: 'Il contributo di fonti estere, come gli aiuti internazionali, al finanziamento della salute.',
      },
    ],
  },
  {
    id: 'risorse',
    index: '03',
    name: 'Risorse e capacità assistenziale',
    short: 'Risorse',
    question: 'Di quali strutture e di quale personale dispone il sistema sanitario?',
    description:
      'Rappresenta la dotazione strutturale e di personale dei sistemi sanitari: ciò che la spesa rende concretamente disponibile per l’assistenza alla popolazione.',
    indicators: [
      {
        name: 'Posti letto ospedalieri',
        unit: 'per 1.000 abitanti',
        observes: 'La capacità strutturale del sistema ospedaliero in rapporto alla popolazione.',
      },
      {
        name: 'Infermieri e ostetriche',
        unit: 'per 1.000 abitanti',
        observes: 'La disponibilità di personale sanitario dedicato all’assistenza e alla salute materna.',
      },
    ],
  },
  {
    id: 'esiti',
    index: '04',
    name: 'Esiti di salute della popolazione',
    short: 'Esiti',
    question: 'Quali risultati di salute raggiunge la popolazione?',
    description:
      'Raccoglie le misure utilizzate per valutare l’efficacia complessiva dei sistemi sanitari e le condizioni di benessere della popolazione. Sono le variabili di risultato verso cui convergono le altre tre dimensioni.',
    indicators: [
      {
        name: 'Speranza di vita alla nascita, totale',
        unit: 'anni',
        observes: 'Il numero medio di anni che un neonato può attendersi di vivere: una misura sintetica delle condizioni di salute.',
      },
      {
        name: 'Speranza di vita alla nascita, uomini',
        unit: 'anni',
        observes: 'La speranza di vita della popolazione maschile, per osservare le differenze di genere.',
      },
      {
        name: 'Speranza di vita alla nascita, donne',
        unit: 'anni',
        observes: 'La speranza di vita della popolazione femminile, per osservare le differenze di genere.',
      },
      {
        name: 'Rapporto di mortalità materna',
        unit: 'per 100.000 nati vivi',
        observes: 'I decessi materni legati a gravidanza e parto: un indicatore sensibile all’accesso alle cure.',
        note: 'Stima modellizzata e stima nazionale',
      },
      {
        name: 'Tasso di mortalità infantile',
        unit: 'per 1.000 nati vivi',
        observes: 'I decessi nel primo anno di vita: misura le condizioni sanitarie e di assistenza nella prima infanzia.',
      },
    ],
  },
];

export const INDICATOR_COUNT = DIMENSIONS.reduce((n, d) => n + d.indicators.length, 0);

export type MethodId = 'descrittive' | 'confronti' | 'correlazioni' | 'regressioni' | 'residui' | 'temporale';

export interface Method {
  id: MethodId;
  index: string;
  name: string;
  summary: string;
  what: string;
  studies: string;
  involves: string[];
  dimensions: DimensionId[];
}

export const METHODS: Method[] = [
  {
    id: 'descrittive',
    index: '01',
    name: 'Statistiche descrittive',
    summary: 'Media, mediana e deviazione standard degli indicatori principali.',
    what: 'Il calcolo di media, mediana e deviazione standard per sintetizzare la distribuzione di ciascun indicatore tra i Paesi.',
    studies:
      'Il livello tipico di ogni indicatore e quanto i Paesi si discostano da esso: la mediana è meno sensibile ai valori estremi della media, la deviazione standard misura la dispersione.',
    involves: [
      'PIL pro capite',
      'Spesa sanitaria',
      'Speranza di vita',
      'Mortalità infantile',
      'Risorse ospedaliere',
    ],
    dimensions: ['economia', 'spesa', 'risorse', 'esiti'],
  },
  {
    id: 'confronti',
    index: '02',
    name: 'Confronti internazionali',
    summary: 'Confronti tra Paesi con livelli di PIL e di risorse differenti.',
    what: 'Il confronto diretto tra Paesi caratterizzati da livelli diversi di ricchezza e di risorse sanitarie.',
    studies:
      'Come si posizionano i Paesi gli uni rispetto agli altri e se a condizioni economiche e dotazioni simili corrispondono esiti di salute simili.',
    involves: ['PIL pro capite', 'Spesa e finanziamento', 'Posti letto', 'Infermieri e ostetriche', 'Esiti di salute'],
    dimensions: ['economia', 'spesa', 'risorse', 'esiti'],
  },
  {
    id: 'correlazioni',
    index: '03',
    name: 'Analisi delle correlazioni',
    summary: 'Relazioni tra indicatori economici e indicatori sanitari.',
    what: 'La misura dell’intensità e del segno dell’associazione lineare tra coppie di indicatori.',
    studies:
      'Quali indicatori economici e sanitari tendono a variare insieme. Una correlazione descrive un’associazione e non implica, da sola, un rapporto di causa ed effetto.',
    involves: ['PIL pro capite', 'Spesa sanitaria', 'Risorse assistenziali', 'Esiti di salute'],
    dimensions: ['economia', 'spesa', 'risorse', 'esiti'],
  },
  {
    id: 'regressioni',
    index: '04',
    name: 'Regressioni',
    summary: 'Modelli tra variabili economiche, risorse ed esiti di salute.',
    what: 'La costruzione di modelli che descrivono come una variabile di esito varia al variare di una o più variabili esplicative.',
    studies:
      'Tre relazioni: PIL e speranza di vita; finanziamento sanitario e mortalità infantile; risorse disponibili e risultati di salute.',
    involves: ['PIL pro capite', 'Speranza di vita', 'Finanziamento sanitario', 'Mortalità infantile', 'Risorse disponibili'],
    dimensions: ['economia', 'spesa', 'risorse', 'esiti'],
  },
  {
    id: 'residui',
    index: '05',
    name: 'Analisi dei residui',
    summary: 'Paesi con esiti migliori o peggiori di quelli attesi.',
    what: 'Lo studio della differenza tra il valore osservato di un indicatore e il valore previsto dal modello di regressione.',
    studies:
      'Quali Paesi ottengono risultati di salute migliori o peggiori di quanto ci si attenderebbe dato il loro livello economico o di risorse.',
    involves: ['Esiti di salute osservati', 'Valori attesi dai modelli di regressione'],
    dimensions: ['esiti'],
  },
  {
    id: 'temporale',
    index: '06',
    name: 'Analisi temporale',
    summary: 'Evoluzione degli indicatori tra il 2000 e il 2023.',
    what: 'Lo studio delle serie storiche degli indicatori lungo l’intero periodo di osservazione.',
    studies:
      'Come sono cambiati nel tempo ricchezza, spesa, risorse ed esiti di salute, e se le distanze tra i Paesi si sono ridotte o ampliate.',
    involves: ['Tutti gli indicatori selezionati', 'Periodo 2000–2023'],
    dimensions: ['economia', 'spesa', 'risorse', 'esiti'],
  },
];

export const OBJECTIVES = [
  {
    title: 'Descrivere',
    text: 'Sintetizzare la situazione dei Paesi rispetto a ricchezza, spesa sanitaria, risorse ed esiti di salute.',
  },
  {
    title: 'Confrontare',
    text: 'Mettere a confronto Paesi con livelli di PIL e di risorse sanitarie differenti.',
  },
  {
    title: 'Mettere in relazione',
    text: 'Studiare le relazioni tra indicatori economici, finanziamento, dotazioni assistenziali ed esiti di salute.',
  },
  {
    title: 'Seguire nel tempo',
    text: 'Osservare l’evoluzione degli indicatori nell’arco di oltre vent’anni, dal 2000 al 2023.',
  },
];

export const RESEARCH_QUESTIONS = [
  'In che modo il livello di ricchezza di un Paese, misurato dal PIL pro capite, si associa alla speranza di vita della sua popolazione?',
  'Quale relazione esiste tra l’entità e la composizione del finanziamento sanitario e la mortalità infantile?',
  'In che misura le risorse disponibili — posti letto, infermieri e ostetriche — si riflettono nei risultati di salute?',
  'Quali Paesi raggiungono esiti di salute migliori o peggiori di quelli attesi in base alle loro condizioni economiche e alle loro risorse?',
  'Come sono cambiati questi indicatori tra il 2000 e il 2023?',
];
