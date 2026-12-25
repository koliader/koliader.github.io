export type Lang = 'bg' | 'en';

export const contacts = {
  email: 'kyderevyanko@gmail.com',
  telegram: 'https://t.me/kolia_derevianko',
  github: 'https://github.com/koliader',
};

const abroads = 'https://abroads.biz/en';
const newl = 'https://newl-security.space';

export const paths: Record<Lang, string> = { bg: '/', en: '/en/' };

interface Project {
  name: string;
  about: string;
  stack: string;
  repo: string;
  demo?: string;
  video?: { url: string; length: string };
}

interface Experience {
  name: string;
  period: string;
  about: string;
  stack: string;
  link: string;
}

interface Content {
  langName: string;
  locale: string;
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  langNav: string;
  name: string;
  role: string;
  location: string;
  headline: string;
  intro: string;
  emailButton: string;
  githubButton: string;
  offer: {
    title: string;
    task: string;
    price: string;
    rows: { task: string; price: string }[];
    note: string;
  };
  experience: { title: string; items: Experience[] };
  work: { title: string; note: string; demo: string; video: string; projects: Project[] };
  process: { title: string; steps: string[] };
  contact: { title: string; email: string };
}

const repo = (name: string) => `${contacts.github}/${name}`;
const salonDemo = 'https://koliader.github.io/salon-demo/';
const leadFlowVideo = { url: 'https://koliader.github.io/lead-flow-technical.mp4', length: '1:12' };
const shopRepairVideo = (lang: Lang) => ({ url: `https://koliader.github.io/shop-repair-${lang}.mp4`, length: '1:19' });
const aiAppVideo = { url: 'https://koliader.github.io/ai-app-repair-en.mp4', length: '1:15' };

