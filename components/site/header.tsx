"use client"

import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Link, usePathname } from "@/i18n/navigation"
import { site, telHref } from "@/lib/site"
import { cn } from "@/lib/utils"

import { LanguageSwitcher } from "./language-switcher"

export function Header() {
  const t = useTranslations("nav")
  const isHome = usePathname() === "/"
  const [heroVisible, setHeroVisible] = useState(true)
  const overHero = isHome && heroVisible

  useEffect(() => {
    const hero = document.getElementById("hero")
    if (!hero) return
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [isHome])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
        overHero
          ? "border-transparent bg-background stage:bg-transparent"
          : "border-border bg-background"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between gap-2 px-5 min-[420px]:gap-4 md:h-[4.5rem] md:px-10">
        <Link
          href="/"
          aria-label={t("home")}
          className="inline-flex min-h-11 items-center text-lg font-semibold whitespace-nowrap min-[420px]:text-xl md:text-2xl"
        >
          {t("brand")}
        </Link>
        <div className="flex items-center gap-1 min-[420px]:gap-2 md:gap-5">
          <LanguageSwitcher />
          <a
            href={telHref}
            aria-label={t("callFull", { phone: site.phone })}
            className={buttonVariants({
              className: "h-11 px-3 whitespace-nowrap md:px-4 md:text-lg",
            })}
          >
            <span className="md:hidden">{t("call")}</span>
            <span className="hidden md:inline">{site.phone}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
