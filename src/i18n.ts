export type SupportedLang = 'ro' | 'ru' | 'en';

export interface HeroSlideTranslation {
  caption: string;
  label: string;
  value: string;
  bars: number[];
  peakIndex: number;
}

export interface ChatMessageTranslation {
  role: 'client' | 'ai';
  text: string;
}

export interface ChannelDemoTranslation {
  channelName: string;
  meta: string;
  outcome: string;
  messages: ChatMessageTranslation[];
}

export interface ProcessStepTranslation {
  title: string;
  text: string;
  duration: string;
  output: string;
}

export interface SiteTranslations {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  skipLink: string;
  navAria: string;
  navHome: string;
  navServices: string;
  navHow: string;
  navContact: string;
  ctaDemo: string;
  mobileMenuAria: string;
  langSwitchAria: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrevAria: string;
  heroNextAria: string;
  heroControlsAria: string;
  heroSlides: HeroSlideTranslation[];
  demoKicker: string;
  demoTitle: string;
  demoLead: string;
  channelWeb: string;
  replayChat: string;
  chatOutcomeLabel: string;
  demos: Record<'whatsapp' | 'web' | 'instagram', ChannelDemoTranslation>;
  metric1Label: string;
  metric2Label: string;
  metric3Label: string;
  servicesKicker: string;
  servicesTitle: string;
  service1Title: string;
  service1Body: string;
  service1Meta: string;
  service2Title: string;
  service2Body: string;
  service2Meta: string;
  service3Title: string;
  service3Body: string;
  service3Meta: string;
  service4Title: string;
  service4Body: string;
  service4Meta: string;
  howKicker: string;
  howTitle: string;
  step1Heading: string;
  step1Summary: string;
  step2Heading: string;
  step2Summary: string;
  step3Heading: string;
  step3Summary: string;
  stepGoalLabel: string;
  processSteps: ProcessStepTranslation[];
  contactKicker: string;
  contactTitle: string;
  contactLead: string;
  contactEmailLabel: string;
  contactHoursLabel: string;
  contactHoursValue: string;
  contactReplyLabel: string;
  contactReplyValue: string;
  labelName: string;
  placeholderName: string;
  labelCompany: string;
  placeholderCompany: string;
  labelEmail: string;
  placeholderEmail: string;
  labelPhone: string;
  placeholderPhone: string;
  labelChannel: string;
  channelPlaceholder: string;
  channelOptWhatsapp: string;
  channelOptWeb: string;
  channelOptInstagram: string;
  channelOptAll: string;
  labelMessage: string;
  placeholderMessage: string;
  errName: string;
  errCompany: string;
  errEmail: string;
  errPhone: string;
  errChannel: string;
  successTitle: string;
  successMessage: (name: string, company: string, channel: string) => string;
  resetForm: string;
  footerCopy: string;
}

