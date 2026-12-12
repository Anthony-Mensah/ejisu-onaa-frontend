import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

import { BrandLogo } from '@/components/BrandLogo'
import { Container } from '@/components/Container'
import { KenteAccent } from '@/components/KenteAccent'
import { Separator } from '@/components/ui/separator'
import {
  contactPlaceholders,
  navItems,
  opportunityLinks,
  site,
  socialLinks,
} from '@/data/site'

const quickLinks = navItems.filter((item) => item.path !== '/')

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto bg-forest-green text-warm-ivory">
      <KenteAccent className="absolute inset-x-0 top-0" />
      <Container width="wide" className="py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <BrandLogo tone="on-dark" size="lg" />
            <p className="mt-5 font-heading text-lg font-semibold text-heritage-gold">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-warm-ivory/70">
              {site.description}
            </p>
          </div>

          <div>
            <h2 className="text-eyebrow text-heritage-gold uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-warm-ivory/75 transition-colors duration-200 hover:text-heritage-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-heritage-gold uppercase">
              Opportunities
            </h2>
            <ul className="mt-4 space-y-2.5">
              {opportunityLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-sm text-warm-ivory/75 transition-colors duration-200 hover:text-heritage-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-heritage-gold uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-warm-ivory/75">
              <li>
                <span className="block text-xs tracking-wide text-warm-ivory/45 uppercase">
                  Email 
                </span>
                {contactPlaceholders.email}
              </li>
              <li>
                <span className="block text-xs tracking-wide text-warm-ivory/45 uppercase">
                  Phone 
                </span>
                {contactPlaceholders.phone}
              </li>
              <li>
                <span className="block text-xs tracking-wide text-warm-ivory/45 uppercase">
                  Address 
                </span>
                <a
                  href={contactPlaceholders.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1.5 transition-colors hover:text-heritage-gold"
                >
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-heritage-gold"
                    aria-hidden
                  />
                  <span>
                    {contactPlaceholders.address}
                    <span className="mt-0.5 block text-xs text-warm-ivory/55 underline decoration-heritage-gold/40 underline-offset-[0.25em] group-hover:text-heritage-gold">
                      View on Google Maps
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <h2 className="text-eyebrow mt-8 text-heritage-gold uppercase">
              Follow us
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-warm-ivory/75 transition-colors hover:text-heritage-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-warm-ivory/15" />

        <div className="flex flex-col gap-3 text-sm text-warm-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{site.region}</p>
        </div>
      </Container>
    </footer>
  )
}
