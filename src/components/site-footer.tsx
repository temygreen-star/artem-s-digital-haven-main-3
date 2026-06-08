import { Link } from "@tanstack/react-router";
import { CONTACT_LINKS } from "@/lib/contacts";

export function SiteFooter() {
  return (
    <footer className="rule-top mt-32">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-[length:clamp(2rem,5vw+0.5rem,3rem)] leading-[0.95]">
              Артём<br />Свириденко
            </p>
            <p className="mt-6 max-w-sm text-sm text-muted-foreground">
              Хирург. Автор.
              Личный сайт и архив размышлений.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Навигация</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/articles" className="hover:underline">Статьи</Link></li>
              <li><Link to="/clinical-notes" className="hover:underline">Клинические наблюдения</Link></li>
              <li><Link to="/journal" className="hover:underline">Журнал</Link></li>
              <li><Link to="/about" className="hover:underline">Обо мне</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Контакт</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={CONTACT_LINKS.telegram.href} className="hover:underline" target="_blank" rel="noreferrer">
                  Telegram — {CONTACT_LINKS.telegram.value}
                </a>
              </li>
              <li>
                <a href={CONTACT_LINKS.whatsapp.href} className="hover:underline" target="_blank" rel="noreferrer">
                  WhatsApp — {CONTACT_LINKS.whatsapp.value}
                </a>
              </li>
              <li>
                <a href={CONTACT_LINKS.prodoctorov.href} className="hover:underline" target="_blank" rel="noreferrer">
                  ПроДокторов — отзывы пациентов
                </a>
              </li>
              <li>
                <a href={CONTACT_LINKS.email.href} className="hover:underline">
                  {CONTACT_LINKS.email.value}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rule-top mt-16 flex flex-col items-start justify-between gap-3 pt-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Artem Sviridenko. All rights reserved.</span>
          <span className="font-mono">Designed as a quiet publication.</span>
        </div>
      </div>
    </footer>
  );
}
