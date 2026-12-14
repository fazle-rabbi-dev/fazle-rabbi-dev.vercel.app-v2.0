import { hero_profile } from "@/lib/portfolio-data"

export const CONTACT_HEADER = {
  badge: "Contact",
  headingFirst: "Let's build",
  headingSecond: "something",
  headingAccent: "great.",
  note: "Tell me about the project, timeline and budget. I reply within 24 hours.",
}

export type ContactMethod = {
  label: string
  value: string
  href: string
  external?: boolean
}

export const CONTACT_METHODS: ContactMethod[] = [
  {
    label: "email",
    value: hero_profile.email,
    href: `mailto:${hero_profile.email}`,
  },
  {
    label: "whatsapp",
    value: "fazlerabbi_dev",
    href: hero_profile.whatsapp,
    external: true,
  },
  {
    label: "telegram",
    value: "@fazlerabbidev",
    href: "https://t.me/fazlerabbidev",
    external: true,
  },
]

export const CONTACT_MESSAGE = {
  label: "send message",
  value: "open form",
}

export const CONTACT_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/fazle-rabbi-dev",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fazlerabbidev",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/fazle_rabbi_dev",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/fazlerabbidev",
  },
]
