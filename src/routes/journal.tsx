import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { journalCategories } from "@/lib/content";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Журнал — Артём Свириденко" },
      { name: "description", content: "Растущая личная база знаний: хирургия, медицина, решения, человеческая природа, исследования, заметки." },
      { property: "og:title", content: "Журнал" },
      { property: "og:description", content: "Личная база знаний — заметки, выписки, идеи." },
    ],
  }),
  component: JournalPage,
});

const entries = [
  { cat: "Принятие решений", title: "Эвристика «спросить, а не предположить»", date: "06.06.2026" },
  { cat: "Хирургия", title: "Ритм бригады в долгой операции", date: "02.06.2026" },
  { cat: "Заметки", title: "Чему меня научил утренний обход", date: "29.05.2026" },
  { cat: "Человеческая природа", title: "О том, как пациенты слышат плохие новости", date: "21.05.2026" },
  { cat: "Исследования", title: "Заметки к статье Tversky & Kahneman, 1974", date: "14.05.2026" },
  { cat: "Медицина", title: "Маленькие решения, большие исходы", date: "08.05.2026" },
  { cat: "Хирургия", title: "Шов, который держит дольше, чем нужно", date: "01.05.2026" },
  { cat: "Заметки", title: "Что я перестал делать за последние пять лет", date: "24.04.2026" },
];

function JournalPage() {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <SiteNav />
      <header className="pt-40 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="pb-16 md:pb-24"
          >
            <h1 className="font-display text-display-word">Журнал</h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Постоянно пополняемая база знаний. Заметки, выписки, рабочие
              гипотезы, цитаты. Мышление вслух, без претензии на&nbsp;завершённость.
            </p>
          </motion.div>
        </div>
      </header>

      <section className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="min-w-0 md:col-span-3">
              <p className="eyebrow mb-6">Категории</p>
              <ul className="space-y-3">
                {journalCategories.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-rule pb-2">
                    <span className="font-display text-2xl leading-tight landscape:max-lg:text-[1.05rem]">
  {c.name}
</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(c.count).padStart(3, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 md:col-span-9">
              <p className="eyebrow mb-6">Последние записи</p>
              <ul className="border-t border-rule">
                {entries.map((e, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.04 }}
                    className="group grid cursor-pointer grid-cols-12 items-baseline gap-4 border-b border-rule py-6 hover:bg-muted/40"
                  >
                    <span className="col-span-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground md:col-span-2">
                      {e.date}
                    </span>
                    <span className="col-span-3 text-[11px] uppercase tracking-widest text-muted-foreground md:col-span-2 landscape:max-lg:text-[8px] landscape:max-lg:leading-tight">
  {e.cat}
</span>
                    <span className="col-span-12 font-display text-2xl leading-snug transition-transform group-hover:translate-x-2 md:col-span-7 md:text-3xl">
                      {e.title}
                    </span>
                    <span className="col-span-12 text-right text-muted-foreground md:col-span-1">→</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
