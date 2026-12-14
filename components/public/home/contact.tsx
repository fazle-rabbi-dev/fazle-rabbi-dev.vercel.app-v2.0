"use client"

import { ArrowRight } from "lucide-react"

import { useContactStore } from "@/stores/contact-store"
import {
  CONTACT_HEADER,
  CONTACT_MESSAGE,
  CONTACT_METHODS,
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
          <h2 className="big-heading font-bold text-center md:text-left">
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
                className="group flex-center justify-between gap-4 border border-foreground/10 px-5 py-4 transition-colors hover:border-blue-600"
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
              className="group flex-center w-full cursor-pointer justify-between gap-4 border border-foreground/10 px-5 py-4 text-left transition-colors hover:border-blue-600"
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
        </div>
      </div>
    </section>
  )
}
