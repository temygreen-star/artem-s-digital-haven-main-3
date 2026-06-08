import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { clinicalNotes } from "@/lib/content";

export const Route = createFileRoute("/clinical-notes")({
  head: () => ({
    meta: [
      { title: "Клинические наблюдения — Артём Свириденко" },
      { name: "description", content: "Клинические наблюдения и истории. Решения, неопределённость и исходы." },
      { property: "og:title", content: "Клинические наблюдения" },
      { property: "og:description", content: "Истории о решениях, неопределённости и исходах." },
    ],
  }),
  component: ClinicalPage,
});

const extra = [
  { n: "Случай 044", title: "Время как лечебный фактор", summary: "О пациенте, для которого лучшим решением оказалось подождать ещё одну неделю.", date: "декабрь 2025" },
  { n: "Случай 043", title: "Команда, которая молчит", summary: "Что показал разбор операции, в которой не прозвучало ни одного лишнего слова.", date: "ноябрь 2025" },
  { n: "Случай 042", title: "Послеоперационный разговор", summary: "Как меняется доверие, когда хирург приходит сам, а не передаёт через коллегу.", date: "октябрь 2025" },
];

const all = [...clinicalNotes, ...extra];

function ClinicalPage() {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <SiteNav />
      <header className="pt-40 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="pb-20 md:pb-32"
          >
            <h1 className="font-display text-display-page-sm">
              Клинические<br /><em className="italic text-muted-foreground">наблюдения</em>
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Каждое наблюдение — это история о&nbsp;выборе. Без рекламы,
              без обещаний, без упрощений. Фокус — на&nbsp;ходе мышления,
              сомнениях и&nbsp;том, что осталось неизвестным.
            </p>
          </motion.div>
        </div>
      </header>

      <section>
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <ul className="border-t border-rule">
            {all.map((c, i) => (
              <motion.li
                key={c.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
                className="group grid grid-cols-12 gap-6 border-b border-rule py-14 md:py-20"
              >
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.n}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{c.date}</p>
                </div>
                <div className="col-span-12 min-w-0 md:col-span-9">
                  <h2 className="font-display text-display-card">{c.title}</h2>
                  <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-foreground/75 md:text-base">
                    {c.summary}
                  </p>
                  <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Анализ · Решение · Исход
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
