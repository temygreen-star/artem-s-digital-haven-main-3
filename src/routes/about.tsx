import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Об авторе — Артём Свириденко" },
      { name: "description", content: "Хирург, автор, исследователь. О любопытстве, ответственности и непрерывном обучении." },
      { property: "og:title", content: "Об авторе — Артём Свириденко" },
      { property: "og:description", content: "О любопытстве, ответственности и непрерывном обучении." },
      { property: "og:image", content: "/__l5e/og-about.jpg" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <SiteNav />
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.2, duration: 1 }}
  className="absolute bottom-10 left-6 md:left-12 flex items-end gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
>
  <span className="block h-8 w-px bg-foreground/30" />
  <span>
    Прокрутите<br />
    ниже
  </span>
</motion.div>
      <header className="relative pt-40 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="grid gap-16 pb-20 md:grid-cols-12 md:pb-32"
          >
            <div className="min-w-0 md:col-span-7">
              <h1 className="font-display text-display-page-sm">
                Об<br /><em className="italic text-muted-foreground">авторе</em>
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
  Кандидат медицинских наук. Доцент.<br />
  Челюстно-лицевой хирург.
</p>
            </div>
            <div className="min-w-0 md:col-span-5">
              <motion.img
                src={portrait}
                alt="Артём Свириденко"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[4/5] w-full scale-110 -translate-y-6 object-cover grayscale md:scale-115 md:-translate-y-15"
                loading="lazy"
                width={1080}
                height={1350}
              />
            </div>
          </motion.div>
        </div>
      </header>

      <section className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-32">
          <div className="grid gap-16 md:grid-cols-12">
            <aside className="min-w-0 md:col-span-3">
              <p className="eyebrow mb-6">Принципы</p>
              <ul className="space-y-4 text-sm">
                <li>— Любопытство первее уверенности</li>
                <li>— Внимание как форма уважения</li>
                <li>— Ответственность за необратимое</li>
                <li>— Учёба, которая не заканчивается</li>
              </ul>
            </aside>

            <div className="min-w-0 md:col-span-9">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="space-y-8 text-xl leading-[1.65] text-foreground/85 md:text-2xl"
              >
                <p className="font-display text-display-section text-foreground">
                  Я не верю в&nbsp;истории, начинающиеся с&nbsp;достижений.
                </p>
                <p>
                  Профессия научила меня осторожности — особенно в&nbsp;разговорах
                  о&nbsp;самом себе. Хирургия — это не&nbsp;коллекция операций,
                  а&nbsp;тысячи маленьких решений, большинство из&nbsp;которых
                  никто никогда не&nbsp;увидит.
                </p>
                <p>
                  Я пишу, потому что письмо замедляет мышление настолько,
                  чтобы стало видно его форму. Иногда форма оказывается
                  неудобной — это и&nbsp;есть самое интересное.
                </p>
                <p className="text-muted-foreground">
                  Этот сайт — не&nbsp;витрина. Скорее — кабинет с&nbsp;открытой дверью.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
