"use client"

import { ArrowRight } from "lucide-react"

import { useContactStore } from "@/stores/contact-store"
import { cn } from "@/lib/utils"
import {
  CONTACT_HEADER,
  CONTACT_MESSAGE,
  CONTACT_METHODS,
  CONTACT_SOCIALS,
} from "@/constants/contact"

export function Contact() {
  const open = useContactStore((s) => s.open)

  return (
    <section id="contact" aria-label="Contact" className="mt-6 sm:mt-10">
      <p className="flex-center mx-auto w-fit gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-blue-600">
        <span aria-hidden className="size-1.5 rounded-full bg-blue-600" />
        {CONTACT_HEADER.badge}
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-16 ">
        {/* Headline */}
        <div className="md:col-span-5 flex flex-col justify-center items-center md:justify-start md:items-start">
          <h2 className="big-heading font-bold">
            {CONTACT_HEADER.headingFirst}{" "}
            {CONTACT_HEADER.headingSecond}{" "}
            <span className="text-blue-600">{CONTACT_HEADER.headingAccent}</span>
          </h2>
          <p className="mt-7 max-w-[19rem] text-center md:text-left text-sm text-muted-foreground">
            {CONTACT_HEADER.note}
          </p>
        </div>

        {/* Direct channels + socials */}
        <div className="min-w-0 md:col-span-7">
          <div className="space-y-2">
            {CONTACT_METHODS.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noreferrer" : undefined}
                className="group flex-center justify-between gap-4 border border-border px-5 py-4 transition-colors hover:border-blue-600"
              >
                <span className="font-mono  text-muted-foreground transition-colors group-hover:text-blue-600">
                  {method.label}
                </span>
                <span className="flex-center min-w-0 gap-2 font-mono text-sm text-foreground transition-colors group-hover:text-blue-600">
                  <span className="truncate">{method.value}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={open}
              className="group flex-center w-full cursor-pointer justify-between gap-4 border border-border px-5 py-4 text-left transition-colors hover:border-blue-600"
            >
              <span className="font-mono text-muted-foreground transition-colors group-hover:text-blue-600">
                {CONTACT_MESSAGE.label}
              </span>
              <span className="flex-center min-w-0 gap-2 font-mono text-sm text-foreground transition-colors group-hover:text-blue-600">
                <span className="truncate">{CONTACT_MESSAGE.value}</span>
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </span>
            </button>
          </div>

          {/* Socials - 2x2 divided grid on mobile, plain text row on desktop */}
          <div className="mt-8 grid grid-cols-[repeat(2,minmax(0,1fr))] border border-border md:flex md:flex-wrap md:items-center md:gap-x-6 md:border-0">
            {CONTACT_SOCIALS.map((social, index) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "flex-center min-w-0 border-border px-2.5 py-3 font-mono text-muted-foreground transition-colors hover:text-blue-600 md:gap-x-2 md:border-0 md:px-0 md:py-0 md:tracking-[0.12em]",
                  index % 2 === 1 && "border-l",
                  index > 1 && "border-t"
                )}
              >
                <span className="min-w-0 truncate">{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
