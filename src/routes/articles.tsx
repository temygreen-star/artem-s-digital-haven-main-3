import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { featuredArticles } from "@/lib/content";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Статьи — Артём Свириденко" },
      { name: "description", content: "Эссе и статьи о медицине, хирургии, решениях и человеческой природе." },
      { property: "og:title", content: "Статьи — Артём Свириденко" },
      { property: "og:description", content: "Эссе и статьи о медицине, хирургии и решениях." },
    ],
  }),
  component: ArticlesPage,
});

const all = [
  ...featuredArticles,
  {
    id: "05",
    title: "Память тела",
    excerpt: "О том, что руки знают раньше головы, и почему этому стоит доверять с осторожностью.",
    date: "5 января 2026",
    readTime: "7 мин",
    category: "Хирургия",
  },
  {
    id: "06",
    title: "Невыносимая лёгкость уверенности",
    excerpt: "Когнитивные ловушки врача, который слишком уверен в собственном опыте.",
    date: "18 декабря 2025",
    readTime: "10 мин",
    category: "Решения",
  },
  {
    id: "07",
    title: "Разговор перед операцией",
    excerpt: "Что нужно успеть сказать пациенту до того, как наркоз сделает разговор невозможным.",
    date: "30 ноября 2025",
    readTime: "9 мин",
    category: "Медицина",
  },
];

function ArticlesPage() {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <SiteNav />
      <header className="pt-40 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="grid gap-12 pb-20 md:grid-cols-12 md:pb-32"
          >
            <div className="min-w-0 md:col-span-3">
              <p className="eyebrow">Архив</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">№ 01 — № {String(all.length).padStart(2,"0")}</p>
            </div>
            <div className="min-w-0 md:col-span-9">
              <h1 className="font-display text-display-word">Статьи</h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Длинные тексты — там, где короткой записи недостаточно.
                О&nbsp;медицине, решениях, людях и&nbsp;устройстве мира.
              </p>
            </div>
          </motion.div>
        </div>
      </header>

      <section>
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <ul className="border-t border-rule">
            {all.map((a, i) => (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.04 }}
                className="group border-b border-rule"
              >
                <Link to="/articles" className="grid grid-cols-12 items-baseline gap-4 py-10 transition-colors md:py-14">
                  <span className="col-span-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    № {a.id}
                  </span>
                  <div className="col-span-10 md:col-span-7">
                    <h2 className="font-display text-display-card transition-transform group-hover:translate-x-2">
                      {a.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                      {a.excerpt}
                    </p>
                  </div>
                  <div className="col-span-12 flex items-baseline justify-between text-xs uppercase tracking-widest text-muted-foreground md:col-span-3 md:flex-col md:items-end md:gap-2 md:text-right">
                    <span>{a.category}</span>
                    <span>{a.date}</span>
                    <span>{a.readTime}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