export const TRANSLATIONS: Record<SupportedLang, SiteTranslations> = {
  ro: {
    htmlLang: 'ro',
    metaTitle: 'DIGIX — Transformăm conversațiile în clienți',
    metaDescription:
      'Un asistent digital care comunică cu clienții tăi, răspunde instant și automatizează interacțiunile cu afacerea ta, 24/7.',
    skipLink: 'Sari la conținutul principal',
    navAria: 'Navigație principală',
    navHome: 'Acasă',
    navServices: 'Servicii',
    navHow: 'Cum funcționează',
    navContact: 'Contact',
    ctaDemo: 'Solicită o demonstrație',
    mobileMenuAria: 'Deschide meniul de navigare',
    langSwitchAria: 'Selectează limba',
    heroTitle: 'Transformăm conversațiile în clienți.',
    heroSubtitle:
      'Un asistent digital care comunică cu clienții tăi, răspunde instant și automatizează interacțiunile cu afacerea ta, 24/7.',
    heroPrevAria: 'Modul anterior',
    heroNextAria: 'Modul următor',
    heroControlsAria: 'Moduri de automatizare',
    heroSlides: [
      {
        caption: 'Răspuns instant',
        label: 'Timp de răspuns',
        value: '1.4s',
        bars: [42, 68, 96, 78, 58, 38],
        peakIndex: 2,
      },
      {
        caption: 'Calificare lead-uri',
        label: 'Lead-uri calificate',
        value: '+42%',
        bars: [36, 54, 68, 86, 98, 72],
        peakIndex: 4,
      },
      {
        caption: 'Programări automate',
        label: 'Acoperire activă',
        value: '24/7',
        bars: [74, 88, 76, 96, 82, 90],
        peakIndex: 3,
      },
    ],
    demoKicker: 'Conversații în timp real',
    demoTitle: 'Un singur asistent pentru toate canalele tale de comunicare.',
    demoLead:
      'Testează cum preia DIGIX o solicitare reală pe WhatsApp, chat web sau Instagram, răspunde contextual și transformă mesajul într-o programare confirmată.',
    channelWeb: 'Chat Web',
    replayChat: 'Redă conversația din nou',
    chatOutcomeLabel: 'Rezultat:',
    demos: {
      whatsapp: {
        channelName: 'WhatsApp Business',
        meta: 'Răspuns mediu · 1.4s',
        outcome: 'Programare confirmată și sincronizată automat în calendar',
        messages: [
          {
            role: 'client',
            text: 'Bună ziua! Aveți un loc liber săptămâna aceasta pentru o consultație inițială?',
          },
          {
            role: 'ai',
            text: 'Bună! Da, avem două intervale disponibile: joi la 11:30 și vineri la 16:00. Care variantă vi se potrivește mai bine?',
          },
          { role: 'client', text: 'Joi la 11:30 ar fi perfect.' },
          {
            role: 'ai',
            text: 'Excelent! Am rezervat joi, ora 11:30. Vă trimit imediat confirmarea și un mesaj de reamintire cu o zi înainte.',
          },
        ],
      },
      web: {
        channelName: 'Chat Web',
        meta: 'Disponibil 24/7',
        outcome: 'Lead calificat și transmis echipei comerciale cu rezumat complet',
        messages: [
          {
            role: 'client',
            text: 'Cât durează implementarea pentru o echipă de 12 persoane și cum se integrează cu CRM-ul?',
          },
          {
            role: 'ai',
            text: 'Implementarea durează în medie 2–3 săptămâni, cu conectare directă prin API sau webhook la CRM-ul dvs. actual. Îmi puteți spune ce platformă folosiți?',
          },
          {
            role: 'client',
            text: 'Folosim HubSpot pentru vânzări și primim circa 900 de mesaje lunar.',
          },
          {
            role: 'ai',
            text: 'Perfect — integrarea cu HubSpot este nativă. La un volum de 900 mesaje/lună, automatizarea poate prelua instant peste 70% dintre solicitările repetitive. Doriți să stabilim un apel demo de 20 de minute?',
          },
        ],
      },
      instagram: {
        channelName: 'Instagram DM',
        meta: 'Preluare instantă',
        outcome: 'Solicitare convertită într-o cerere de ofertă personalizată',
        messages: [
          {
            role: 'client',
            text: 'Salut, pachetul vostru pentru automatizare răspunsuri funcționează și pentru comenzi din DM?',
          },
          {
            role: 'ai',
            text: 'Salut! Da, asistentul răspunde automat în DM, verifică stocul sau disponibilitatea serviciului și colectează datele necesare pentru comandă.',
          },
          { role: 'client', text: 'Super, vreau detalii pentru magazinul meu online.' },
          {
            role: 'ai',
            text: 'Cu drag! Lasă-mi adresa de email sau un link către pagină și îți pregătim o demonstrație aplicată direct pe produsele tale.',
          },
        ],
      },
    },
    metric1Label: 'Timp mediu de răspuns, zi și noapte',
    metric2Label: 'Acoperire continuă fără timp mort',
    metric3Label: 'Conversații transformate în programări',
    servicesKicker: 'Servicii',
    servicesTitle: 'Automatizare construită pentru fluxuri reale de vânzare și suport.',
    service1Title: 'Asistent Multicanal',
    service1Body:
      'Preia automat mesajele de pe WhatsApp, site web, Instagram și Messenger într-un limbaj natural, adaptat tonului și procedurilor companiei tale.',
    service1Meta: 'WhatsApp · Chat web · Instagram · Messenger',
    service2Title: 'Calificarea lead-urilor',
    service2Body:
      'Identifică rapid bugetul, nevoia și urgența fiecărui prospect, apoi transmite doar oportunitățile relevante către echipa comercială.',
    service2Meta: 'Filtrare automată · Prioritizare',
    service3Title: 'Programări în timp real',
    service3Body:
      'Verifică disponibilitatea, propune intervale libere, confirmă rezervările și trimite notificări automate de reamintire fără intervenție manuală.',
    service3Meta: 'Sincronizare calendar · Confirmări',
    service4Title: 'Integrare CRM și preluare umană',
    service4Body:
      'Actualizează fișele clienților direct în CRM-ul existent. Atunci când o situație necesită decizie umană, transferă discuția cu rezumatul complet al contextului.',
    service4Meta: 'Webhook-uri · API · Rezumat conversație',
    howKicker: 'Cum funcționează',
    howTitle: 'De la primul mesaj până la un lead util pentru echipa ta.',
    step1Heading: 'Răspunde instant',
    step1Summary: 'Botul preia automat conversația imediat și oferă primele răspunsuri.',
    step2Heading: 'Pune întrebările corecte',
    step2Summary: 'Califică cererea și află informațiile importante.',
    step3Heading: 'Preluăm contactul și trimitem leadul',
    step3Summary: 'Datele ajung la echipa ta sau în fluxul stabilit.',
    stepGoalLabel: 'Obiectivul etapei',
    processSteps: [
      {
        title: '01. Răspunde instant',
        text: 'Botul preia automat conversația imediat și oferă primele răspunsuri. Fiecare mesaj primit primește un răspuns clar, natural și adaptat afacerii tale, fără timp de așteptare.',
        duration: 'Preluare 24/7',
        output: 'Niciun client nu rămâne fără răspuns',
      },
      {
        title: '02. Pune întrebările corecte',
        text: 'Califică cererea și află informațiile importante. Asistentul ghidează discuția pas cu pas pentru a înțelege nevoia reală, urgența și detaliile esențiale ale fiecărei solicitări.',
        duration: 'Calificare clară',
        output: 'Echipa primește context complet, gata de acțiune',
      },
      {
        title: '03. Preluăm contactul și trimitem leadul',
        text: 'Datele ajung la echipa ta sau în fluxul stabilit. Numele, telefonul sau emailul și rezumatul discuției sunt trimise direct către persoanele responsabile sau în sistemul tău intern.',
        duration: 'Lead livrat',
        output: 'Mesaje transformate în oportunități concrete',
      },
    ],
    contactKicker: 'Contact',
    contactTitle: 'Solicită o demonstrație personalizată.',
    contactLead:
      'Spune-ne pe ce canale primești cele mai multe mesaje. Îți arătăm concret cum poate funcționa un asistent adaptat afacerii tale.',
    contactEmailLabel: 'Email',
    contactHoursLabel: 'Program consultanță',
    contactHoursValue: 'Luni – Vineri, 09:00 – 18:00',
    contactReplyLabel: 'Timp de revenire',
    contactReplyValue: 'În aceeași zi lucrătoare',
    labelName: 'Nume complet *',
    placeholderName: 'Ex: Andrei Popescu',
    labelCompany: 'Companie *',
    placeholderCompany: 'Ex: Clinica Nova',
    labelEmail: 'Email de lucru *',
    placeholderEmail: 'nume@companie.ro',
    labelPhone: 'Telefon (opțional)',
    placeholderPhone: '+40 7XX XXX XXX',
    labelChannel: 'Canal principal de automatizare *',
    channelPlaceholder: 'Selectează canalul',
    channelOptWhatsapp: 'WhatsApp Business',
    channelOptWeb: 'Chat pe site web',
    channelOptInstagram: 'Instagram și Messenger',
    channelOptAll: 'Toate canalele integrate',
    labelMessage: 'Detalii despre proiect (opțional)',
    placeholderMessage: 'Câte conversații gestionați lunar și ce doriți să automatizați?',
    errName: 'Te rugăm să introduci numele complet (minim 2 caractere).',
    errCompany: 'Te rugăm să completezi numele companiei.',
    errEmail: 'Te rugăm să introduci o adresă de email validă.',
    errPhone: 'Numărul de telefon introdus nu are un format valid.',
    errChannel: 'Selectează canalul principal pe care dorești să îl automatizezi.',
    successTitle: 'Solicitarea este pregătită.',
    successMessage: (name, company, channel) =>
      `Mulțumim, ${name}. Solicitarea pentru ${company} (${channel}) este pregătită. Dacă s-a deschis aplicația de email, verifică mesajul și apasă „Trimite”. Dacă nu, scrie-ne la info@digix.md.`,
    resetForm: 'Trimite o altă solicitare',
    footerCopy: '© 2026 DIGIX. Toate drepturile rezervate.',
  },

  ru: {
    htmlLang: 'ru',
    metaTitle: 'DIGIX — Превращаем переписки в клиентов',
    metaDescription:
      'Цифровой помощник, который общается с вашими клиентами, отвечает мгновенно и автоматизирует взаимодействие с бизнесом 24/7.',
    skipLink: 'Перейти к основному содержанию',
    navAria: 'Основная навигация',
    navHome: 'Главная',
    navServices: 'Услуги',
    navHow: 'Как это работает',
    navContact: 'Контакты',
    ctaDemo: 'Запросить демо',
    mobileMenuAria: 'Открыть меню навигации',
    langSwitchAria: 'Выбрать язык',
    heroTitle: 'Превращаем переписки в клиентов.',
    heroSubtitle:
      'Цифровой помощник, который общается с вашими клиентами, отвечает мгновенно и автоматизирует взаимодействие с бизнесом, 24/7.',
    heroPrevAria: 'Предыдущий режим',
    heroNextAria: 'Следующий режим',
    heroControlsAria: 'Режимы автоматизации',
    heroSlides: [
      {
        caption: 'Мгновенный ответ',
        label: 'Время ответа',
        value: '1.4s',
        bars: [42, 68, 96, 78, 58, 38],
        peakIndex: 2,
      },
      {
        caption: 'Квалификация лидов',
        label: 'Целевые лиды',
        value: '+42%',
        bars: [36, 54, 68, 86, 98, 72],
        peakIndex: 4,
      },
      {
        caption: 'Автозапись',
        label: 'Работа без пауз',
        value: '24/7',
        bars: [74, 88, 76, 96, 82, 90],
        peakIndex: 3,
      },
    ],
    demoKicker: 'Диалоги в реальном времени',
    demoTitle: 'Один ассистент для всех каналов общения с клиентами.',
    demoLead:
      'Посмотрите, как DIGIX обрабатывает реальное обращение в WhatsApp, веб-чате или Instagram, отвечает по контексту и переводит диалог в подтверждённую запись.',
    channelWeb: 'Веб-чат',
    replayChat: 'Воспроизвести диалог заново',
    chatOutcomeLabel: 'Результат:',
    demos: {
      whatsapp: {
        channelName: 'WhatsApp Business',
        meta: 'Средний ответ · 1.4s',
        outcome: 'Запись подтверждена и автоматически синхронизирована с календарём',
        messages: [
          {
            role: 'client',
            text: 'Здравствуйте! Есть ли свободное окно на этой неделе для первичной консультации?',
          },
          {
            role: 'ai',
            text: 'Здравствуйте! Да, есть два свободных времени: четверг в 11:30 и пятница в 16:00. Какой вариант вам удобнее?',
          },
          { role: 'client', text: 'Четверг в 11:30 отлично подойдёт.' },
          {
            role: 'ai',
            text: 'Готово! Забронировал четверг на 11:30. Сейчас отправлю подтверждение и напоминание за день до встречи.',
          },
        ],
      },
      web: {
        channelName: 'Веб-чат',
        meta: 'Доступен 24/7',
        outcome: 'Лид квалифицирован и передан в отдел продаж с полным резюме',
        messages: [
          {
            role: 'client',
            text: 'Сколько занимает внедрение для команды из 12 человек и есть ли интеграция с CRM?',
          },
          {
            role: 'ai',
            text: 'В среднем внедрение занимает 2–3 недели с прямым подключением к вашей CRM через API или webhook. Подскажите, какую систему вы используете?',
          },
          {
            role: 'client',
            text: 'Мы работаем в HubSpot и получаем около 900 сообщений в месяц.',
          },
          {
            role: 'ai',
            text: 'Отлично — с HubSpot есть нативная интеграция. При объёме 900 сообщений в месяц бот сразу закроет более 70% типовых вопросов. Запланируем короткое демо на 20 минут?',
          },
        ],
      },
      instagram: {
        channelName: 'Instagram DM',
        meta: 'Мгновенный захват',
        outcome: 'Обращение переведено в персональный запрос коммерческого предложения',
        messages: [
          {
            role: 'client',
            text: 'Привет! Ваша автоматизация работает и для заказов прямо из Direct?',
          },
          {
            role: 'ai',
            text: 'Привет! Да, ассистент отвечает в Direct, проверяет наличие и собирает все данные для оформления заказа.',
          },
          { role: 'client', text: 'Супер, хочу подробности для моего интернет-магазина.' },
          {
            role: 'ai',
            text: 'С радостью! Оставьте email или ссылку на страницу, и мы подготовим демо на примере ваших товаров.',
          },
        ],
      },
    },
    metric1Label: 'Среднее время ответа днём и ночью',
    metric2Label: 'Непрерывная работа без выходных',
    metric3Label: 'Диалогов конвертируются в записи',
    servicesKicker: 'Услуги',
    servicesTitle: 'Автоматизация под реальные процессы продаж и поддержки.',
    service1Title: 'Мультиканальный помощник',
    service1Body:
      'Автоматически принимает сообщения из WhatsApp, веб-сайта, Instagram и Messenger на естественном языке в стиле вашего бренда.',
    service1Meta: 'WhatsApp · Веб-чат · Instagram · Messenger',
    service2Title: 'Квалификация лидов',
    service2Body:
      'Быстро определяет бюджет, задачу и срочность обращения, передавая команде продаж только релевантные заявки.',
    service2Meta: 'Автофильтрация · Приоритизация',
    service3Title: 'Запись в реальном времени',
    service3Body:
      'Проверяет свободные слоты, предлагает удобное время, подтверждает бронь и отправляет напоминания без ручной работы.',
    service3Meta: 'Синхронизация календаря · Подтверждения',
    service4Title: 'Интеграция с CRM и передача менеджеру',
    service4Body:
      'Обновляет карточки клиентов в вашей CRM. Когда нужно решение специалиста, переводит диалог с полным кратким содержанием.',
    service4Meta: 'Webhook · API · Резюме диалога',
    howKicker: 'Как это работает',
    howTitle: 'От первого сообщения до готового лида для вашей команды.',
    step1Heading: 'Отвечает мгновенно',
    step1Summary: 'Бот сразу перехватывает диалог и даёт первые ответы.',
    step2Heading: 'Задаёт правильные вопросы',
    step2Summary: 'Квалифицирует запрос и выясняет ключевые детали.',
    step3Heading: 'Забирает контакт и передаёт лид',
    step3Summary: 'Данные сразу поступают вашей команде или в нужный процесс.',
    stepGoalLabel: 'Цель этапа',
    processSteps: [
      {
        title: '01. Отвечает мгновенно',
        text: 'Бот сразу перехватывает диалог и даёт первые ответы. Каждое входящее сообщение получает понятный и естественный ответ без ожидания.',
        duration: 'Ответ 24/7',
        output: 'Ни один клиент не остаётся без внимания',
      },
      {
        title: '02. Задаёт правильные вопросы',
        text: 'Квалифицирует запрос и выясняет ключевые детали. Ассистент шаг за шагом уточняет задачу, срочность и важные параметры обращения.',
        duration: 'Точная квалификация',
        output: 'Команда получает полный контекст для работы',
      },
      {
        title: '03. Забирает контакт и передаёт лид',
        text: 'Данные сразу поступают вашей команде или в нужный процесс. Имя, телефон или email и краткая сводка передаются ответственному менеджеру или в CRM.',
        duration: 'Готовый лид',
        output: 'Сообщения превращаются в реальные заявки',
      },
    ],
    contactKicker: 'Контакты',
    contactTitle: 'Запросите персональную демонстрацию.',
    contactLead:
      'Расскажите, из каких каналов приходит больше всего сообщений. Мы покажем, как помощник будет работать именно в вашем бизнесе.',
    contactEmailLabel: 'Email',
    contactHoursLabel: 'Часы консультаций',
    contactHoursValue: 'Понедельник – Пятница, 09:00 – 18:00',
    contactReplyLabel: 'Время ответа',
    contactReplyValue: 'В тот же рабочий день',
    labelName: 'Имя и фамилия *',
    placeholderName: 'Например: Андрей Попеску',
    labelCompany: 'Компания *',
    placeholderCompany: 'Например: Clinica Nova',
    labelEmail: 'Рабочий email *',
    placeholderEmail: 'name@company.com',
    labelPhone: 'Телефон (необязательно)',
    placeholderPhone: '+40 7XX XXX XXX',
    labelChannel: 'Основной канал автоматизации *',
    channelPlaceholder: 'Выберите канал',
    channelOptWhatsapp: 'WhatsApp Business',
    channelOptWeb: 'Чат на сайте',
    channelOptInstagram: 'Instagram и Messenger',
    channelOptAll: 'Все каналы вместе',
    labelMessage: 'Детали проекта (необязательно)',
    placeholderMessage: 'Сколько диалогов вы обрабатываете в месяц и что хотите автоматизировать?',
    errName: 'Пожалуйста, укажите имя (минимум 2 символа).',
    errCompany: 'Пожалуйста, укажите название компании.',
    errEmail: 'Пожалуйста, введите корректный адрес email.',
    errPhone: 'Указанный номер телефона имеет неверный формат.',
    errChannel: 'Выберите основной канал для автоматизации.',
    successTitle: 'Запрос подготовлен.',
    successMessage: (name, company, channel) =>
      `Спасибо, ${name}. Запрос для ${company} (${channel}) подготовлен. Если открылось почтовое приложение, проверьте сообщение и нажмите «Отправить». Если нет, напишите нам на info@digix.md.`,
    resetForm: 'Отправить ещё один запрос',
    footerCopy: '© 2026 DIGIX. Все права защищены.',
  },

  en: {
    htmlLang: 'en',
    metaTitle: 'DIGIX — We turn conversations into customers',
    metaDescription:
      'A digital assistant that talks to your customers, replies instantly, and automates business interactions 24/7.',
    skipLink: 'Skip to main content',
    navAria: 'Primary navigation',
    navHome: 'Home',
    navServices: 'Services',
    navHow: 'How it works',
    navContact: 'Contact',
    ctaDemo: 'Request a demo',
    mobileMenuAria: 'Open navigation menu',
    langSwitchAria: 'Select language',
    heroTitle: 'We turn conversations into customers.',
    heroSubtitle:
      'A digital assistant that communicates with your customers, replies instantly, and automates interactions with your business, 24/7.',
    heroPrevAria: 'Previous mode',
    heroNextAria: 'Next mode',
    heroControlsAria: 'Automation modes',
    heroSlides: [
      {
        caption: 'Instant reply',
        label: 'Response time',
        value: '1.4s',
        bars: [42, 68, 96, 78, 58, 38],
        peakIndex: 2,
      },
      {
        caption: 'Lead qualification',
        label: 'Qualified leads',
        value: '+42%',
        bars: [36, 54, 68, 86, 98, 72],
        peakIndex: 4,
      },
      {
        caption: 'Auto scheduling',
        label: 'Active coverage',
        value: '24/7',
        bars: [74, 88, 76, 96, 82, 90],
        peakIndex: 3,
      },
    ],
    demoKicker: 'Real-time conversations',
    demoTitle: 'One assistant across all your messaging channels.',
    demoLead:
      'See how DIGIX handles a real customer inquiry on WhatsApp, web chat, or Instagram, replies with context, and turns messages into confirmed bookings.',
    channelWeb: 'Web Chat',
    replayChat: 'Replay conversation',
    chatOutcomeLabel: 'Outcome:',
    demos: {
      whatsapp: {
        channelName: 'WhatsApp Business',
        meta: 'Avg response · 1.4s',
        outcome: 'Appointment confirmed and synced automatically to calendar',
        messages: [
          {
            role: 'client',
            text: 'Hello! Do you have an opening this week for an initial consultation?',
          },
          {
            role: 'ai',
            text: 'Hi! Yes, we have two slots available: Thursday at 11:30 AM and Friday at 4:00 PM. Which works better for you?',
          },
          { role: 'client', text: 'Thursday at 11:30 AM works great.' },
          {
            role: 'ai',
            text: 'Booked! Your slot for Thursday at 11:30 AM is confirmed. I am sending the confirmation and a reminder one day prior.',
          },
        ],
      },
      web: {
        channelName: 'Web Chat',
        meta: 'Available 24/7',
        outcome: 'Lead qualified and sent to sales team with full summary',
        messages: [
          {
            role: 'client',
            text: 'How long does onboarding take for a 12-person team and how does CRM sync work?',
          },
          {
            role: 'ai',
            text: 'Setup typically takes 2–3 weeks with direct API or webhook integration to your CRM. Which platform does your team use?',
          },
          {
            role: 'client',
            text: 'We use HubSpot for sales and receive around 900 messages per month.',
          },
          {
            role: 'ai',
            text: 'Great — HubSpot integration is native. At 900 messages/month, automation can instantly handle over 70% of recurring questions. Would you like to book a 20-minute demo?',
          },
        ],
      },
      instagram: {
        channelName: 'Instagram DM',
        meta: 'Instant pickup',
        outcome: 'Inquiry converted into a tailored quote request',
        messages: [
          {
            role: 'client',
            text: 'Hi, does your reply automation also support taking orders via Instagram DM?',
          },
          {
            role: 'ai',
            text: 'Hi! Yes, the assistant responds automatically in DMs, checks availability, and collects all details needed for the order.',
          },
          { role: 'client', text: 'Awesome, I would love details for my online store.' },
          {
            role: 'ai',
            text: 'Happy to help! Share your email or store link and we will prepare a live demo tailored to your products.',
          },
        ],
      },
    },
    metric1Label: 'Average response time, day and night',
    metric2Label: 'Always-on coverage with zero downtime',
    metric3Label: 'Conversations converted into bookings',
    servicesKicker: 'Services',
    servicesTitle: 'Automation built for real sales and customer support workflows.',
    service1Title: 'Multichannel Assistant',
    service1Body:
      'Automatically handles messages from WhatsApp, web chat, Instagram, and Messenger in natural language tailored to your brand tone.',
    service1Meta: 'WhatsApp · Web chat · Instagram · Messenger',
    service2Title: 'Lead Qualification',
    service2Body:
      'Quickly identifies budget, need, and urgency for every prospect, passing only relevant opportunities to your sales team.',
    service2Meta: 'Auto filtering · Prioritization',
    service3Title: 'Real-time Scheduling',
    service3Body:
      'Checks availability, suggests open slots, confirms bookings, and sends automated reminders without manual follow-up.',
    service3Meta: 'Calendar sync · Confirmations',
    service4Title: 'CRM Sync & Human Handoff',
    service4Body:
      'Updates customer records directly in your existing CRM. When a situation needs human judgment, it hands off with full context.',
    service4Meta: 'Webhooks · API · Conversation summary',
    howKicker: 'How it works',
    howTitle: 'From the first message to a useful lead for your team.',
    step1Heading: 'Replies instantly',
    step1Summary: 'The assistant picks up the conversation immediately and delivers the first answers.',
    step2Heading: 'Asks the right questions',
    step2Summary: 'Qualifies the inquiry and gathers the details that matter.',
    step3Heading: 'Captures contact & delivers the lead',
    step3Summary: 'Data reaches your team or plugs straight into your workflow.',
    stepGoalLabel: 'Stage goal',
    processSteps: [
      {
        title: '01. Replies instantly',
        text: 'The assistant picks up the conversation immediately and delivers the first answers. Every message receives a clear, natural response tailored to your business with zero waiting.',
        duration: '24/7 pickup',
        output: 'No customer is left waiting',
      },
      {
        title: '02. Asks the right questions',
        text: 'Qualifies the inquiry and gathers the details that matter. It guides the conversation step by step to understand real needs, urgency, and key requirements.',
        duration: 'Clear qualification',
        output: 'Your team receives full context ready for action',
      },
      {
        title: '03. Captures contact & delivers the lead',
        text: 'Data reaches your team or plugs straight into your workflow. Name, phone or email, and conversation summary are forwarded directly to the right owner or CRM.',
        duration: 'Lead delivered',
        output: 'Messages turned into concrete opportunities',
      },
    ],
    contactKicker: 'Contact',
    contactTitle: 'Request a personalized demo.',
    contactLead:
      'Tell us where most of your customer messages arrive. We will show you exactly how an assistant adapts to your business.',
    contactEmailLabel: 'Email',
    contactHoursLabel: 'Consultation hours',
    contactHoursValue: 'Monday – Friday, 09:00 – 18:00',
    contactReplyLabel: 'Response window',
    contactReplyValue: 'Same business day',
    labelName: 'Full name *',
    placeholderName: 'e.g. Alex Carter',
    labelCompany: 'Company *',
    placeholderCompany: 'e.g. Nova Clinic',
    labelEmail: 'Work email *',
    placeholderEmail: 'name@company.com',
    labelPhone: 'Phone (optional)',
    placeholderPhone: '+40 7XX XXX XXX',
    labelChannel: 'Primary automation channel *',
    channelPlaceholder: 'Select a channel',
    channelOptWhatsapp: 'WhatsApp Business',
    channelOptWeb: 'Website chat',
    channelOptInstagram: 'Instagram & Messenger',
    channelOptAll: 'All channels integrated',
    labelMessage: 'Project details (optional)',
    placeholderMessage: 'How many conversations do you handle monthly and what would you like to automate?',
    errName: 'Please enter your full name (at least 2 characters).',
    errCompany: 'Please enter your company name.',
    errEmail: 'Please enter a valid email address.',
    errPhone: 'The phone number format appears invalid.',
    errChannel: 'Please select the primary channel you want to automate.',
    successTitle: 'Your request is ready.',
    successMessage: (name, company, channel) =>
      `Thank you, ${name}. Your request for ${company} (${channel}) is ready. If your email app opened, review the message and press “Send”. If not, email us at info@digix.md.`,
    resetForm: 'Send another request',
    footerCopy: '© 2026 DIGIX. All rights reserved.',
  },
};
