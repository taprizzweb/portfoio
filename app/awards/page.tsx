import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { PageShell } from '@/components/page-shell'
import { crumbs, graph, personNode } from '@/lib/jsonld'
import { SITE_URL, faqs, images, moreAwards, profile, topAwards } from '@/lib/profile'

const title = 'Saksham Barnela: Principal’s Trophy Winner & Best NCC Cadet, MPS International 2026-27'
const description =
  'Saksham Barnela of Jaipur won the Principal’s Trophy of MPS International and the Best NCC Cadet award at the 2026-27 annual function. See his awards, NCC record and photos.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/awards' },
  openGraph: { type: 'article', url: '/awards', title, description, images: [{ url: images.ncc.src, width: images.ncc.w, height: images.ncc.h, alt: images.ncc.alt }] }
}

const photo = { 'principals-trophy': images.trophy, 'best-ncc-cadet': images.ncc } as const
const qs = faqs.filter(f => /Principal|NCC|awards/i.test(f.q))

export default function Awards() {
  return (
    <PageShell>
      <JsonLd
        data={graph(
          personNode,
          crumbs([['Home', '/'], ['Awards', '/awards']]),
          { '@type': 'WebPage', url: `${SITE_URL}/awards`, name: title, about: { '@id': `${SITE_URL}/#person` } },
          { '@type': 'FAQPage', mainEntity: qs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
        )}
      />
      <p className='text-foreground/60 text-sm font-semibold tracking-[0.14em] uppercase'>Awards · MPS International · 2026-27</p>
      <h1 className='mt-2 text-4xl font-black tracking-tight sm:text-6xl'>Principal’s Trophy & Best NCC Cadet</h1>
      <p className='text-foreground/80 mt-5 max-w-3xl text-lg leading-relaxed'>
        <strong>{profile.name}</strong> from {profile.city} was awarded the <strong>Principal’s Trophy of MPS International</strong> and the{' '}
        <strong>Best NCC Cadet</strong> award at the annual function of the 2026-27 session.
      </p>

      <div className='mt-10 grid gap-6 md:grid-cols-2'>
        {topAwards.map(a => {
          const img = photo[a.id as keyof typeof photo]
          return (
            <article key={a.id} className='bg-card overflow-hidden rounded-2xl border'>
              <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes='(min-width: 768px) 50vw, 100vw' priority className={`h-80 w-full object-cover ${a.id === 'principals-trophy' ? 'object-[50%_68%]' : 'object-top'}`} />
              <div className='p-6'>
                <p className='text-foreground/60 text-xs font-semibold tracking-[0.12em] uppercase'>
                  {a.by} · {a.year}
                </p>
                <h2 className='mt-2 text-3xl font-black'>{a.title}</h2>
                <p className='text-foreground/75 mt-3 leading-relaxed'>{a.text}</p>
              </div>
            </article>
          )
        })}
      </div>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>More recognition</h2>
      <ul className='text-foreground/80 mt-5 list-disc space-y-2 pl-5 leading-relaxed'>
        {moreAwards.map(a => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>Questions</h2>
      <div className='mt-6 space-y-3'>
        {qs.map(f => (
          <details key={f.q} className='bg-card rounded-xl border p-4'>
            <summary className='cursor-pointer font-semibold'>{f.q}</summary>
            <p className='text-foreground/75 mt-3 leading-relaxed'>{f.a}</p>
          </details>
        ))}
      </div>

      <p className='mt-12 text-sm font-semibold'>
        <Link href='/' className='underline underline-offset-4'>← Back to Saksham Barnela</Link> ·{' '}
        <Link href='/sports' className='underline underline-offset-4'>Sports record →</Link> ·{' '}
        <Link href='/taprizz' className='underline underline-offset-4'>Taprizz →</Link>
      </p>
    </PageShell>
  )
}
