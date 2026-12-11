/* Ekron landing: every word of the page, in English and Romanian, keyed by section.
 *
 * build.mjs renders index.template.html with these strings into static HTML: `{{ ui.hero.h1 }}` is filled at
 * build time, so every word is in the HTML the server sends. site.js only animates what is already there.
 *
 * Strings marked "placeholder" were written to stand in for copy on the approved design canvas that could not be
 * read while building. Replace them with the canvas copy before launch.
 *
 * Romanian uses the comma-below letters ș and ț, never the cedilla forms.
 */
window.EKRON_DATA = (function () {
  'use strict';

  var BOOK = 'https://calendly.com/armin-asgari2006/30min';
  var TRY = 'https://try.ekron.ai';
  var EMAIL = 'armin@ekron.ai';

  /* ------------------------------------------------------------------ EN */

  var en = {
    lang: 'en',
    path: '/',
    links: { book: BOOK, try: TRY, email: EMAIL },

    ui: {
      meta: {
        title: 'Ekron: AI employees for wholesale distributors',
        description: 'Ekron connects to your email, WhatsApp, phone and ERP, and its agents take orders, follow up with customers and answer the hard questions. A person approves every write. Free 30 day pilot.',
        ogAlt: 'Ekron: AI employees inside the workflows you already run. You approve.',
      },
      skip: 'Skip to the content',
      nav: {
        label: 'Main',
        home: 'Ekron home',
        how: 'How it works',
        team: 'AI employees',
        control: 'Control',
        pilot: 'Pilot',
        questions: 'Questions',
        roi: 'ROI calculator',
        live: 'Live demo',
        book: 'Book a demo',
      },

      hero: {
        eyebrow: 'AI-powered operations for wholesale distributors',
        h1: 'AI employees inside the workflows you already run.',
        h1em: 'You approve.',
        lead: 'Ekron connects to your email, WhatsApp, phone and ERP. Its agents take orders, follow up with customers and answer the questions that used to take a week. Nothing reaches your ERP until a person says yes.',
        book: 'Book a demo',
        try: 'Try the live demo',
        note: 'Free 30 day pilot on your own orders. No migration, and your team keeps the ERP it knows.',
      },

      ask: {
        label: 'Ask Ekron, an example with sample data',
        send: 'Send',
        examples: 'Examples with sample data',
        pause: 'Pause the examples',
        play: 'Play the examples',
        rhythmLabel: 'Ordered {full} weeks, smaller {half}, none {none}',
        legend: { full: 'Ordered', half: 'Smaller than usual', none: 'No order' },
        items: [
          {
            question: 'Turn the email from Bistro 21 into an order for Thursday.',
            answer: 'Bistro 21 asked for 3 products. Prices are from their price list, and every line is in stock.', /* placeholder */
            kind: 'table',
            cols: ['Product', 'Qty', 'Total'], /* placeholder */
            rows: [ /* placeholder */
              ['Mozzarella 2lb', '12', '$151.80'],
              ['Tomato passata 4lb, 6 pack', '4', '$69.40'],
              ['Olive oil 1qt, 6 pack', '2', '$87.60'],
            ],
            decision: 'Creates sales order SO-18422 in NetSuite as Ana Popescu. You can undo it until 18:00.',
            quiet: 'Edit lines',
            primary: 'Approve and create order',
          },
          {
            question: 'Which customers are ordering less this month? Draft them an offer.',
            answer: '6 customers ordered less than usual in the last 4 weeks. Each offer is for what they stopped buying.', /* placeholder */
            kind: 'rhythm',
            cols: ['Customer', 'Last 8 weeks', 'Offer'], /* placeholder */
            rows: [ /* placeholder */
              ['Green Basket', 'FFFFHHNN', '5% off olive oil'],
              ['La Strada', 'FFHFHNHN', 'Mozzarella, 12 for 11'],
              ['Corner Market', 'FFFHNHNN', 'Free delivery on Friday'],
            ],
            decision: 'Approving sends 6 offers on WhatsApp and email as Carlos Reyes.',
            quiet: 'See all 6',
            primary: 'Approve and send',
          },
          {
            question: 'What did each rep bring in this week, per visit?',
            answer: 'This week 4 reps made 61 visits and brought in $59,580.', /* placeholder */
            kind: 'table',
            cols: ['Rep', 'Visits', 'Per visit'],
            rows: [ /* placeholder */
              ['Ana Popescu', '18', '$1,240'],
              ['Victor Lungu', '14', '$1,010'],
              ['Ioana Marin', '16', '$860'],
              ['Mihai Stan', '13', '$720'],
            ],
            decision: 'I can send this to Dan Marin every Friday at 16:00.',
            quiet: 'Change the day',
            primary: 'Send every Friday',
          },
        ],
      },

      problem: {
        eyebrow: 'The problem',
        title: 'Behind the ERP, every process still runs by hand.',
        lead: 'Orders arrive by email, WhatsApp and phone, and someone retypes them. The questions that matter take a week of spreadsheets. Customers drift away before anyone notices.',
        facts: [
          { label: 'An order typed by hand', figure: '9 minutes', line: 'Read the message, find the customer, check prices and stock, key in every line.' },
          { label: 'The same order with Ekron', figure: 'Under 1 minute', line: 'Drafted, checked against the price list and waiting for one click.' },
          { label: 'From revisits and outreach', figure: '12% more revenue', line: 'When reps know who to visit and what to sell, before customers drift away.' },
        ],
      },

      how: {
        eyebrow: 'How it works',
        title: 'One brain that knows the whole business. Arms that do the work.',
        lead: 'Ekron connects to where work arrives, builds a live memory of your customers, prices and history, and puts agents on the jobs your team does by hand.',
        aria: 'Email, WhatsApp, phone and voice notes, PDFs and documents, and your ERP all feed one company memory, where every message is linked to its customer, order, price and invoice. From that memory, agents run the order desk, customer offers, weekly answers, stock forecasting and any job you describe. A person approves, and everything lands back in the ERP.',
        connects: 'Connects to',
        remembers: 'Remembers',
        does: 'Does the work',
        inputs: ['Email', 'WhatsApp', 'Phone and voice notes', 'PDFs and documents'],
        erp: 'Your ERP',
        memoryTitle: 'Company memory',
        memoryLine: 'Every message linked to its customer, order, price and invoice',
        agents: ['Order desk', 'Customer offers', 'Weekly answers', 'Stock forecasting'],
        open: 'Any job you describe',
        approve: 'A person approves. Everything lands back in the ERP.',
      },

      team: {
        eyebrow: 'Your AI employees',
        title: 'Brief them in plain words. They start the same day.',
        lead: 'Start with the three jobs most distributors hand over first. Then describe any other job and Ekron sets up an agent for it.',
        cards: [
          { glyph: 'phone-message', title: 'Order desk', body: 'Reads every email, WhatsApp, voice note and PDF, quotes from your price lists and drafts the order in your ERP.' },
          { glyph: 'layers', title: 'Data analyst', body: 'Answers the hard questions every Friday, forecasts stock and flags what needs a decision.' },
          { glyph: 'price-tag', title: 'Marketer', body: 'Spots customers ordering less, sends reorder reminders and offers, and tells reps where to go next.' },
          { glyph: 'agent', title: 'Any job you describe', body: '“Every Friday, find who didn’t order and email them an offer.” One sentence becomes an agent.' },
        ],
        next: 'Next on the team: dispatch, customer support and a supplier agent.',
      },

      work: {
        eyebrow: 'Watch an agent work',
        title: 'Every step written down. Every write approved.',
        lead: 'Each AI employee keeps a log you can read, and stops for a person before anything reaches your ERP or your customers.',
        tabsLabel: 'Agents at work',
        today: 'Today, sample data',
        demo: 'See it in the live demo',
        panels: [
          {
            tab: 'Orders from any channel',
            agent: 'Order desk',
            bullets: [ /* placeholder */
              'Reads email, WhatsApp, voice notes and PDFs',
              'Prices every line from the customer\'s own price list',
              'Drafts the order in your ERP and waits for a yes',
            ],
            rows: [
              { time: '07:42', icon: 'mail', title: 'Email from Bistro 21', line: 'Mozzarella, passata and olive oil for Thursday', tag: 'Read', tone: 'neutral' },
              { time: '07:42', icon: 'file-text', title: 'Matched 3 lines to their price list', line: 'Asked whether 4 means cases or packs of passata', tag: '1 question', tone: 'attention' },
              { time: '07:43', icon: 'send', title: 'Quote sent to Bistro 21 as a link', line: '$308.80, delivered Thursday before 11:00', tag: 'Sent', tone: 'neutral' },
              { time: '08:05', icon: 'message-circle', title: 'Bistro 21 confirmed on WhatsApp', line: 'Marco: 4 cases, and the rest as quoted', tag: 'Confirmed', tone: 'positive' },
              { time: '08:06', icon: 'circle-alert', title: 'Sales order SO-18422 drafted', line: 'Waiting for Ana to approve it in NetSuite', tag: 'To approve', tone: 'attention' },
              { time: '08:11', icon: 'circle-check', title: 'Ana approved. Order and invoice in the ERP', line: 'SO-18422 and invoice INV-20931, created as Ana Popescu', tag: 'In ERP', tone: 'positive' },
            ],
          },
          { /* placeholder: the whole panel */
            tab: 'Customers who order less',
            agent: 'Marketer',
            bullets: [
              'Compares each customer with their usual ordering rhythm',
              'Drafts an offer for what they stopped buying',
              'Sends only after a person approves',
            ],
            rows: [
              { time: '07:00', icon: 'trending-down', title: '6 customers ordering less', line: 'Compared with their usual last 8 weeks', tag: 'Found', tone: 'neutral' },
              { time: '07:01', icon: 'package', title: 'Green Basket stopped buying olive oil', line: 'Last ordered 3 weeks ago, usually every week', tag: 'Dropped', tone: 'attention' },
              { time: '07:03', icon: 'file-text', title: 'Drafted 6 offers', line: 'Each one for what that customer stopped buying', tag: 'To approve', tone: 'attention' },
              { time: '09:15', icon: 'send', title: 'Carlos approved 6 offers', line: 'Sent on WhatsApp and email as Carlos Reyes', tag: 'Sent', tone: 'positive' },
              { time: '11:40', icon: 'message-circle', title: 'La Strada said yes to the mozzarella', line: 'Order drafted for Thursday', tag: 'Reordered', tone: 'positive' },
              { time: '12:00', icon: 'bell', title: 'Reps told where to go next', line: 'Corner Market and Fresh Point added to Thursday\'s visits', tag: 'Planned', tone: 'neutral' },
            ],
          },
          { /* placeholder: the whole panel */
            tab: 'Answers every Friday',
            agent: 'Data analyst',
            bullets: [
              'Answers in plain words, with the numbers behind them',
              'Forecasts stock from what customers actually order',
              'Sends the same report every week, on the day you pick',
            ],
            rows: [
              { time: '15:00', icon: 'file-text', title: 'Read this week\'s orders and visits', line: 'From NetSuite and the reps\' visit notes', tag: 'Read', tone: 'neutral' },
              { time: '15:02', icon: 'chart-column', title: 'Revenue per visit, per rep', line: 'Ana leads with $1,240 a visit', tag: 'Done', tone: 'positive' },
              { time: '15:04', icon: 'package', title: 'Stock forecast for next week', line: 'Mozzarella runs out on Tuesday at this pace', tag: 'Runs out', tone: 'attention' },
              { time: '15:05', icon: 'circle-alert', title: '2 decisions for Dan', line: 'Reorder mozzarella, and a price increase from Lacto Sud', tag: 'To decide', tone: 'attention' },
              { time: '16:00', icon: 'send', title: 'Friday report sent to Dan Marin', line: 'By email, as every Friday at 16:00', tag: 'Sent', tone: 'positive' },
            ],
          },
        ],
      },

      control: {
        eyebrow: 'Control',
        title: 'Your team stays in charge.',
        lead: 'Ekron works like a careful new hire: it shows its work, asks before it acts and only sees what its job needs.',
        cards: [
          { icon: 'shield-check', title: 'Nothing written without a yes', body: 'Every write says what it will do, where and as whom, and waits for a person.' },
          { icon: 'list-checks', title: 'A log of every step', body: 'What the agent read, what it decided and who approved it, kept for every order.' },
          { icon: 'lock', title: 'Each agent sees only its job', body: 'Permissions per role, set the same way you set them for people on your team.' },
          { icon: 'server', title: 'Cloud or on-premise', body: 'With an on-premise ERP, a small connector runs next to your database. Nothing is opened to the internet.' },
        ],
      },

      pilot: {
        eyebrow: 'How you start',
        title: 'A free 30 day pilot, on your own orders.',
        lead: 'No migration and no contract to lock you in. Your ERP and your team\'s routine stay exactly as they are.',
        steps: [
          { n: '01', title: 'We connect', body: 'Your inbox, WhatsApp and ERP, read only at first. Ekron builds its memory of your customers and prices.' },
          { n: '02', title: 'Agents work beside your team', body: 'They draft every order, offer and answer, and your team compares them with their own work.' },
          { n: '03', title: 'You hand over the jobs', body: 'Pick what Ekron does from now on. Every write still waits for a person to approve it.' },
        ],
        close: 'At the end you get a report on your own business, and you decide.',
      },

      questions: {
        title: 'What distributors ask us first.',
        items: [
          { q: 'Do we have to change our ERP?', a: 'No. Ekron works on top of the ERP you run today. It reads from it and writes back through it, so your team keeps the system it knows.' },
          { q: 'Which ERPs does it work with?', a: 'Cloud or on-premise, a global suite or a local one, and spreadsheets if that is what you run. If it has an API, a database or an export, Ekron can connect to it.' },
          { q: 'Can Ekron change anything without us?', a: 'No. Every change is shown before it is written, the button says exactly what will happen, and a person approves it. You decide who on your team may approve what.' },
          { q: 'Does it replace our people?', a: 'No. It takes the retyping, the chasing and the weekly spreadsheets off their desks. Reps cover more customers, and what your best people know stays when someone leaves.' },
          { q: 'What happens to our data?', a: 'Ekron reads what it needs from your ERP, your messages and your documents, and writes back only what a person approves. With an on-premise ERP, a small connector runs next to your database.' },
          { q: 'How does the pilot work?', a: '30 days on your own orders, free and with no lock-in contract. We connect, the agents work beside your team, and you decide at the end.' },
        ],
      },

      contact: {
        title: 'See it on your own orders.',
        lead: 'Book 30 minutes with Armin. We look at how orders reach you today and show you the agents on your kind of work.',
        book: 'Book a demo',
        try: 'Try the live demo',
        write: 'Or write to',
      },

      footer: {
        label: 'Footer',
        live: 'Live demo',
        book: 'Book a demo',
        questions: 'Questions',
        roi: 'ROI calculator',
        copyright: '© 2026 Ekron',
      },
    },
  };

  /* ------------------------------------------------------------------ RO */

  var ro = {
    lang: 'ro',
    path: '/ro/',
    links: { book: BOOK, try: TRY, email: EMAIL },

    ui: {
      meta: {
        title: 'Ekron: angajați AI pentru distribuitorii en-gros',
        description: 'Ekron se conectează la emailul, WhatsApp-ul, telefonul și ERP-ul tău, iar agenții lui preiau comenzi, urmăresc clienții și răspund la întrebările grele. Un om aprobă fiecare scriere. Pilot gratuit de 30 de zile.',
        ogAlt: 'Ekron: angajați AI în fluxurile pe care le ai deja. Tu aprobi.',
      },
      skip: 'Sari la conținut',
      nav: {
        label: 'Principal',
        home: 'Ekron, pagina principală',
        how: 'Cum funcționează',
        team: 'Angajați AI',
        control: 'Control',
        pilot: 'Pilot',
        questions: 'Întrebări',
        roi: 'Calculator ROI',
        live: 'Demo live',
        book: 'Programează un demo',
      },

      hero: {
        eyebrow: 'Operațiuni cu AI pentru distribuitorii en-gros',
        h1: 'Angajați AI în fluxurile de lucru pe care le ai deja.',
        h1em: 'Tu aprobi.',
        lead: 'Ekron se conectează la emailul, WhatsApp-ul, telefonul și ERP-ul tău. Agenții lui preiau comenzi, urmăresc clienții și răspund la întrebările care durau o săptămână. Nimic nu ajunge în ERP până nu spune un om da.',
        book: 'Programează un demo',
        try: 'Încearcă demo-ul live',
        note: 'Pilot gratuit de 30 de zile, pe comenzile tale. Fără migrare, iar echipa ta păstrează ERP-ul pe care îl știe.',
      },

      ask: {
        label: 'Întreabă Ekron, un exemplu cu date de probă',
        send: 'Trimite',
        examples: 'Exemple cu date de probă',
        pause: 'Oprește exemplele',
        play: 'Pornește exemplele',
        rhythmLabel: 'A comandat {full} săptămâni, mai puțin {half}, deloc {none}',
        legend: { full: 'A comandat', half: 'Mai puțin decât de obicei', none: 'Fără comandă' },
        items: [
          {
            question: 'Transformă emailul de la Bistro 21 într-o comandă pentru joi.',
            answer: 'Bistro 21 a cerut 3 produse. Prețurile sunt din lista lor de prețuri și toate liniile sunt pe stoc.',
            kind: 'table',
            cols: ['Produs', 'Cant.', 'Total'],
            rows: [
              ['Mozzarella 2lb', '12', '$151.80'],
              ['Pasată de roșii 4lb, bax 6', '4', '$69.40'],
              ['Ulei de măsline 1qt, bax 6', '2', '$87.60'],
            ],
            decision: 'Creează comanda de vânzare SO-18422 în NetSuite ca Ana Popescu. O poți anula până la 18:00.',
            quiet: 'Modifică liniile',
            primary: 'Aprobă și creează comanda',
          },
          {
            question: 'Ce clienți comandă mai puțin luna asta? Pregătește-le o ofertă.',
            answer: '6 clienți au comandat mai puțin decât de obicei în ultimele 4 săptămâni. Fiecare ofertă e pentru ce au încetat să cumpere.',
            kind: 'rhythm',
            cols: ['Client', 'Ultimele 8 săptămâni', 'Ofertă'],
            rows: [
              ['Green Basket', 'FFFFHHNN', '5% reducere la ulei de măsline'],
              ['La Strada', 'FFHFHNHN', 'Mozzarella, 12 la preț de 11'],
              ['Corner Market', 'FFFHNHNN', 'Livrare gratuită vineri'],
            ],
            decision: 'Dacă aprobi, trimite 6 oferte pe WhatsApp și email ca Carlos Reyes.',
            quiet: 'Vezi toate 6',
            primary: 'Aprobă și trimite',
          },
          {
            question: 'Cât a adus fiecare agent de vânzări săptămâna asta, pe vizită?',
            answer: 'Săptămâna asta 4 agenți au făcut 61 de vizite și au adus $59,580.',
            kind: 'table',
            cols: ['Agent', 'Vizite', 'Pe vizită'],
            rows: [
              ['Ana Popescu', '18', '$1,240'],
              ['Victor Lungu', '14', '$1,010'],
              ['Ioana Marin', '16', '$860'],
              ['Mihai Stan', '13', '$720'],
            ],
            decision: 'Pot să-i trimit asta lui Dan Marin în fiecare vineri la 16:00.',
            quiet: 'Schimbă ziua',
            primary: 'Trimite în fiecare vineri',
          },
        ],
      },

      problem: {
        eyebrow: 'Problema',
        title: 'În spatele ERP-ului, fiecare proces încă merge de mână.',
        lead: 'Comenzile vin pe email, WhatsApp și telefon, iar cineva le tastează din nou. Întrebările care contează cer o săptămână de tabele. Clienții pleacă înainte să observe cineva.',
        facts: [
          { label: 'O comandă tastată de mână', figure: '9 minute', line: 'Citești mesajul, găsești clientul, verifici prețurile și stocul, introduci fiecare linie.' },
          { label: 'Aceeași comandă cu Ekron', figure: 'Sub 1 minut', line: 'Pregătită, verificată cu lista de prețuri și gata pentru un singur clic.' },
          { label: 'Din revizite și contactări', figure: '12% mai multe venituri', line: 'Când agenții știu pe cine să viziteze și ce să vândă, înainte să plece clienții.' },
        ],
      },

      how: {
        eyebrow: 'Cum funcționează',
        title: 'Un creier care știe toată afacerea. Brațe care fac munca.',
        lead: 'Ekron se conectează acolo unde vine munca, construiește o memorie vie a clienților, prețurilor și istoricului tău și pune agenți pe treburile pe care echipa le face de mână.',
        aria: 'Emailul, WhatsApp-ul, telefonul și notele vocale, PDF-urile și documentele, plus ERP-ul tău alimentează o singură memorie a companiei, unde fiecare mesaj e legat de clientul, comanda, prețul și factura lui. Din memoria asta, agenții se ocupă de comenzi, oferte pentru clienți, răspunsuri săptămânale, prognoza stocului și orice treabă descrii. Un om aprobă și totul ajunge înapoi în ERP.',
        connects: 'Se conectează la',
        remembers: 'Ține minte',
        does: 'Face munca',
        inputs: ['Email', 'WhatsApp', 'Telefon și note vocale', 'PDF-uri și documente'],
        erp: 'ERP-ul tău',
        memoryTitle: 'Memoria companiei',
        memoryLine: 'Fiecare mesaj legat de clientul, comanda, prețul și factura lui',
        agents: ['Preluare comenzi', 'Oferte pentru clienți', 'Răspunsuri săptămânale', 'Prognoza stocului'],
        open: 'Orice treabă descrii',
        approve: 'Un om aprobă. Totul ajunge înapoi în ERP.',
      },

      team: {
        eyebrow: 'Angajații tăi AI',
        title: 'Le explici în cuvinte simple. Încep în aceeași zi.',
        lead: 'Începe cu cele trei treburi pe care majoritatea distribuitorilor le predau primele. Apoi descrie orice altă treabă și Ekron îi pregătește un agent.',
        cards: [
          { glyph: 'phone-message', title: 'Preluare comenzi', body: 'Citește fiecare email, mesaj WhatsApp, notă vocală și PDF, ofertează din listele tale de prețuri și pregătește comanda în ERP.' },
          { glyph: 'layers', title: 'Analist de date', body: 'Răspunde vinerea la întrebările grele, prognozează stocul și semnalează ce cere o decizie.' },
          { glyph: 'price-tag', title: 'Marketer', body: 'Observă clienții care comandă mai puțin, trimite mementouri și oferte și le spune agenților unde să meargă.' },
          { glyph: 'agent', title: 'Orice treabă descrii', body: '„În fiecare vineri, găsește cine n-a comandat și trimite-le o ofertă pe email.” O propoziție devine un agent.' },
        ],
        next: 'Urmează în echipă: dispecerat, suport pentru clienți și un agent pentru furnizori.',
      },

      work: {
        eyebrow: 'Vezi un agent la lucru',
        title: 'Fiecare pas e scris. Fiecare scriere e aprobată.',
        lead: 'Fiecare angajat AI ține un jurnal pe care îl poți citi și se oprește la un om înainte ca ceva să ajungă în ERP sau la clienți.',
        tabsLabel: 'Agenți la lucru',
        today: 'Azi, date de probă',
        demo: 'Vezi-l în demo-ul live',
        panels: [
          {
            tab: 'Comenzi din orice canal',
            agent: 'Preluare comenzi',
            bullets: [
              'Citește emailuri, mesaje WhatsApp, note vocale și PDF-uri',
              'Pune prețul pe fiecare linie din lista clientului',
              'Pregătește comanda în ERP și așteaptă un da',
            ],
            rows: [
              { time: '07:42', icon: 'mail', title: 'Email de la Bistro 21', line: 'Mozzarella, pasată și ulei de măsline pentru joi', tag: 'Citit', tone: 'neutral' },
              { time: '07:42', icon: 'file-text', title: '3 linii potrivite cu lista lor de prețuri', line: 'A întrebat dacă 4 înseamnă baxuri sau pachete de pasată', tag: 'O întrebare', tone: 'attention' },
              { time: '07:43', icon: 'send', title: 'Ofertă trimisă la Bistro 21 ca link', line: '$308.80, livrare joi până la 11:00', tag: 'Trimisă', tone: 'neutral' },
              { time: '08:05', icon: 'message-circle', title: 'Bistro 21 a confirmat pe WhatsApp', line: 'Marco: 4 baxuri, restul cum ați ofertat', tag: 'Confirmată', tone: 'positive' },
              { time: '08:06', icon: 'circle-alert', title: 'Comanda de vânzare SO-18422 pregătită', line: 'Așteaptă ca Ana s-o aprobe în NetSuite', tag: 'De aprobat', tone: 'attention' },
              { time: '08:11', icon: 'circle-check', title: 'Ana a aprobat. Comanda și factura sunt în ERP', line: 'SO-18422 și factura INV-20931, create ca Ana Popescu', tag: 'În ERP', tone: 'positive' },
            ],
          },
          {
            tab: 'Clienți care comandă mai puțin',
            agent: 'Marketer',
            bullets: [
              'Compară fiecare client cu ritmul lui obișnuit de comenzi',
              'Pregătește o ofertă pentru ce a încetat să cumpere',
              'Trimite doar după ce aprobă un om',
            ],
            rows: [
              { time: '07:00', icon: 'trending-down', title: '6 clienți comandă mai puțin', line: 'Comparat cu ultimele lor 8 săptămâni obișnuite', tag: 'Găsiți', tone: 'neutral' },
              { time: '07:01', icon: 'package', title: 'Green Basket nu mai cumpără ulei de măsline', line: 'Ultima comandă acum 3 săptămâni, de obicei săptămânal', tag: 'Oprit', tone: 'attention' },
              { time: '07:03', icon: 'file-text', title: '6 oferte pregătite', line: 'Fiecare pentru ce a încetat clientul să cumpere', tag: 'De aprobat', tone: 'attention' },
              { time: '09:15', icon: 'send', title: 'Carlos a aprobat 6 oferte', line: 'Trimise pe WhatsApp și email ca Carlos Reyes', tag: 'Trimise', tone: 'positive' },
              { time: '11:40', icon: 'message-circle', title: 'La Strada a spus da la mozzarella', line: 'Comandă pregătită pentru joi', tag: 'Recomandat', tone: 'positive' },
              { time: '12:00', icon: 'bell', title: 'Agenții știu unde să meargă', line: 'Corner Market și Fresh Point adăugate la vizitele de joi', tag: 'Planificat', tone: 'neutral' },
            ],
          },
          {
            tab: 'Răspunsuri în fiecare vineri',
            agent: 'Analist de date',
            bullets: [
              'Răspunde în cuvinte simple, cu cifrele din spate',
              'Prognozează stocul din ce comandă de fapt clienții',
              'Trimite același raport în fiecare săptămână, în ziua aleasă de tine',
            ],
            rows: [
              { time: '15:00', icon: 'file-text', title: 'A citit comenzile și vizitele săptămânii', line: 'Din NetSuite și notele de vizită ale agenților', tag: 'Citit', tone: 'neutral' },
              { time: '15:02', icon: 'chart-column', title: 'Venit pe vizită, pe agent', line: 'Ana conduce cu $1,240 pe vizită', tag: 'Gata', tone: 'positive' },
              { time: '15:04', icon: 'package', title: 'Prognoza stocului pentru săptămâna viitoare', line: 'Mozzarella se termină marți în ritmul ăsta', tag: 'Se termină', tone: 'attention' },
              { time: '15:05', icon: 'circle-alert', title: '2 decizii pentru Dan', line: 'Recomandă mozzarella și o scumpire de la Lacto Sud', tag: 'De decis', tone: 'attention' },
              { time: '16:00', icon: 'send', title: 'Raportul de vineri trimis lui Dan Marin', line: 'Pe email, ca în fiecare vineri la 16:00', tag: 'Trimis', tone: 'positive' },
            ],
          },
        ],
      },

      control: {
        eyebrow: 'Control',
        title: 'Echipa ta rămâne la comandă.',
        lead: 'Ekron lucrează ca un angajat nou și atent: își arată munca, întreabă înainte să acționeze și vede doar ce îi trebuie pentru treaba lui.',
        cards: [
          { icon: 'shield-check', title: 'Nimic scris fără un da', body: 'Fiecare scriere spune ce va face, unde și în numele cui, și așteaptă un om.' },
          { icon: 'list-checks', title: 'Un jurnal al fiecărui pas', body: 'Ce a citit agentul, ce a decis și cine a aprobat, păstrat pentru fiecare comandă.' },
          { icon: 'lock', title: 'Fiecare agent vede doar treaba lui', body: 'Permisiuni pe rol, setate la fel cum le setezi pentru oamenii din echipă.' },
          { icon: 'server', title: 'În cloud sau on-premise', body: 'Cu un ERP on-premise, un conector mic rulează lângă baza ta de date. Nimic nu e deschis spre internet.' },
        ],
      },

      pilot: {
        eyebrow: 'Cum începi',
        title: 'Un pilot gratuit de 30 de zile, pe comenzile tale.',
        lead: 'Fără migrare și fără contract care să te lege. ERP-ul și rutina echipei tale rămân exact cum sunt.',
        steps: [
          { n: '01', title: 'Ne conectăm', body: 'Inboxul, WhatsApp-ul și ERP-ul tău, la început doar în citire. Ekron își construiește memoria clienților și prețurilor tale.' },
          { n: '02', title: 'Agenții lucrează lângă echipa ta', body: 'Pregătesc fiecare comandă, ofertă și răspuns, iar echipa le compară cu propria muncă.' },
          { n: '03', title: 'Predai treburile', body: 'Alegi ce face Ekron de acum. Fiecare scriere tot așteaptă aprobarea unui om.' },
        ],
        close: 'La final primești un raport despre propria afacere și decizi tu.',
      },

      questions: {
        title: 'Ce ne întreabă distribuitorii mai întâi.',
        items: [
          { q: 'Trebuie să ne schimbăm ERP-ul?', a: 'Nu. Ekron lucrează peste ERP-ul pe care îl folosești azi. Citește din el și scrie înapoi prin el, așa că echipa păstrează sistemul pe care îl știe.' },
          { q: 'Cu ce ERP-uri funcționează?', a: 'În cloud sau on-premise, o suită globală sau una locală, și tabele dacă asta folosești. Dacă are un API, o bază de date sau un export, Ekron se poate conecta.' },
          { q: 'Poate Ekron să schimbe ceva fără noi?', a: 'Nu. Fiecare schimbare e arătată înainte să fie scrisă, butonul spune exact ce se va întâmpla și un om o aprobă. Tu decizi cine din echipă poate aproba ce.' },
          { q: 'Ne înlocuiește oamenii?', a: 'Nu. Le ia de pe birou tastarea, urmăririle și tabelele săptămânale. Agenții de vânzări acoperă mai mulți clienți, iar ce știu cei mai buni oameni ai tăi rămâne când pleacă cineva.' },
          { q: 'Ce se întâmplă cu datele noastre?', a: 'Ekron citește ce îi trebuie din ERP, din mesaje și din documente și scrie înapoi doar ce aprobă un om. Cu un ERP on-premise, un conector mic rulează lângă baza ta de date.' },
          { q: 'Cum funcționează pilotul?', a: '30 de zile pe comenzile tale, gratuit și fără contract care să te lege. Ne conectăm, agenții lucrează lângă echipa ta, iar la final decizi tu.' },
        ],
      },

      contact: {
        title: 'Vezi-l pe comenzile tale.',
        lead: 'Programează 30 de minute cu Armin. Ne uităm cum îți ajung comenzile azi și îți arătăm agenții pe genul tău de muncă.',
        book: 'Programează un demo',
        try: 'Încearcă demo-ul live',
        write: 'Sau scrie la',
      },

      footer: {
        label: 'Subsol',
        live: 'Demo live',
        book: 'Programează un demo',
        questions: 'Întrebări',
        roi: 'Calculator ROI',
        copyright: '© 2026 Ekron',
      },
    },
  };

  return { en: en, ro: ro };
})();