export const content: Record<Lang, Content> = {
  bg: {
    langName: 'Български',
    locale: 'bg_BG',
    meta: {
      title: 'Коля — бекенд разработчик (Go), Бургас | Подизпълнение',
      description:
        'Поемам бекенд задачи на уеб студиа и софтуерни фирми: API, интеграции, Docker и деплой. Ориентировъчни цени и публичен код.',
      ogAlt: 'Коля, бекенд разработчик (Go): бекенд подизпълнение за уеб студиа',
    },
    skip: 'Към съдържанието',
    langNav: 'Език',
    name: 'Коля',
    role: 'бекенд разработчик (Go)',
    location: 'Бургас, работя дистанционно',
    headline: 'Поемам бекенда на вашите проекти',
    intro: 'API, интеграции, Docker и деплой — като подизпълнител на уеб студиа и софтуерни фирми.',
    emailButton: 'Пишете ми на имейл',
    githubButton: 'Вижте кода в GitHub',
    offer: {
      title: 'Какво можете да ми възложите',
      task: 'Задача',
      price: 'Цена',
      rows: [
        { task: 'Отстраняване на бъг или доработка по бекенд на Go или Node', price: '50–100 €' },
        { task: 'REST API за форма или интеграция (CRM, Telegram, Google Sheets)', price: '250–350 €' },
        { task: 'Docker, Docker Compose и деплой на готов проект', price: '80–150 €' },
        { task: 'След първата задача — почасово заплащане', price: '15–20 €/ч' },
      ],
      note: 'Точната цена и срокът се уточняват, след като опишете задачата, и преди да започна работа.',
    },
    experience: {
      title: 'Опит',
      items: [
        {
          name: 'Abroads',
          period: 'юли 2023 – април 2025, платена работа',
          about:
            'Платформа за хора, които се местят в чужбина: каталог с услуги и специалисти, ръководства и общност. Изградих платформата и след това пренаписах бекенда от NestJS на Go.',
          stack: 'Go, Gin, PostgreSQL, NestJS, Next.js, TypeScript',
          link: abroads,
        },
        {
          name: 'newl',
          period: 'ноември – декември 2026, технически ръководител на екип от 5 души',
          about:
            'Работещ скенер, който показва какво изпраща един сайт на тракери преди и след съгласието за бисквитки. Водих екипа от хакатон идея до работещ продукт и направих по-голямата част от фронтенда и бекенда.',
          stack: 'Go, PostgreSQL, Next.js, Python, Playwright',
          link: newl,
        },
      ],
    },
    work: {
      title: 'Проекти, чийто код можете да проверите',
      note: 'Това са мои собствени проекти, не клиентски поръчки.',
      demo: 'Отворете демото',
      video: 'Гледайте видеото',
      projects: [
        {
          name: 'Онлайн магазин: открити и поправени повреди',
          about:
            'Магазинът изглеждаше наред, но вземаше 0 € за доставка, а съобщенията от формата за контакт не стигаха до собственика. Открих и двете причини, поправих първо копие, после магазина, и пуснах отново същите 4 проверки в браузър. Преди: минава 1. След: минават и 4-те. Учебен проект: магазинът е измислен и го повредих нарочно.',
          stack: 'WordPress, WooCommerce, PHP, Docker Compose, Playwright',
          repo: repo('woo-repair-demo'),
          video: shopRepairVideo('bg'),
        },
        {
          name: 'Сайт за резервации, направен с AI: проверен и поправен',
          about:
            'Сайтът изглеждаше готов, но след отменена резервация двама души можеха да платят за едно и също място. С помощта на Claude Code открих 13 проблема, поправих ги и пуснах отново същите 31 теста. Преди: минават 18. След: минават всичките 31. Учебен проект: бизнесът е измислен, а първата версия написа Claude Code.',
          stack: 'Next.js, React, TypeScript, PostgreSQL, Docker Compose, Playwright',
          repo: repo('ai-app-repair-demo'),
          video: aiAppVideo,
        },
        {
          name: 'booking-api',
          about:
            'Онлайн записване на часове за салон. Двама клиенти не могат да запазят един и същ час при един специалист: припокриващите се часове ги отхвърля самата база данни.',
          stack: 'Go, Gin, PostgreSQL, sqlc, JWT, Docker; тестове и OpenAPI описание',
          repo: repo('booking-api'),
        },
        {
          name: 'lead-flow',
          about:
            'Работен процес в n8n за booking-api: всяка резервация става ред в Google Sheets и съобщение в Telegram с чернова на отговор от AI. При срив на някоя услуга изпращането се повтаря.',
          stack: 'n8n, Google Sheets, Telegram, подписани webhook заявки, Docker Compose; тестове',
          repo: repo('lead-flow'),
          video: leadFlowVideo,
        },
        {
          name: 'salon-demo',
          about:
            'Сайт на салон с услуги, цени и форма за записване на час. Демо: салонът е измислен и не е мой клиент.',
          stack: 'Astro, CSS, GitHub Pages',
          repo: repo('salon-demo'),
          demo: salonDemo,
        },
        {
          name: 'tellmi',
          about:
            'Блог платформа с уеб клиент на Next.js: публикации, коментари и администрация. Разделена е на микроуслуги, така че потребителите и публикациите имат отделни бази данни.',
          stack: 'Go, Next.js, React, gRPC, RabbitMQ, Redis, PostgreSQL, OpenTelemetry, Docker Compose, CI с GitHub Actions',
          repo: repo('tellmi'),
        },
      ],
    },
    process: {
      title: 'Как работим',
      steps: [
        'Описвате ми задачата писмено.',
        'До един ден отговарям с цена и срок.',
        'Работя във вашето хранилище и предавам задачата като отделен pull request.',
        'Нанасям корекциите след вашия code review.',
      ],
    },
    contact: { title: 'Контакти', email: 'Имейл' },
  },
  en: {
    langName: 'English',
    locale: 'en_GB',
    meta: {
      title: 'Kolia — backend developer (Go), Burgas | Subcontracting',
      description:
        'I take on backend tasks for web studios and software companies: APIs, integrations, Docker and deployment. Price ranges and public code.',
      ogAlt: 'Kolia, backend developer (Go): backend subcontracting for web studios',
    },
    skip: 'Skip to content',
    langNav: 'Language',
    name: 'Kolia',
    role: 'backend developer (Go)',
    location: 'Burgas, working remotely',
    headline: 'I take on the backend part of your projects',
    intro: 'APIs, integrations, Docker and deployment, as a subcontractor for web studios and software companies.',
    emailButton: 'Email me',
    githubButton: 'See my code on GitHub',
    offer: {
      title: 'What you can hand over to me',
      task: 'Task',
      price: 'Price',
      rows: [
        { task: 'Fix a bug or extend a Go or Node backend', price: '€50–100' },
        { task: 'REST API for a form, or an integration (CRM, Telegram, Google Sheets)', price: '€250–350' },
        { task: 'Docker, Docker Compose and deployment of a finished project', price: '€80–150' },
        { task: 'After the first task: hourly work', price: '€15–20/h' },
      ],
      note: 'You get the exact price and deadline after you describe the task, before I start working.',
    },
    experience: {
      title: 'Experience',
      items: [
        {
          name: 'Abroads',
          period: 'Jul 2023 – Apr 2025, paid work',
          about:
            'A platform for people moving abroad: a directory of services and specialists, guides and a community. I built the platform, then rewrote its backend from NestJS to Go.',
          stack: 'Go, Gin, PostgreSQL, NestJS, Next.js, TypeScript',
          link: abroads,
        },
        {
          name: 'newl',
          period: 'Nov – Dec 2026, tech lead of a team of 5',
          about:
            'A live scanner that shows what a website sends to trackers before and after cookie consent. I led the team from a hackathon idea to a working product and built most of the frontend and backend.',
          stack: 'Go, PostgreSQL, Next.js, Python, Playwright',
          link: newl,
        },
      ],
    },
    work: {
      title: 'Projects whose code you can check',
      note: 'These are my own projects, not client work.',
      demo: 'Open the demo',
      video: 'Watch the video',
      projects: [
        {
          name: 'An online shop, repaired',
          about:
            'The shop looked fine, but it charged 0 for delivery, and messages from the contact form never reached the owner. I found both causes, repaired a copy first, then the shop, and ran the same 4 browser tests again. Before: 1 passed. After: all 4. Practice project: the shop is made up and I broke it on purpose.',
          stack: 'WordPress, WooCommerce, PHP, Docker Compose, Playwright',
          repo: repo('woo-repair-demo'),
          video: shopRepairVideo('en'),
        },
        {
          name: 'A booking website built with AI, checked and repaired',
          about:
            'The website looked finished, but after a cancellation two people could pay for the same place. I found 13 problems with the help of Claude Code, repaired them and ran the same 31 tests again. Before: 18 passed. After: all 31. Practice project: the business is made up, and Claude Code wrote the first version.',
          stack: 'Next.js, React, TypeScript, PostgreSQL, Docker Compose, Playwright',
          repo: repo('ai-app-repair-demo'),
          video: aiAppVideo,
        },
        {
          name: 'booking-api',
          about:
            'Online appointment booking for a salon. The same specialist cannot be double-booked: the database itself rejects overlapping times.',
          stack: 'Go, Gin, PostgreSQL, sqlc, JWT, Docker; tests and an OpenAPI description',
          repo: repo('booking-api'),
        },
        {
          name: 'lead-flow',
          about:
            'An n8n workflow for booking-api: each booking becomes a Google Sheets row and a Telegram message with an AI draft reply. If a service is down, the delivery is retried.',
          stack: 'n8n, Google Sheets, Telegram, signed webhooks, Docker Compose; tests',
          repo: repo('lead-flow'),
          video: leadFlowVideo,
        },
        {
          name: 'salon-demo',
          about:
            'A salon website with services, prices and a booking form. It is a demo: the salon is fictional and not a client.',
          stack: 'Astro, CSS, GitHub Pages',
          repo: repo('salon-demo'),
          demo: salonDemo,
        },
        {
          name: 'tellmi',
          about:
            'A blogging platform with a Next.js web client: posts, comments and administration. It is split into microservices, so users and posts have separate databases.',
          stack: 'Go, Next.js, React, gRPC, RabbitMQ, Redis, PostgreSQL, OpenTelemetry, Docker Compose, CI on GitHub Actions',
          repo: repo('tellmi'),
        },
      ],
    },
    process: {
      title: 'How we work',
      steps: [
        'You describe the task in writing.',
        'I reply within a day with a price and a deadline.',
        'I work in your repository and deliver the task as a separate pull request.',
        'I make the changes your code review asks for.',
      ],
    },
    contact: { title: 'Contact', email: 'Email' },
  },
};
