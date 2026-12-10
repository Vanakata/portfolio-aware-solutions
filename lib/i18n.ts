export type Locale = "en" | "bg";

export const locales: Locale[] = ["en", "bg"];
export const defaultLocale: Locale = "bg";

/** Wraps a value that exists in every supported locale. */
export type Localized<T> = Record<Locale, T>;

export type Dict = {
  brand: { word1: string; word2: string; tagline: string };
  header: {
    eyebrow: string;
    tagline: string;
    taglineRest: string;
    updated: string;
  };
  hero: { eyebrow: string; script: string; title: string; subtitle: string };
  about: { label: string; heading: string; body: string; points: string[] };
  work: { label: string; heading: string; testers: string };
  footer: { motto: string; github: string; email: string };
  domashko: {
    eyebrow: string;
    title: string;
    intro: string;
    androidHeading: string;
    androidBody: string;
    apkButton: string;
    apkSoon: string;
    iphoneHeading: string;
    /** `**bold**` marks bold text; `{url}` is replaced by the web app link. */
    iphoneSteps: string[];
    browserPrefix: string;
  };
  status: { "In development": string; "Personal tool": string };
};

export const dictionaries: Record<Locale, Dict> = {
  en: {
    brand: {
      word1: "Aware",
      word2: "Solutions",
      tagline: "Beyond the visible, towards the aware.",
    },
    header: {
      eyebrow: "Software studio · awaresolutions.eu",
      tagline: "Built",
      taglineRest: " to Inspire",
      updated: "Updated",
    },
    hero: {
      eyebrow: "awaresolutions.eu",
      script: "beyond the visible",
      title: "AWARE",
      subtitle:
        "Products built end to end — backend architecture, interfaces, and the hardware on the desk. A few things we've shipped, below.",
    },
    about: {
      label: "Who we are",
      heading: "A small studio, built by ourselves.",
      body: "Aware Solutions is a small, independent software studio — basically a few people who enjoy building things a bit too much. We do the whole thing end to end: the backend and data models, the screens people actually click, and yes, even the little gadget blinking on the desk. No big org chart, no telephone game — whoever designs a feature usually ships it too (and gets the call when it breaks). We stay small on purpose. It keeps us close to the problem and free to reach for the right tool instead of whatever's trending this week. We're into practical innovation — stuff built to last and used every day, not just to look shiny in a demo and quietly die the week after.",
      points: [
        "Self-made & independent",
        "End-to-end product builds",
        "Future-facing, innovation-first",
      ],
    },
    work: {
      label: "Selected work",
      heading: "Things we've built",
      testers: "Install (testers)",
    },
    footer: { motto: "Building with purpose", github: "GitHub", email: "Email" },
    domashko: {
      eyebrow: "For testers",
      title: "Domashko",
      intro:
        "Domashko is an app for what you have at home and where it is: scan a barcode, put the item in its place, and you can always find it.",
      androidHeading: "Android",
      androidBody:
        "Download the file and open it. If the phone asks whether to allow installing from this source, confirm.",
      apkButton: "Download for Android (APK)",
      apkSoon: "Download for Android — coming soon",
      iphoneHeading: "iPhone",
      iphoneSteps: [
        "Open {url} in **Safari**.",
        "Tap **Share** (the square with an arrow pointing up).",
        "Scroll down and choose **Add to Home Screen**.",
        "Tap **Add** — Domashko appears as an icon and opens from there.",
      ],
      browserPrefix: "Or open it directly in the browser:",
    },
    status: {
      "In development": "In development",
      "Personal tool": "Personal tool",
    },
  },
  bg: {
    brand: {
      word1: "Aware",
      word2: "Solutions",
      tagline: "Отвъд видимото, към осъзнатото.",
    },
    header: {
      eyebrow: "Софтуерно студио · awaresolutions.eu",
      tagline: "Създадено",
      taglineRest: " да вдъхновява",
      updated: "Обновено",
    },
    hero: {
      eyebrow: "awaresolutions.eu",
      script: "отвъд видимото",
      title: "AWARE",
      subtitle:
        "Продукти, изградени от край до край — архитектура на бекенда, интерфейси и хардуерът на бюрото. Няколко неща, които сме пуснали, по-долу.",
    },
    about: {
      label: "Кои сме ние",
      heading: "Малко студио, изградено от самите нас.",
      body: "Aware Solutions е малко, независимо софтуерно студио — на практика няколко души, които твърде много обичат да правят разни неща. Вършим цялата работа от край до край: бекенда и моделите на данните, екраните, по които хората реално цъкат, и да — дори джаджата, която примигва на бюрото. Без голяма йерархия и без развален телефон — който измисли една фийчъра, обикновено е същият, който я пуска (и същият, на когото му звънят, като гръмне). Оставаме малки нарочно. Така сме близо до проблема и свободни да хванем правилния инструмент, а не това, което е на мода тази седмица. Падаме си по практичните иновации — неща, направени да издържат и да се ползват всеки ден, а не само да блеснат на демо и седмица по-късно тихо да умрат.",
      points: [
        "Самостоятелни и независими",
        "Продукти от край до край",
        "С поглед към бъдещето и иновациите",
      ],
    },
    work: {
      label: "Избрани проекти",
      heading: "Неща, които изградихме",
      testers: "Инсталирай (тестери)",
    },
    footer: { motto: "Градим със смисъл", github: "GitHub", email: "Имейл" },
    domashko: {
      eyebrow: "За тестери",
      title: "Домашко",
      intro:
        "Домашко е приложение за това, което имаш вкъщи и къде се намира: сканираш баркод, слагаш нещото на мястото му и винаги можеш да го намериш.",
      androidHeading: "Android",
      androidBody:
        "Свали файла и го отвори. Ако телефонът попита дали разрешаваш инсталиране от този източник — потвърди.",
      apkButton: "Свали за Android (APK)",
      apkSoon: "Свали за Android — скоро",
      iphoneHeading: "iPhone",
      iphoneSteps: [
        "Отвори {url} в **Safari**.",
        "Натисни бутона **„Сподели“** (квадратчето със стрелка нагоре).",
        "Превърти надолу и избери **„Добави към началния екран“**.",
        "Натисни **„Добави“** — Домашко се появява като икона и се отваря оттам.",
      ],
      browserPrefix: "Или го отвори направо в браузъра:",
    },
    status: {
      "In development": "В разработка",
      "Personal tool": "Личен инструмент",
    },
  },
};
