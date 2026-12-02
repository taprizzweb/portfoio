import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { PageShell } from '@/components/page-shell'
import { crumbs, graph, medalsNode, personNode } from '@/lib/jsonld'
import { SITE_URL, gallery, medals, profile } from '@/lib/profile'

const title = 'Saksham Barnela Sports: Taekwondo & Muay Thai medals (National, State, Zonal, District)'
const description =
  'Every medal of Saksham Barnela from Jaipur: Gold at Taekwondo Nationals, Bronze at the 7th Official Muay Thai Senior Nationals, Silver at CBSE West Zone and the Indian Taekwondo junior state tournament, plus District gold medals.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/sports' },
  openGraph: { type: 'article', url: '/sports', title, description }
}

const badge: Record<string, string> = {
  Gold: 'bg-yellow-400/20 text-yellow-300',
  Silver: 'bg-slate-300/20 text-slate-200',
  Bronze: 'bg-orange-500/20 text-orange-300'
}

export default function Sports() {
  const nationals = medals.filter(m => m.level === 'National' && badge[m.result])
  const photos = gallery.find(g => g.id === 'sports')?.photos ?? []

  return (
    <PageShell>
      <JsonLd data={graph(personNode, crumbs([['Home', '/'], ['Sports', '/sports']]), medalsNode, { '@type': 'WebPage', url: `${SITE_URL}/sports`, name: title, about: { '@id': `${SITE_URL}/#person` } })} />
      <p className='text-foreground/60 text-sm font-semibold tracking-[0.14em] uppercase'>Sports record</p>
      <h1 className='mt-2 text-4xl font-black tracking-tight sm:text-6xl'>Saksham Barnela: Taekwondo & Muay Thai</h1>
      <p className='text-foreground/80 mt-5 max-w-3xl text-lg leading-relaxed'>
        {profile.name} from {profile.city} is a national-level athlete in two sports. He won{' '}
        <strong>Gold at the Taekwondo Nationals</strong> and <strong>Bronze at the 7th Official Muay Thai Senior Nationals</strong> in
        2025-26, and has medals at state, zonal (CBSE West Zone) and district level. He is the Sports Captain of MPS International.
      </p>

      <ul className='mt-8 grid gap-3 sm:grid-cols-2'>
        {nationals.map(m => (
          <li key={m.event} className='bg-card rounded-2xl border p-5'>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge[m.result]}`}>{m.result}</span>
            <p className='mt-3 text-xl font-black'>{m.event}</p>
            <p className='text-foreground/60 text-sm'>
              {m.sport} · {m.level} level · {m.year}
            </p>
          </li>
        ))}
      </ul>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>All results</h2>
      <div className='mt-6 overflow-x-auto rounded-2xl border'>
        <table className='w-full min-w-[640px] text-left text-sm'>
          <caption className='sr-only'>Saksham Barnela medals and results by year, event, level and result</caption>
          <thead className='bg-card text-foreground/60 text-xs tracking-wide uppercase'>
            <tr>
              <th scope='col' className='px-4 py-3'>Year</th>
              <th scope='col' className='px-4 py-3'>Event</th>
              <th scope='col' className='px-4 py-3'>Sport</th>
              <th scope='col' className='px-4 py-3'>Level</th>
              <th scope='col' className='px-4 py-3'>Result</th>
            </tr>
          </thead>
          <tbody className='divide-y'>
            {medals.map(m => (
              <tr key={m.year + m.event}>
                <td className='px-4 py-3 whitespace-nowrap'>{m.year}</td>
                <td className='px-4 py-3'>{m.event}</td>
                <td className='px-4 py-3'>{m.sport}</td>
                <td className='px-4 py-3'>{m.level}</td>
                <td className='px-4 py-3 font-semibold'>{m.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='text-foreground/60 mt-3 text-sm'>Also: 1–2 medals in open tournaments, and a school sports record that starts in Class 2.</p>

      <h2 className='mt-16 text-3xl font-black tracking-tight'>Photos</h2>
      <div className='mt-6 columns-2 gap-3 sm:columns-3 [&>*]:mb-3'>
        {photos.map(ph => (
          <Image key={ph.src} src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes='(min-width: 640px) 33vw, 50vw' loading='lazy' className='w-full break-inside-avoid rounded-xl border' />
        ))}
      </div>

      <p className='mt-12 text-sm font-semibold'>
        <Link href='/' className='underline underline-offset-4'>← Back to Saksham Barnela</Link> ·{' '}
        <Link href='/taprizz' className='underline underline-offset-4'>About Taprizz →</Link>
      </p>
    </PageShell>
  )
}
