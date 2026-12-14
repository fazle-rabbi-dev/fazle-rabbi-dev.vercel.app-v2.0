"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

import { FOOTER_SOCIALS } from "@/constants/footer"
import { NAV_CONTACT, NAV_LINKS } from "@/constants/navigation"
import { hero_profile } from "@/lib/portfolio-data"
import { scrollToSection } from "@/lib/scroll"
import { SocialIcon } from "@/components/shared/social-icons"

const NAV_ITEMS = [
  ...NAV_LINKS,
  { label: NAV_CONTACT.label, target: NAV_CONTACT.href },
]

export function Footer() {
  const year = new Date().getFullYear()
  const pathname = usePathname()
  const router = useRouter()
  const pendingTarget = React.useRef<string | null>(null)

  function goToSection(target: string) {
    if (pathname === "/") {
      scrollToSection(target)
    } else {
      pendingTarget.current = target
      router.push("/")
    }
  }

  React.useEffect(() => {
    if (pathname === "/" && pendingTarget.current) {
      const target = pendingTarget.current
      pendingTarget.current = null
      const id = setTimeout(() => scrollToSection(target), 100)
      return () => clearTimeout(id)
    }
  }, [pathname])

  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="max-body py-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
          {/* Name + copyright */}
          <div>
            <p className="text-sm font-semibold">{hero_profile.name}</p>
            <p className="mt-1 font-mono text-xs text-white/40">
              &copy; {year} all rights reserved
            </p>
          </div>

          {/* Section links */}
          <nav
            aria-label="Footer"
            className="mx-auto flex w-fit max-w-[calc(100%-7rem)] flex-wrap justify-center gap-x-4 gap-y-2 font-mono text-xs text-white/60 md:mx-0 md:max-w-none md:gap-x-6"
          >
            {NAV_ITEMS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => goToSection(link.target)}
                className="cursor-pointer transition-colors hover:text-blue-600"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="text-white/50 transition-colors hover:text-blue-600"
              >
                <SocialIcon brand={social.brand} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
