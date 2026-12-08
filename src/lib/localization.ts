import { supportedLocales, type LocaleCode } from "@/lib/international";

export type TranslationCatalog = Partial<Record<LocaleCode, Record<string, string>>>;

const normalizedCatalogCache = new WeakMap<Record<string, string>, Map<string, string>>();

export function getLocaleFromPath(pathname: string): LocaleCode {
  const firstSegment = pathname.split("/")[1];
  return supportedLocales.find((locale) => locale.code === firstSegment)?.code ?? "en";
}

export function normalizeTranslationText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function translateText(
  locale: LocaleCode,
  text: string,
  translations: TranslationCatalog,
): string {
  if (locale === "en") return text;
  const catalog = translations[locale];
  const normalized = normalizeTranslationText(text);
  if (!catalog) return text;
  let normalizedCatalog = normalizedCatalogCache.get(catalog);
  if (!normalizedCatalog) {
    normalizedCatalog = new Map(
      Object.entries(catalog).map(([source, translated]) => [
        normalizeTranslationText(source).toLowerCase(),
        translated,
      ]),
    );
    normalizedCatalogCache.set(catalog, normalizedCatalog);
  }
  const mapped = catalog[text]
    ?? catalog[normalized]
    ?? normalizedCatalog.get(normalized.toLowerCase());
  if (mapped) return mapped;
  return translateGeneratedText(locale, normalized, translations) ?? text;
}

function generatedTranslation(
  locale: LocaleCode,
  values: Record<Exclude<LocaleCode, "en">, string>,
): string | null {
  return locale === "en" ? null : values[locale];
}

function translateGeneratedText(locale: LocaleCode, text: string, translations: TranslationCatalog): string | null {
  const headline = /^(.+) designed for complex, evolving operations$/i.exec(text);
  if (headline) {
    const title = translateText(locale, headline[1], translations);
    return generatedTranslation(locale, {
      zh: `为复杂多变的运营场景打造的${title}`,
      es: `Soluciones de ${title} para operaciones complejas y cambiantes`,
      fr: `Des solutions de ${title} conçues pour des opérations complexes et évolutives`,
      ar: `${title} مصمم للعمليات المعقدة والمتغيرة`,
      de: `${title} für komplexe und sich wandelnde Abläufe`,
      ru: `${title} для сложных и меняющихся процессов`,
    });
  }

  const description = /^(.+) brings together structured discovery, engineering rigor and practical implementation to create technology capabilities suited to real organizational needs\.$/i.exec(text);
  if (description) {
    const title = translateText(locale, description[1], translations);
    return generatedTranslation(locale, {
      zh: `${title}融合了系统化需求梳理、严谨的工程实践与务实的实施方式，打造契合组织实际需求的技术能力。`,
      es: `${title} combina un análisis estructurado, rigor de ingeniería e implementación práctica para crear capacidades tecnológicas adaptadas a las necesidades reales de cada organización.`,
      fr: `${title} associe une analyse structurée, une ingénierie rigoureuse et une mise en œuvre pragmatique afin de créer des capacités technologiques adaptées aux besoins réels de l’organisation.`,
      ar: `يجمع ${title} بين الاستكشاف المنهجي ودقة الهندسة والتنفيذ العملي لبناء قدرات تقنية تلبي احتياجات المؤسسة الفعلية.`,
      de: `${title} verbindet strukturierte Bedarfsermittlung, technische Sorgfalt und praxisnahe Umsetzung zu Technologielösungen, die den tatsächlichen Anforderungen von Organisationen entsprechen.`,
      ru: `${title} объединяет структурированный анализ, инженерную точность и практическую реализацию, создавая технологические возможности с учетом реальных потребностей организации.`,
    });
  }

  const problem = /^Organizations often need (.+) expertise that can be aligned with existing systems, operational constraints and long-term strategic goals\.$/i.exec(text);
  if (problem) {
    const title = translateText(locale, problem[1], translations);
    return generatedTranslation(locale, {
      zh: `组织通常需要${title}方面的专业能力，并确保其与现有系统、运营限制和长期战略目标相协调。`,
      es: `Las organizaciones suelen necesitar experiencia en ${title} que se integre con sus sistemas actuales, sus limitaciones operativas y sus objetivos estratégicos a largo plazo.`,
      fr: `Les organisations ont souvent besoin d’une expertise en ${title} compatible avec leurs systèmes existants, leurs contraintes opérationnelles et leurs objectifs stratégiques à long terme.`,
      ar: `غالبًا ما تحتاج المؤسسات إلى خبرة في ${title} تتوافق مع أنظمتها الحالية وقيودها التشغيلية وأهدافها الاستراتيجية طويلة الأمد.`,
      de: `Organisationen benötigen häufig Fachwissen zu ${title}, das mit bestehenden Systemen, betrieblichen Rahmenbedingungen und langfristigen strategischen Zielen vereinbar ist.`,
      ru: `Организациям часто требуются компетенции в области «${title}», согласованные с существующими системами, операционными ограничениями и долгосрочными стратегическими целями.`,
    });
  }

  const readingTime = /^(\d+) min read$/i.exec(text);
  if (readingTime) {
    return generatedTranslation(locale, {
      zh: `阅读约需 ${readingTime[1]} 分钟`,
      es: `${readingTime[1]} min de lectura`,
      fr: `${readingTime[1]} min de lecture`,
      ar: `${readingTime[1]} دقائق للقراءة`,
      de: `${readingTime[1]} Min. Lesezeit`,
      ru: `${readingTime[1]} мин. чтения`,
    });
  }

  return null;
}
