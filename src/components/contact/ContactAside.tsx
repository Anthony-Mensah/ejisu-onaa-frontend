import { Reveal } from '@/components/Reveal'
import { verifiedContactChannels } from '@/data/contact'

const guidance = [
  'The organisation you represent, if applicable.',
  'The development area you are interested in.',
  'The nature of the proposed collaboration.',
  'Any relevant background that helps us understand your enquiry.',
] as const

export function ContactAside() {
  const hasVerifiedChannel = Boolean(
    verifiedContactChannels.email ||
      verifiedContactChannels.phone ||
      verifiedContactChannels.address,
  )

  return (
    <div className="space-y-10 lg:space-y-12">
      <Reveal>
        <section>
          <p className="text-eyebrow text-heritage-gold uppercase">
            Other ways to connect
          </p>
          <h3 className="font-heading mt-3 text-2xl text-foreground">
            Begin with the enquiry form
          </h3>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
            For now, the most reliable way to reach the initiative is through
            the form on this page. It helps authorised representatives
            understand who is writing and why.
          </p>
          {!hasVerifiedChannel ? (
            <p className="mt-4 border-l border-heritage-gold/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              Verified email, telephone and postal details will be published
              here once confirmed. Placeholder channels are intentionally not
              shown as official contact methods.
            </p>
          ) : (
            <ul className="mt-5 space-y-3 text-sm text-foreground">
              {verifiedContactChannels.email ? (
                <li>
                  <span className="block text-xs tracking-wide text-muted-foreground uppercase">
                    Email
                  </span>
                  {verifiedContactChannels.email}
                </li>
              ) : null}
              {verifiedContactChannels.phone ? (
                <li>
                  <span className="block text-xs tracking-wide text-muted-foreground uppercase">
                    Phone
                  </span>
                  {verifiedContactChannels.phone}
                </li>
              ) : null}
              {verifiedContactChannels.address ? (
                <li>
                  <span className="block text-xs tracking-wide text-muted-foreground uppercase">
                    Address
                  </span>
                  {verifiedContactChannels.address}
                </li>
              ) : null}
            </ul>
          )}
        </section>
      </Reveal>

      <Reveal delay={0.05}>
        <section className="border-t border-border/80 pt-10">
          <h3 className="font-heading text-2xl text-foreground">
            Help us understand your enquiry.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Clear context helps the initiative respond thoughtfully. Where you
            can, please include:
          </p>
          <ul className="mt-5 space-y-3">
            {guidance.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[0.9375rem] leading-snug text-foreground"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-heritage-gold"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  )
}
