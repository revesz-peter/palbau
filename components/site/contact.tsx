import { useTranslations } from "next-intl"

import { site, telHref } from "@/lib/site"

import { ContactForm } from "./contact-form"
import { Reveal } from "./reveal"

const FACTS = ["turnkey", "price", "experience"] as const

export function Contact() {
  const t = useTranslations("contact")

  return (
    <section id="kapcsolat" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[100rem] px-5 pt-14 pb-14 md:px-10 md:pt-24 md:pb-28">
        <Reveal>
          <ul className="grid gap-6 border-y-2 border-current/30 py-8 md:grid-cols-3 md:gap-10 md:py-10">
            {FACTS.map((key) => (
              <li
                key={key}
                className="text-2xl leading-snug font-semibold text-pretty md:text-3xl"
              >
                {t(`facts.${key}`)}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-12 grid grid-cols-12 gap-x-2 gap-y-10 md:mt-20 md:gap-x-6">
          <Reveal className="col-span-12 lg:col-span-5 lg:pr-6">
            <h2
              id="contact-title"
              className="max-w-[18ch] text-[clamp(1.7rem,9.6vw,2.1rem)] leading-[1.12] font-semibold tracking-[-0.01em] text-balance md:text-[clamp(2.1rem,3.8vw,4rem)]"
            >
              {t("title")}
            </h2>
            <p className="mt-5 max-w-[36ch] text-xl leading-normal text-pretty">
              {t("body")}
            </p>
            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-base">{t("phoneLabel")}</dt>
                <dd>
                  <a
                    href={telHref}
                    className="text-2xl font-semibold whitespace-nowrap underline underline-offset-4 md:text-3xl"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-base">{t("emailLabel")}</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-2xl font-semibold break-all underline underline-offset-4 md:text-3xl"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
