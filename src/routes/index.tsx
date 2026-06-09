import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import portrait from "@/assets/portrait.jpg";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { featuredArticles, clinicalNotes, journalCategories } from "@/lib/content";
import { ExternalLink } from "@/components/external-link";
import { CONTACT_LINKS, HOME_CONTACT_ITEMS, isExternalHref } from "@/lib/contacts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Артём Свириденко — Хирург. Автор." },
      { name: "description", content: "Ко всему живому стоит прикасаться осторожно. Статьи, клинические наблюдения и размышления." },
      { property: "og:title", content: "Артём Свириденко" },
      { property: "og:description", content: "Хирург. Автор." },
    ],
  }),
  component: Home,
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

function Home() {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <SiteNav />

      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0">
          <motion.img
            src={portrait}
            alt="Артём Свириденко — портрет"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 md:h-[105%] w-full object-cover object-[70%_] short:w-[38%] short:opacity-40 landscape:max-lg:scale-125 landscape:max-lg:opacity-50 md:w-[55%] md:object-center md:[object-position:92%_30%] portrait:translate-x-[26%] md:translate-y-0 portrait:-translate-y-25"
            width={1280}
            height={1600}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/65 to-transparent landscape:max-lg:via-paper/92 short:via-paper/95 md:via-paper/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-6 pb-16 pt-32 max-md:justify-between md:px-12 md:pb-10 md:pt-20 lg:pt-30 portrait:translate-y-13">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden md:flex md:items-end md:justify-between md:gap-6 md:-mt-6 lg:-mt-10"
            aria-hidden="true"
          />

          <div className="min-w-0 md:flex md:flex-1 md:items-center">
            <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display max-w-full text-[12vw] leading-[0.92] landscape:max-lg:text-[length:clamp(1.75rem,4.5vw+0.25rem,2.75rem)] short:text-[length:clamp(1.75rem,4.5vw+0.25rem,2.75rem)] md:text-[7.5vw] lg:text-[6.2rem]"
            >
              Ко всему<br />
              живому<br />
              <em className="italic text-muted-foreground">стоит прикасаться</em><br />
              осторожно.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.9 }}
              className="mt-10 max-w-xl landscape:max-lg:max-w-sm text-base leading-relaxed text-foreground/75 md:text-lg"
            >
              <span className="font-medium text-foreground">Хирург. Автор.</span><br />
              Здесь я публикую статьи, клинические наблюдения, размышления о&nbsp;медицине, людях и&nbsp;устройстве мира.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="relative z-10 mt-10 flex flex-wrap items-center gap-4 md:mt-14"
            >
              <ExternalLink
                href={CONTACT_LINKS.telegram.href}
                className="group relative z-10 inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[12px] uppercase tracking-[0.2em] text-background transition-all hover:gap-5"
              >
                Читать Telegram <span>→</span>
              </ExternalLink>
              <Link
                to="/articles"
                className="group inline-flex items-center gap-3 px-2 py-4 text-[12px] uppercase tracking-[0.2em] text-foreground"
              >
                <span className="border-b border-foreground/30 pb-1 transition-colors group-hover:border-foreground">Статьи</span>
              </Link>
            </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="flex items-end justify-between gap-6"
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="block h-8 w-px bg-foreground/30" />
              <span>Прокрутите<br />ниже</span>
            </div>
            <p className="hidden max-w-xs text-xs leading-relaxed text-muted-foreground md:block">
              Тихое издание о медицине, внимании и решениях,<br />которые нельзя отменить.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-12 md:grid-cols-12">
            <motion.div {...fadeUp} className="md:col-span-3">
              <p className="eyebrow">Манифест</p>
            </motion.div>
            <motion.div {...fadeUp} className="md:col-span-9">
              <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">
                Внимание<br />как форма <em className="italic">уважения.</em>
              </h2>
              <div className="mt-12 grid gap-8 text-lg leading-relaxed text-foreground/80 md:grid-cols-2 md:text-xl">
                <p>
                  Самые важные решения редко принимаются быстро.
                  Понимание требует наблюдения, терпения и&nbsp;готовности
                  смотреть глубже очевидного.
                </p>
                <p>
                  Этот сайт — собрание идей, наблюдений, клинического
                  опыта и&nbsp;вопросов, которые заслуживают вдумчивого
                  рассмотрения.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLES */}
      <section id="articles" className="rule-top bg-muted/30">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <motion.div {...fadeUp} className="flex items-end justify-between gap-8 pb-16">
            <div>
              <h2 className="font-display text-5xl leading-none md:text-7xl">Избранные статьи</h2>
            </div>
            <Link to="/articles" className="hidden text-[12px] uppercase tracking-[0.2em] hover:underline md:inline-block">
              Все статьи →
            </Link>
          </motion.div>

          <div className="grid gap-px bg-rule md:grid-cols-2">
            {featuredArticles.map((a, i) => (
              <motion.article
                key={a.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className="group relative cursor-pointer bg-paper p-8 transition-colors hover:bg-foreground hover:text-background md:p-12"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-background/60">
                  <span className="font-mono">№ {a.id}</span>
                  <span>{a.category}</span>
                </div>
                <h3 className="font-display mt-8 text-3xl leading-[1.05] md:text-5xl">
                  {a.title}
                </h3>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground/70 group-hover:text-background/75">
                  {a.excerpt}
                </p>
                <div className="rule-top mt-10 flex items-center justify-between pt-5 text-xs text-muted-foreground group-hover:text-background/60">
                  <span>{a.date}</span>
                  <span>{a.readTime} чтения</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL NOTES */}
      <section id="clinical-notes" className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-12 md:grid-cols-12">
            <motion.div {...fadeUp} className="md:col-span-4">
              <h2 className="font-display text-5xl landscape:max-lg:text-4xl leading-none md:text-6xl">
                Клинические<br />наблюдения
              </h2>
              <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Истории и&nbsp;анализ — не реклама. Каждое наблюдение —
                разговор о&nbsp;решении, неопределённости и&nbsp;исходе.
              </p>
              <Link to="/clinical-notes" className="mt-8 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] hover:underline">
                Все наблюдения →
              </Link>
            </motion.div>

            <div className="md:col-span-8">
              <ul>
                {clinicalNotes.map((c, i) => (
                  <motion.li
                    key={c.n}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                    className="group grid cursor-pointer grid-cols-12 items-baseline gap-4 border-t border-rule py-10 last:border-b"
                  >
                    <span className="col-span-2 font-mono text-xs uppercase tracking-widest text-muted-foreground md:col-span-2">
                      {c.n}
                    </span>
                    <div className="col-span-10 md:col-span-8">
                      <h3 className="font-display text-2xl leading-snug transition-transform group-hover:translate-x-2 md:text-3xl">
                        {c.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                        {c.summary}
                      </p>
                    </div>
                    <span className="col-span-12 text-xs text-muted-foreground md:col-span-2 md:text-right">
                      {c.date}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section id="journal" className="rule-top bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <motion.div {...fadeUp} className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-6xl landscape:max-lg:text-7xl leading-[0.95] md:text-8xl">Журнал</h2>
              <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-background/70">
                Растущая личная база знаний — заметки, выписки, размышления,
                незавершённые идеи. Архив мышления вслух.
              </p>
            </div>
            <div className="md:col-span-7">
              <ul className="grid grid-cols-1 gap-px bg-background/15 sm:grid-cols-2">
                {journalCategories.map((cat, i) => (
                  <motion.li
                    key={cat.name}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                    className="group flex cursor-pointer items-baseline justify-between bg-foreground p-8 transition-colors hover:bg-background/10"
                  >
                    <span className="font-display text-3xl md:text-4xl">{cat.name}</span>
                    <span className="font-mono text-xs tracking-widest text-background/50">
                      {String(cat.count).padStart(3, "0")}
                    </span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 text-right">
                <Link to="/journal" className="text-[12px] uppercase tracking-[0.2em] hover:underline">
                  Открыть журнал →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TELEGRAM */}
      <section className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-48">
          <motion.div {...fadeUp} className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-5xl leading-[1.02] md:text-8xl">
              Большая часть мыслей<br />
              остаётся <em className="italic text-muted-foreground">за пределами</em><br />
              сайта.
            </h2>
            <p className="mx-auto mt-12 max-w-xl text-lg leading-relaxed text-foreground/75">
              Telegram — продолжающаяся записная книжка. Наблюдения из практики,
              исследования, незавершённые идеи и&nbsp;размышления, которые могут
              никогда не&nbsp;стать полноценными статьями.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16"
            >
              <ExternalLink
                href={CONTACT_LINKS.telegram.href}
                className="group inline-flex items-center gap-6 border border-foreground px-10 py-7 transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="font-display text-3xl md:text-4xl">Перейти в Telegram</span>
                <span className="text-2xl transition-transform group-hover:translate-x-2">→</span>
              </ExternalLink>
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                @artemsviridenko · обновляется регулярно
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="rule-top bg-muted/30">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-16 md:grid-cols-12">
            <motion.div {...fadeUp} className="md:col-span-5">
              <h2 className="font-display text-6xl leading-[0.95] md:text-8xl">
                Об<br />авторе
              </h2>
            </motion.div>
            <motion.div {...fadeUp} className="md:col-span-7">
              <div className="space-y-7 text-lg leading-[1.7] text-foreground/85">
                <p className="font-display text-3xl leading-[1.2] text-foreground md:text-4xl">
                  Меня интересует не «как сделать», а «почему именно так».
                </p>
                <p>
                  Я работаю хирургом. Большая часть профессии — это
                  не&nbsp;техника и&nbsp;не&nbsp;знания, а&nbsp;способность
                  оставаться внимательным, когда давление обстоятельств
                  предлагает обратное.
                </p>
                <p>
                  Я пишу, потому что письмо — это форма мышления.
                  Записывая, я понимаю медленнее и&nbsp;точнее.
                  Эти заметки — попытка делиться не результатами,
                  а&nbsp;ходом размышления.
                </p>
                <p className="text-muted-foreground">
                  Любопытство. Ответственность. Учёба, которая не&nbsp;заканчивается.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="/about" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] hover:underline">
                  Подробнее →
                </Link>
                <a
                  href={CONTACT_LINKS.prodoctorov.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground hover:underline"
                >
                  Отзывы пациентов →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="rule-top">
        <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-12 md:grid-cols-12">
            <motion.div {...fadeUp} className="md:col-span-4">
              <h2 className="font-display text-5xl leading-none md:text-6xl">Контакт</h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Новые тексты — в&nbsp;Telegram. Запись и&nbsp;вопросы — WhatsApp.
                Отзывы пациентов — на&nbsp;ПроДокторов.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="md:col-span-8">
              <ul className="divide-y divide-rule border-y border-rule">
                {HOME_CONTACT_ITEMS.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={isExternalHref(c.href) ? "_blank" : undefined}
                      rel={isExternalHref(c.href) ? "noreferrer" : undefined}
                      className="group grid grid-cols-[140px_1fr_32px] items-center gap-6 py-8"
                    >
                      <span className="eyebrow shrink-0">{c.label}</span>
                      <span
  className={`font-display min-w-0 text-right leading-snug transition-transform group-hover:-translate-x-2 ${
    c.label === "ПроДокторов"
      ? "text-[0.8rem] md:text-2xl"
      : "text-[length:clamp(0.875rem,3vw,1.875rem)]"
  }`}
>
  {c.value}
</span>
                      <span className="text-xl text-muted-foreground transition-transform group-hover:translate-x-2">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
