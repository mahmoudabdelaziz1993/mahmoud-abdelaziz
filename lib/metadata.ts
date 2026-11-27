import type { Metadata } from "next";

const SITE_URL = "https://mahmoudabdelaziz1993.github.io/mahmoud-abdelaziz";
const SITE_NAME = "Mahmoud Abdelaziz Portfolio";

const ogImage = {
  url: "/images/og.png",
  width: 1200,
  height: 630,
  alt: "Mahmoud Abdelaziz Slama - Front-End Developer Portfolio",
};

const localeContent = {
  en: {
    title: "Mahmoud Abdelaziz Slama",
    description:
      "Senior Front-End Developer with 5+ years crafting fast, elegant web apps using React & Next.js. Clean code, sharp UI, seamless performance.",
    ogLocale: "en_US",
    twitterTitle: "Mahmoud Abdelaziz Slama | React & Next.js Expert",
    twitterDescription:
      "Crafting fast, elegant web apps with React & Next.js. 5+ years experience. Portfolio live!",
  },
  ar: {
    title: "محمود عبد العزيز سلامة",
    description:
      "مطور واجهة أمامية أول بخبرة تزيد عن 5 سنوات في بناء تطبيقات ويب سريعة وأنيقة باستخدام React وNext.js. كود نظيف وواجهة دقيقة وأداء سلس.",
    ogLocale: "ar_AR",
    twitterTitle: "محمود عبد العزيز سلامة | خبير React وNext.js",
    twitterDescription:
      "أبني تطبيقات ويب سريعة وأنيقة باستخدام React وNext.js. خبرة تزيد عن 5 سنوات.",
  },
} as const;

export function buildMetadata(lang: "en" | "ar"): Metadata {
  const content = localeContent[lang];

  return {
    title: content.title,
    description: content.description,
    openGraph: {
      title: content.title,
      description: content.description,
      url: `${SITE_URL}/${lang}`,
      siteName: SITE_NAME,
      images: [ogImage],
      locale: content.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: content.twitterTitle,
      description: content.twitterDescription,
      images: ["/images/og.png"],
    },
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages: {
        en: `${SITE_URL}/en`,
        ar: `${SITE_URL}/ar`,
        "x-default": `${SITE_URL}/`,
      },
    },
  };
}
