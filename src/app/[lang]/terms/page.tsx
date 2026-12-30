import type { Metadata } from 'next';
import { Fragment } from 'react';
import { Lang, t } from '@/i18n/translations';
import { LEGAL } from '@/lib/legal';

const LANGS = ['en', 'he', 'ar', 'es', 'de', 'fr'] as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = rawLang as Lang;
  return {
    title: t(lang).terms_title,
    alternates: {
      canonical: `https://bellyoff.app/${lang}/terms/`,
      languages: {
        ...Object.fromEntries(LANGS.map((l) => [l, `https://bellyoff.app/${l}/terms/`])),
        'x-default': 'https://bellyoff.app/en/terms/',
      },
    },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang as Lang;
  const tr = t(lang);
  const text = LEGAL.terms[lang];
  return (
    <section className="py-16 bg-white dark:bg-[#111216]">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{tr.terms_title}</h1>
        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-[#8A8A9A]">
          <p><strong>{text.updated}</strong></p>
          {text.sections.map(([title, body], i) => (
            <Fragment key={title}>
              <h2>{i + 1}. {title}</h2>
              <p>{body}</p>
            </Fragment>
          ))}
          <h2>{text.sections.length + 1}. {text.contact}</h2>
          <p>{text.ask} <a href="mailto:legal@bellyoff.app"><bdi>legal@bellyoff.app</bdi></a></p>
        </div>
      </div>
    </section>
  );
}
