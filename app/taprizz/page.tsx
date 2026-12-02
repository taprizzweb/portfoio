import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { PageShell } from '@/components/page-shell'
import { crumbs, graph, personNode, taprizzNode } from '@/lib/jsonld'
import { SITE_URL, gallery, profile, startup } from '@/lib/profile'

const title = 'Taprizz: NFC & QR Google review plates for Jaipur cafes, founded by Saksham Barnela'
const description =
  'Taprizz is a Jaipur startup founded by Saksham Barnela. NFC and QR AI review plates help cafes and salons get Google reviews in seconds, and Padharoso is a QR digital concierge for hotels and homestays.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/taprizz' },
  openGraph: { type: 'article', url: '/taprizz', title, description }
}

const q = [
  ['What is Taprizz?', 'Taprizz is a Jaipur-based startup founded by Saksham Barnela. It improves the guest experience for cafes, restaurants, salons, hotels and homestays with NFC and QR products.'],
  ['How does a Taprizz review plate work?', 'A customer taps their phone on the plate (or scans the QR code), answers a few quick questions, and AI helps them post a Google review in seconds.'],
  ['Who founded Taprizz?', `${profile.name}, a Class 12 student at MPS International, Jaipur, who built it alongside his board-exam year.`],
  ['Who uses Taprizz?', 'Within the first 20 days Taprizz had 4–5 real clients, and its products are live in cafes among the top 10 in Jaipur.']
]

export default function Taprizz() {
  const founder = gallery.find(g => g.id === 'culture-startup')?.photos.find(p => p.src.includes('taprizz'))
  return (
    <PageShell>
      <JsonLd
        data={graph(
          personNode,
          taprizzNode,
          crumbs([['Home', '/'], ['Taprizz', '/taprizz']]),
          { '@type': 'FAQPage', mainEntity: q.map(([n, a]) => ({ '@type': 'Question', name: n, acceptedAnswer: { '@type': 'Answer', text: a } })) },
          { '@type': 'WebPage', url: `${SITE_URL}/taprizz`, name: title, about: { '@id': `${SITE_URL}/taprizz#organization` } }
        )}
      />
      <p className='text-foreground/60 text-sm font-semibold tracking-[0.14em] uppercase'>Startup · Jaipur</p>
      <h1 className='mt-2 text-4xl font-black tracking-tight sm:text-6xl'>Taprizz, founded by Saksham Barnela</h1>
      <p className='text-foreground/80 mt-5 max-w-3xl text-lg leading-relaxed'>{startup.intro}</p>

      <div className='mt-10 grid items-start gap-8 md:grid-cols-[1fr_320px]'>
        <div className='grid gap-4'>
          {startup.products.map(p => (
            <article key={p.name} className='bg-card rounded-2xl border p-6'>
              <p className='text-foreground/60 text-xs font-semibold tracking-[0.12em] uppercase'>{p.forWho}</p>
              <h2 className='mt-2 text-2xl font-black'>{p.name}</h2>
              <p className='text-foreground/75 mt-3 leading-relaxed'>{p.text}</p>
            </article>
          ))}
        </div>
        {founder && <Image src={founder.src} alt={founder.alt} width={founder.w} height={founder.h} className='w-full rounded-2xl border' />}
      </div>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>Taprizz in numbers</h2>
      <ul className='mt-6 grid gap-3 sm:grid-cols-3'>
        {[['4–5', 'real clients in the first 20 days'], ['Top 10', 'Jaipur cafes use the products'], ['Class 12', 'built alongside the board-exam year']].map(([a, b]) => (
          <li key={a} className='bg-card rounded-2xl border p-5'>
            <p className='text-3xl font-black'>{a}</p>
            <p className='text-foreground/70 mt-1 text-sm'>{b}</p>
          </li>
        ))}
      </ul>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>Questions about Taprizz</h2>
      <div className='mt-6 space-y-3'>
        {q.map(([n, a]) => (
          <details key={n} className='bg-card rounded-xl border p-4'>
            <summary className='cursor-pointer font-semibold'>{n}</summary>
            <p className='text-foreground/75 mt-3 leading-relaxed'>{a}</p>
          </details>
        ))}
      </div>

      <p className='mt-12 text-sm font-semibold'>
        <Link href='/' className='underline underline-offset-4'>← About the founder, Saksham Barnela</Link> ·{' '}
        <Link href='/sports' className='underline underline-offset-4'>Sports record →</Link>
      </p>
    </PageShell>
  )
}
