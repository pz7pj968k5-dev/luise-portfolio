/* Portfolio interactions: filters, project detail window, image zoom and language selector. */
document.addEventListener('DOMContentLoaded', () => {

  // PROJECT FILTER
  const filterButtons = document.querySelectorAll('.filters button');
  const projects = document.querySelectorAll('.project');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || button.dataset.cat || button.textContent.trim().toLowerCase();

      filterButtons.forEach(item => {
        item.classList.toggle('active', item === button);
      });

      projects.forEach(project => {
        const category = project.dataset.cat || '';
        const showAll = filter === 'all' || filter.includes('alle') || filter.includes('all');
        project.hidden = !(showAll || category === filter);
      });
    });
  });


  // PROJECT DETAILS
  const dialog = document.querySelector('#detail');
  const detailArt = document.querySelector('#detailArt');
  const detailKicker = document.querySelector('#detailKicker');
  const detailTitle = document.querySelector('#detailTitle');
  const detailDescription = document.querySelector('#detailDescription');
  const detailTools = document.querySelector('#detailTools');

  const projectInfo = {
    city: [
      '01 / GRAFIKDESIGN',
      'Düsseldorf – Stadt, Architektur und Perspektiven',
      'Eine visuelle Sammlung verschiedener Orte und architektonischer Eindrücke. Die Gestaltung verbindet Bildauswahl, Komposition und Typografie.',
      'Grafikdesign · Layout · Bildgestaltung'
    ],
    kusama: [
      '02 / PLAKATGESTALTUNG',
      'Yayoi Kusama',
      'Eine Plakatgestaltung mit einem grafischen Spiel aus Punkten, Farbe und Typografie.',
      'Illustrator · Typografie · Farbkonzept'
    ],
    book: [
      '03 / EDITORIAL DESIGN',
      'Mein Kochbuch',
      'Ein Editorial-Projekt mit einem eigenständigen Cover- und Gestaltungskonzept.',
      'Editorial Design · Layout · Typografie'
    ],
    vase: [
      '04 / 3D-GESTALTUNG',
      'Vasenstudie',
      'Eine digitale Studie zu Form, Proportion und Materialwirkung.',
      '3D-Modellierung · Formstudie'
    ],
    jar: [
      '05 / BILDGESTALTUNG',
      'A World in a Jar',
      'Eine visuelle Arbeit rund um Produktinszenierung und Bildsprache.',
      'Bildgestaltung · Komposition'
    ],
    soda: [
      '06 / PRODUKTDESIGN',
      'Wassersprudler',
      'Eine Produktidee mit Fokus auf Form, Funktion und visueller Präsentation.',
      'Produktgestaltung · 3D'
    ],
    stadium: [
      '07 / ARCHITEKTUR',
      'Fortuna Stadion',
      'Eine räumliche Gestaltung und Darstellung eines Stadionmodells.',
      '3D-Modellierung · Architektur'
    ],
    tiny: [
      '08 / ARCHITEKTUR',
      'Tiny House',
      'Ein kompaktes Wohnkonzept, bei dem Fläche, Funktion und Gestaltung zusammenspielen.',
      'Raumkonzept · Architektur · 3D'
    ],
    logo: [
      '09 / CORPORATE DESIGN',
      'Logo Redesign',
      'Eine gestalterische Überarbeitung mit Fokus auf Wiedererkennbarkeit und Typografie.',
      'Logoentwicklung · Grafikdesign'
    ],
    colour: [
      '10 / EXPERIMENT',
      'Farbexperimente',
      'Eine Reihe von Farb- und Kompositionsstudien mit unterschiedlichen Farbkombinationen.',
      'Farbe · Komposition · Prozess'
    ],
    interior: [
      '11 / INTERIOR DESIGN',
      'Wohnung – Interior Design',
      'Ein Einrichtungskonzept mit verschiedenen Ansichten und einer abgestimmten Raumwirkung.',
      'Interior Design · Raumgestaltung'
    ],

    film: [
      '12 / FILM',
      'Wer soll ich sein? – Das Bewerbungsgespräch',
      'Ein filmisches Projekt über Selbstwahrnehmung, Erwartungen und die Frage, wie man sich selbst präsentiert. Durch Perspektivwechsel, Inszenierung und Schnitt entsteht ein Bewerbungsgespräch, das zunächst humorvoll beginnt und zunehmend eine ernstere Ebene zeigt.',
      'Film · Schnitt · Konzept',
      'https://youtu.be/3UUcUoHv2Kk?si=9DfX6LHahW-G_mEo'
    ]
  };


  // OPEN PROJECT WINDOW
  document.querySelectorAll('[data-id]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.id;
      const info = projectInfo[id];

      if (!info || !dialog) return;

      const card = trigger.closest('.project');

      detailArt.replaceChildren();
      detailArt.classList.toggle('film-detail-art', id === 'film');


      if (id === 'film') {
        const cover = document.createElement('img');
        cover.src = 'https://img.youtube.com/vi/3UUcUoHv2Kk/hqdefault.jpg';
        cover.alt = 'Vorschaubild des Films Wer soll ich sein?';
        cover.className = 'poster-detail-image';
        detailArt.append(cover);
      } else {

        const videoLink = document.createElement('a');
        videoLink.href = info[4];
        videoLink.textContent = 'VIDEO AUF YOUTUBE ÖFFNEN ↗';
        videoLink.target = '_blank';
        videoLink.rel = 'noopener noreferrer';

        detailTools.append(videoLink);

        const image = card?.querySelector('.art img');

        if (image) {
          const enlarged = document.createElement('img');
          enlarged.src = image.src;
          enlarged.alt = image.alt || info[1];
          enlarged.className = 'poster-detail-image';
          detailArt.append(enlarged);

        } else if (card) {
          const art = card.querySelector('.art')?.cloneNode(true);

          if (art) {
            art.removeAttribute('data-id');
            art.querySelectorAll('button').forEach(el => {
              el.removeAttribute('data-id');
            });
            detailArt.append(art);
          }
        }
      }

      detailKicker.textContent = info[0];
      detailTitle.textContent = info[1];
      detailDescription.textContent = info[2];


      detailKicker.textContent = info[0];
      detailTitle.textContent = info[1];
      detailDescription.textContent = info[2];

      detailTools.replaceChildren();
      detailTools.append(document.createTextNode(info[3] || ''));

      if (id === 'film') {
        const video = document.createElement('iframe');

        video.src = 'https://www.youtube.com/embed/3UUcUoHv2Kk';
        video.title = 'Wer soll ich sein? – Das Bewerbungsgespräch';
        video.className = 'project-video-embed';
        video.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        video.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        video.setAttribute('allowfullscreen', '');

        detailTools.append(video);
      }

      dialog.showModal();
    });
  });

  // CLOSE PROJECT WINDOW
  document.querySelector('.close')?.addEventListener('click', () => {
    dialog?.close();
  });

  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });


  // IMAGE ZOOM
  const imageDialog = document.createElement('dialog');
  imageDialog.className = 'poster-viewer';

  imageDialog.innerHTML = `
    <button class="poster-close" type="button" aria-label="Schließen">×</button>
    <img alt="Vergrößerte Ansicht">
  `;

  document.body.append(imageDialog);

  const zoomImage = imageDialog.querySelector('img');

  imageDialog.querySelector('button').addEventListener('click', () => {
    imageDialog.close();
  });

  imageDialog.addEventListener('click', event => {
    if (event.target === imageDialog) imageDialog.close();
  });

  document.querySelectorAll(
    '.sketch img, .city-gallery img, .colour-gallery img, .interior-gallery img, .experience-image img'
  ).forEach(img => {
    img.addEventListener('click', () => {
      zoomImage.src = img.src;
      zoomImage.alt = img.alt || 'Bild';
      imageDialog.showModal();
    });
  });


  // LANGUAGE SELECTOR
  const languageSelect = document.querySelector('#language');
  const translations = {
    en: [
      ['nav a', ['Work', 'Sketches', 'Your style', 'Experience', 'Education', 'About me', 'Contact']],
      ['.small-overline', ['HELLO, I’M LUISE.']],
      ['.intro-title h1', ['PORTFOLIO.<br><i>LUISE GERBER</i>']],
      ['.intro-side p', ['Graphic design, images, spaces and everything in between. Here I collect projects, experiments and things that spark my curiosity.']],
      ['.intro-bottom span:first-child', ['KEEP EXPLORING ↓']],
      ['.work .section-head h2', ['Selected<br><i>work.</i>']],
      ['.work .section-head p', ['Different tasks, techniques and ideas. Every project has its own little character.']],
      ['.filters button', ['All 12', 'Graphic design', '3D & Object', 'Editorial', 'Image & Film', 'Experiments']],
      ['.view', Array(12).fill('View project ↗')],
      ['#notizen .section-head h2', ['Ideas on<br><i>paper.</i>']],
      ['#notizen .section-head p', ['Not every idea starts on a screen. Here I show drawings, first drafts and analogue experiments from my sketchbook.']],
      ['.visitor-lab .section-head h2', ['What’s<br><i>your style?</i>']],
      ['.visitor-lab .section-head p', ['Everyone sees design differently. Choose what appeals to you spontaneously and discover your creative side.']],
      ['.visitor-card summary strong', ['Bold.', 'Minimal.', 'Playful.']],
      ['.visitor-card summary small', ['Colour, contrast and bold shapes ↗', 'Calm, order and details ↗', 'Experiments and new perspectives ↗']],
      ['.visitor-card > p', ['You like strong colours, clear statements and designs that stand out immediately.', 'You like clean lines, carefully chosen details and designs that leave room to breathe.', 'You enjoy trying new things, combining the unexpected and experimenting.']],
      ['.experience .section-head h2', ['A look into<br><i>professional practice.</i>']],
      ['.experience .section-head p', ['Discovering new fields of work, gaining practical experience and exploring design beyond everyday school life.']],
      ['.experience-card:nth-child(1) .experience-info > p:not(.experience-date)', ['An internship in architecture as part of my studies at Semper Berufskolleg, offering insights into workflows and creative planning processes.']],
      ['.experience-card:nth-child(2) .experience-info > p:not(.experience-date)', ['An internship in visual merchandising, exploring the visual presentation of fashion, shop windows, mannequins and products.']],
      ['.experience-card:nth-child(3) .experience-info > p:not(.experience-date)', ['Insights into everyday educational work and first practical experiences in childcare and working with children.']],
      ['.education .section-head h2', ['My journey<br><i>so far.</i>']],
      ['.education .section-head p', ['The stages of my education and the foundations for my future in design and creativity.']],
      ['.education-item:nth-child(1) p', ['My primary school years.']],
      ['.education-item:nth-child(2) p', ['Düsseldorf · Secondary school leaving certificate']],
      ['.education-item:nth-child(3) p', ['Design Technical Assistant (GTA) training and university of applied sciences entrance qualification – expected graduation in 2027.']],
      ['.about-grid h2', ['Hi, I’m<br><i>Luise.</i>']],
      ['.about-lead', ['I like ideas that are allowed to evolve — and design that doesn’t take itself too seriously.']],
      ['.about-copy p:nth-child(2)', ['I’m interested in graphic design, visual communication, photography, spaces and product design. I enjoy exploring different techniques in my work and combining digital design with my own ideas and observations.']],
      ['.about-copy p:nth-child(3)', ['This portfolio grows with me. It shows not only finished results, but also my curiosity about new topics and ways of working.']],
      ['.about-bottom span:nth-child(2)', ['ALWAYS LOOKING FOR IDEAS']],
      ['.contact h2', ['Let’s<br><i>talk.</i>']],
      ['.contact-right > p:first-child', ['Would you like to learn more about a project or see more of my work? Feel free to send me an email.']],
      ['.contact-small', ['For enquiries, conversations and further project information.']],
      ['footer a:last-child', ['BACK TO TOP ↑']],
      ['.lang-label', ['LANGUAGE']]
    ],

    fr: [
      ['nav a', ['Projets', 'Croquis', 'Votre style', 'Expérience', 'Formation', 'À propos', 'Contact']],
      ['.small-overline', ['BONJOUR, JE SUIS LUISE.']],
      ['.intro-title h1', ['PORTFOLIO.<br><i>LUISE GERBER</i>']],
      ['.intro-side p', ['Graphisme, images, espaces et tout ce qui se trouve entre les deux. Je rassemble ici mes projets, mes essais et les choses qui éveillent ma curiosité.']],
      ['.intro-bottom span:first-child', ['CONTINUER À DÉCOUVRIR ↓']],
      ['.work .section-head h2', ['Une sélection<br><i>de projets.</i>']],
      ['.work .section-head p', ['Des sujets, des techniques et des idées variés. Chaque projet a son propre caractère.']],
      ['.filters button', ['Les 12', 'Graphisme', '3D & objet', 'Éditorial', 'Image & film', 'Expérimentations']],
      ['.view', Array(12).fill('Voir le projet ↗')],
      ['#notizen .section-head h2', ['Des idées sur<br><i>papier.</i>']],
      ['#notizen .section-head p', ['Toutes les idées ne commencent pas sur un écran. Voici des dessins, des premières esquisses et des expérimentations réalisées dans mon carnet.']],
      ['.visitor-lab .section-head h2', ['Quel est<br><i>ton style ?</i>']],
      ['.visitor-lab .section-head p', ['Chacun voit le design différemment. Choisis spontanément ce qui te plaît et découvre ton côté créatif.']],
      ['.visitor-card summary strong', ['Audacieux.', 'Minimaliste.', 'Ludique.']],
      ['.visitor-card summary small', ['Couleurs, contrastes et grandes formes ↗', 'Calme, ordre et détails ↗', 'Expériences et nouvelles perspectives ↗']],
      ['.visitor-card > p', ['Tu aimes les couleurs fortes, les messages clairs et les designs qui attirent immédiatement le regard.', 'Tu aimes les lignes épurées, les détails choisis et les designs qui laissent respirer.', 'Tu aimes essayer de nouvelles choses, associer l’inattendu et expérimenter.']],
      ['.experience .section-head h2', ['Découvrir<br><i>la pratique.</i>']],
      ['.experience .section-head p', ['Découvrir de nouveaux domaines, acquérir une expérience pratique et explorer la création en dehors du cadre scolaire.']],
      ['.experience-card:nth-child(1) .experience-info > p:not(.experience-date)', ['Stage en architecture dans le cadre de ma formation au Semper Berufskolleg, avec un aperçu des méthodes de travail et des processus créatifs de planification.']],
      ['.experience-card:nth-child(2) .experience-info > p:not(.experience-date)', ['Stage en visual merchandising : présentation visuelle de la mode, vitrines, mannequins et mise en valeur des produits.']],
      ['.experience-card:nth-child(3) .experience-info > p:not(.experience-date)', ['Découverte du quotidien pédagogique et premières expériences pratiques dans l’accompagnement et le contact avec les enfants.']],
      ['.education .section-head h2', ['Mon parcours<br><i>jusqu’ici.</i>']],
      ['.education .section-head p', ['Les étapes de mon parcours scolaire et les bases de mon avenir dans le design et la créativité.']],
      ['.education-item:nth-child(1) p', ['Mes années à l’école primaire.']],
      ['.education-item:nth-child(2) p', ['Düsseldorf · Diplôme de fin d’études secondaires']],
      ['.education-item:nth-child(3) p', ['Formation d’assistante technique en design (GTA) et qualification d’accès aux études supérieures spécialisées – diplôme prévu en 2027.']],
      ['.about-grid h2', ['Bonjour, je suis<br><i>Luise.</i>']],
      ['.about-lead', ['J’aime les idées qui peuvent évoluer — et le design qui ne se prend pas trop au sérieux.']],
      ['.about-copy p:nth-child(2)', ['Je m’intéresse au graphisme, à la communication visuelle, à la photographie, aux espaces et au design de produits. J’aime essayer différentes techniques et associer la création numérique à mes propres idées et observations.']],
      ['.about-copy p:nth-child(3)', ['Ce portfolio évolue avec moi. Il présente non seulement des résultats terminés, mais aussi ma curiosité pour de nouveaux sujets et méthodes de travail.']],
      ['.about-bottom span:nth-child(2)', ['TOUJOURS À LA RECHERCHE D’IDÉES']],
      ['.contact h2', ['Et si on<br><i>discutait ?</i>']],
      ['.contact-right > p:first-child', ['Tu souhaites en savoir plus sur un projet ou découvrir davantage mon travail ? N’hésite pas à m’envoyer un e-mail.']],
      ['.contact-small', ['Pour les demandes, les échanges et toute information complémentaire sur les projets.']],
      ['footer a:last-child', ['RETOUR EN HAUT ↑']],
      ['.lang-label', ['LANGUE']]
    ], it: [
      ['nav a', ['Progetti', 'Schizzi', 'Il tuo stile', 'Esperienza', 'Formazione', 'Chi sono', 'Contatti']],
      ['.small-overline', ['CIAO, SONO LUISE.']],
      ['.intro-title h1', ['PORTFOLIO.<br><i>LUISE GERBER</i>']],
      ['.intro-side p', ['Grafica, immagini, spazi e tutto ciò che sta nel mezzo. Qui raccolgo progetti, esperimenti e cose che stimolano la mia curiosità.']],
      ['.intro-bottom span:first-child', ['CONTINUA A ESPLORARE ↓']],
      ['.work .section-head h2', ['Una selezione<br><i>di progetti.</i>']],
      ['.work .section-head p', ['Compiti, tecniche e idee diverse. Ogni progetto ha il suo carattere.']],
      ['.filters button', ['Tutti e 12', 'Grafica', '3D e oggetti', 'Editoriale', 'Immagine e film', 'Esperimenti']],
      ['.view', Array(12).fill('Vedi progetto ↗')],
      ['#notizen .section-head h2', ['Idee su<br><i>carta.</i>']],
      ['#notizen .section-head p', ['Non tutte le idee iniziano davanti a uno schermo. Qui mostro disegni, prime bozze ed esperimenti analogici dal mio sketchbook.']],
      ['.visitor-lab .section-head h2', ['Qual è<br><i>il tuo stile?</i>']],
      ['.visitor-lab .section-head p', ['Ognuno vede il design in modo diverso. Scegli ciò che ti colpisce e scopri il tuo lato creativo.']],
      ['.visitor-card summary strong', ['Audace.', 'Essenziale.', 'Giocoso.']],
      ['.visitor-card summary small', ['Colore, contrasto e grandi forme ↗', 'Calma, ordine e dettagli ↗', 'Esperimenti e nuove prospettive ↗']],
      ['.visitor-card > p', ['Ti piacciono i colori intensi, le idee chiare e i design che attirano subito l’attenzione.', 'Ti piacciono le linee pulite, i dettagli selezionati e i design che lasciano spazio.', 'Ti piace provare cose nuove, combinare elementi inaspettati e sperimentare.']],
      ['.experience .section-head h2', ['Uno sguardo<br><i>alla pratica.</i>']],
      ['.experience .section-head p', ['Scoprire nuovi ambiti professionali, acquisire esperienza pratica e vivere il design anche al di fuori della scuola.']],
      ['.experience-card:nth-child(1) .experience-info > p:not(.experience-date)', ['Tirocinio nel settore dell’architettura nell’ambito della mia formazione presso il Semper Berufskolleg, con uno sguardo ai processi di lavoro e alla progettazione creativa.']],
      ['.experience-card:nth-child(2) .experience-info > p:not(.experience-date)', ['Tirocinio nel visual merchandising, con esperienze nella presentazione visiva della moda, delle vetrine, dei manichini e dei prodotti.']],
      ['.experience-card:nth-child(3) .experience-info > p:not(.experience-date)', ['Uno sguardo alla quotidianità educativa e prime esperienze pratiche nell’assistenza e nel rapporto con i bambini.']],
      ['.education .section-head h2', ['Il mio percorso<br><i>finora.</i>']],
      ['.education .section-head p', ['Le tappe del mio percorso scolastico e le basi per il mio futuro nel design e nella creatività.']],
      ['.education-item:nth-child(1) p', ['I miei anni alla scuola primaria.']],
      ['.education-item:nth-child(2) p', ['Düsseldorf · Diploma di scuola secondaria']],
      ['.education-item:nth-child(3) p', ['Formazione come assistente tecnico di progettazione (GTA) e qualifica di accesso all’università – diploma previsto nel 2027.']],
      ['.about-grid h2', ['Ciao, sono<br><i>Luise.</i>']],
      ['.about-lead', ['Mi piacciono le idee che possono evolversi — e il design che non si prende troppo sul serio.']],
      ['.about-copy p:nth-child(2)', ['Mi interessano il graphic design, la comunicazione visiva, la fotografia, gli spazi e il design dei prodotti. Nei miei lavori mi piace sperimentare tecniche diverse e unire la progettazione digitale alle mie idee e osservazioni.']],
      ['.about-copy p:nth-child(3)', ['Questo portfolio cresce insieme a me. Mostra non solo i risultati finali, ma anche la mia curiosità verso nuovi temi e modi di lavorare.']],
      ['.about-bottom span:nth-child(2)', ['SEMPRE ALLA RICERCA DI IDEE']],
      ['.contact h2', ['Parliamone<br><i>insieme.</i>']],
      ['.contact-right > p:first-child', ['Vuoi saperne di più su un progetto o vedere altri miei lavori? Scrivimi volentieri un’e-mail.']],
      ['.contact-small', ['Per richieste, scambi e ulteriori informazioni sui progetti.']],
      ['footer a:last-child', ['TORNA IN ALTO ↑']],
      ['.lang-label', ['LINGUA']]
    ],

    zh: [
      ['nav a', ['作品', '草图', '你的风格', '实践经历', '教育经历', '关于我', '联系']],
      ['.small-overline', ['你好，我是 LUISE。']],
      ['.intro-title h1', ['PORTFOLIO.<br><i>LUISE GERBER</i>']],
      ['.intro-side p', ['平面设计、图像、空间，以及它们之间的一切。这里收集了我的作品、尝试和所有激发我好奇心的事物。']],
      ['.intro-bottom span:first-child', ['继续探索 ↓']],
      ['.work .section-head h2', ['精选<br><i>作品。</i>']],
      ['.work .section-head p', ['不同的任务、技巧与创意。每个项目都有自己的个性。']],
      ['.filters button', ['全部 12 个', '平面设计', '3D 与物件', '编辑设计', '图像与影片', '实验']],
      ['.view', Array(12).fill('查看项目 ↗')],
      ['#notizen .section-head h2', ['纸上的<br><i>创意。</i>']],
      ['#notizen .section-head p', ['并非每个想法都始于屏幕。这里展示我的速写本中的绘画、初步构思和手工实验。']],
      ['.visitor-lab .section-head h2', ['你的<br><i>风格是什么？</i>']],
      ['.visitor-lab .section-head p', ['每个人对设计都有不同的理解。选择最吸引你的风格，发现自己的创意一面。']],
      ['.visitor-card summary strong', ['大胆。', '极简。', '活泼。']],
      ['.visitor-card summary small', ['色彩、对比与大胆造型 ↗', '宁静、秩序与细节 ↗', '实验与全新视角 ↗']],
      ['.visitor-card > p', ['你喜欢鲜明的色彩、清晰的表达，以及令人一眼注意到的设计。', '你喜欢简洁的线条、精心挑选的细节，以及留有呼吸空间的设计。', '你喜欢尝试新事物、组合意想不到的元素并不断实验。']],
      ['.experience .section-head h2', ['实践中的<br><i>体验。</i>']],
      ['.experience .section-head p', ['了解新的工作领域，积累实践经验，并在校园生活之外体验设计。']],
      ['.experience-card:nth-child(1) .experience-info > p:not(.experience-date)', ['这是我在 Semper Berufskolleg 学习期间进行的建筑实习，让我了解了工作流程和创意规划过程。']],
      ['.experience-card:nth-child(2) .experience-info > p:not(.experience-date)', ['在 Max Mara 进行视觉陈列实习，了解时尚、橱窗、模特和商品的视觉展示。']],
      ['.experience-card:nth-child(3) .experience-info > p:not(.experience-date)', ['了解幼儿园的教育日常，并首次获得儿童照护及与儿童相处的实践经验。']],
      ['.education .section-head h2', ['我的成长<br><i>历程。</i>']],
      ['.education .section-head p', ['我的求学经历，以及我在设计与创意领域继续发展的基础。']],
      ['.education-item:nth-child(1) p', ['我的小学时光。']],
      ['.education-item:nth-child(2) p', ['杜塞尔多夫 · 中学毕业证书']],
      ['.education-item:nth-child(3) p', ['设计技术助理（GTA）培训及应用科学大学入学资格，预计于 2027 年毕业。']],
      ['.about-grid h2', ['你好，我是<br><i>Luise。</i>']],
      ['.about-lead', ['我喜欢不断发展的创意，也喜欢不把一切看得过于严肃的设计。']],
      ['.about-copy p:nth-child(2)', ['我对平面设计、视觉传达、摄影、空间和产品设计感兴趣。在作品中，我喜欢尝试不同的技巧，并将数字设计与自己的想法和观察结合起来。']],
      ['.about-copy p:nth-child(3)', ['这个作品集会与我一起成长。它不仅展示完成的成果，也体现了我对新主题和工作方式的好奇心。']],
      ['.about-bottom span:nth-child(2)', ['始终寻找灵感']],
      ['.contact h2', ['让我们<br><i>聊聊。</i>']],
      ['.contact-right > p:first-child', ['想进一步了解某个项目，或查看更多我的作品吗？欢迎给我发送电子邮件。']],
      ['.contact-small', ['欢迎咨询、交流及了解更多项目资讯。']],
      ['footer a:last-child', ['返回顶部 ↑']],
      ['.lang-label', ['语言']]
    ], ja: [
      ['nav a', ['作品', 'スケッチ', 'あなたのスタイル', '実務経験', '学歴', '私について', 'お問い合わせ']],
      ['.small-overline', ['こんにちは、LUISEです。']],
      ['.intro-title h1', ['PORTFOLIO.<br><i>LUISE GERBER</i>']],
      ['.intro-side p', ['グラフィック、イメージ、空間、そしてそのあいだにあるもの。ここには作品や実験、好奇心を刺激するものを集めています。']],
      ['.intro-bottom span:first-child', ['もっと見る ↓']],
      ['.work .section-head h2', ['セレクト<br><i>作品。</i>']],
      ['.work .section-head p', ['さまざまな課題、技法、アイデア。それぞれのプロジェクトに独自の個性があります。']],
      ['.filters button', ['すべて 12 件', 'グラフィック', '3D・オブジェクト', 'エディトリアル', '画像・映像', '実験']],
      ['.view', Array(12).fill('プロジェクトを見る ↗')],
      ['#notizen .section-head h2', ['紙の上の<br><i>アイデア。</i>']],
      ['#notizen .section-head p', ['すべてのアイデアが画面から始まるわけではありません。スケッチブックから、デッサンや初期案、手描きの実験を紹介します。']],
      ['.visitor-lab .section-head h2', ['あなたの<br><i>スタイルは？</i>']],
      ['.visitor-lab .section-head p', ['デザインの感じ方は人それぞれ。気になるものを直感で選んで、自分のクリエイティブな一面を見つけてください。']],
      ['.visitor-card summary strong', ['大胆。', 'ミニマル。', '遊び心。']],
      ['.visitor-card summary small', ['色、コントラスト、大胆な形 ↗', '落ち着き、秩序、ディテール ↗', '実験と新しい視点 ↗']],
      ['.visitor-card > p', ['鮮やかな色、明確なメッセージ、ひと目で目を引くデザインが好きなタイプ。', 'すっきりした線、選び抜かれた細部、余白を生かすデザインが好きなタイプ。', '新しいことに挑戦し、意外な組み合わせを楽しみながら実験するのが好きなタイプ。']],
      ['.experience .section-head h2', ['実践の現場を<br><i>のぞいて。</i>']],
      ['.experience .section-head p', ['新しい仕事の分野を知り、実践経験を積み、学校の外でもデザインに触れる機会。']],
      ['.experience-card:nth-child(1) .experience-info > p:not(.experience-date)', ['Semper Berufskollegでの学びの一環として建築事務所で実習し、仕事の流れやクリエイティブな計画プロセスを学びました。']],
      ['.experience-card:nth-child(2) .experience-info > p:not(.experience-date)', ['Max Maraでビジュアルマーチャンダイジングを経験し、ファッション、ショーウィンドウ、マネキン、商品の見せ方を学びました。']],
      ['.experience-card:nth-child(3) .experience-info > p:not(.experience-date)', ['幼稚園の日常や教育活動に触れ、子どものサポートや関わり方について初めて実践的な経験をしました。']],
      ['.education .section-head h2', ['これまでの<br><i>歩み。</i>']],
      ['.education .section-head p', ['これまでの学校生活と、デザインや創造性の分野で進むための基礎。']],
      ['.education-item:nth-child(1) p', ['小学校で過ごした日々。']],
      ['.education-item:nth-child(2) p', ['デュッセルドルフ · 中等教育修了資格']],
      ['.education-item:nth-child(3) p', ['デザイン技術アシスタント（GTA）の職業訓練と専門大学入学資格。修了予定は2027年。']],
      ['.about-grid h2', ['こんにちは、<br><i>Luiseです。</i>']],
      ['.about-lead', ['成長していくアイデアと、何もかもを深刻に考えすぎないデザインが好きです。']],
      ['.about-copy p:nth-child(2)', ['グラフィックデザイン、ビジュアルコミュニケーション、写真、空間、プロダクトデザインに関心があります。さまざまな技法を試し、デジタル表現と自分のアイデアや観察を組み合わせることが好きです。']],
      ['.about-copy p:nth-child(3)', ['このポートフォリオは私と一緒に成長していきます。完成した作品だけでなく、新しいテーマや制作方法への好奇心も紹介しています。']],
      ['.about-bottom span:nth-child(2)', ['いつもアイデアを探して']],
      ['.contact h2', ['お話し<br><i>しましょう。</i>']],
      ['.contact-right > p:first-child', ['作品についてもっと知りたい方、ほかの制作物をご覧になりたい方は、お気軽にメールしてください。']],
      ['.contact-small', ['お問い合わせ、交流、プロジェクトに関する詳細はこちら。']],
      ['footer a:last-child', ['ページ上部へ ↑']],
      ['.lang-label', ['言語']]
    ]
  };


  // GERMAN ORIGINAL TEXT SAVE
  const originals = new Map();

  function remember(selector) {
    document.querySelectorAll(selector).forEach((el, i) => {
      const key = selector + '|' + i;

      if (!originals.has(key)) {
        originals.set(key, el.innerHTML);
      }
    });
  }

  Object.values(translations).forEach(entries => {
    entries.forEach(([selector]) => remember(selector));
  });


  // APPLY LANGUAGE
  function applyLanguage(lang) {
    document.documentElement.lang = lang;

    if (lang === 'de') {
      originals.forEach((html, key) => {
        const split = key.lastIndexOf('|');
        const selector = key.slice(0, split);
        const index = Number(key.slice(split + 1));
        const el = document.querySelectorAll(selector)[index];

        if (el) el.innerHTML = html;
      });

      const languageLabel = document.querySelector('.lang-label');
      if (languageLabel) languageLabel.textContent = 'LANG';

      return;
    }

    (translations[lang] || translations.en).forEach(([selector, values]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        const value = Array.isArray(values) ? values[i] : values;

        if (value !== undefined) {
          el.innerHTML = value;
        }
      });
    });

    const closeLabels = {
      en: 'Close',
      fr: 'Fermer',
      it: 'Chiudi',
      zh: '关闭',
      ja: '閉じる'
    };

    document.querySelector('.close')?.setAttribute(
      'aria-label',
      closeLabels[lang] || 'Close'
    );
  }


  // LANGUAGE SELECTOR EVENT
  languageSelect?.addEventListener('change', () => {
    applyLanguage(languageSelect.value);
  });


  // INITIAL LANGUAGE
  if (languageSelect) {
    applyLanguage(languageSelect.value || 'de');
  }

}); 