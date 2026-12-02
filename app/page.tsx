import Image from 'next/image'
import Nexa from '@/components/ui/nexa-canvas-hero'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { crumbs, faqNode, graph, personNode, taprizzNode, websiteNode } from '@/lib/jsonld'
import { SITE_URL, facts, faqs, gallery, images, profile, punchLines, startup, stats, timeline, topAwards } from '@/lib/profile'

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Awards', href: '#awards' },
  { label: 'Startup', href: '#startup' },
  { label: 'Quick facts', href: '#facts' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' }
]

export default function Home() {
  return (
    <main id='top' className='font-sans'>
      <JsonLd
        data={graph(
          personNode,
          taprizzNode,
          websiteNode,
          { '@type': 'ProfilePage', '@id': `${SITE_URL}/#profile`, url: SITE_URL, name: profile.name, mainEntity: { '@id': `${SITE_URL}/#person` }, isPartOf: { '@id': `${SITE_URL}/#website` } },
          crumbs([['Home', '/']]),
          faqNode
        )}
      />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel='preconnect' href='https://fonts.googleapis.com' />
      <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel='stylesheet'
        href='https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,900&family=Figtree:wght@400..700&display=swap'
      />

      <Nexa
        tools={false}
        brand={{ mark: 'SB', name: 'SAKSHAM', href: '#top' }}
        navLinks={nav}
        status={{ label: 'Founder of Taprizz, Jaipur', href: '#startup' }}
        title={'SAKSHAM\nBARNELA'}
        description={profile.tagline}
        disciplines={profile.roles}
        craftLabel='I am'
        primaryAction={{ label: 'See Achievements', href: '#achievements' }}
        secondaryAction={{ label: 'About Me', href: '#about' }}
        stats={stats}
        canvasLabel='Jaipur, Rajasthan'
      />

      <div className='mx-auto max-w-5xl space-y-24 px-5 py-20 sm:px-8'>
        <section id='in-short' aria-labelledby='short-h'>
          <h2 id='short-h' className='text-foreground/60 text-sm font-semibold tracking-[0.14em] uppercase'>
            Saksham Barnela, in short
          </h2>
          <ul className='mt-6 space-y-3'>
            {punchLines.map(l => (
              <li key={l} className='text-2xl leading-tight font-black tracking-tight sm:text-4xl'>
                {l}
              </li>
            ))}
          </ul>
        </section>

        <section id='facts' aria-labelledby='facts-h'>
          <h2 id='facts-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            Quick facts
          </h2>
          <dl className='mt-8 grid gap-px overflow-hidden rounded-2xl border bg-[var(--border)] sm:grid-cols-[220px_1fr]'>
            {facts.map(([k, v]) => (
              <div key={k} className='bg-card contents'>
                <dt className='bg-card text-foreground/60 px-5 pt-4 text-sm font-semibold tracking-wide uppercase sm:py-4'>{k}</dt>
                <dd className='bg-card text-foreground/90 px-5 pb-4 leading-relaxed sm:py-4'>{v}</dd>
              </div>
            ))}
          </dl>
          <p className='mt-6 flex flex-wrap gap-3 text-sm font-semibold'>
            <Link href='/awards' className='bg-foreground text-background rounded-lg px-4 py-2'>
              Awards →
            </Link>
            <Link href='/sports' className='rounded-lg border px-4 py-2'>
              All medals and results →
            </Link>
            <Link href='/taprizz' className='rounded-lg border px-4 py-2'>
              About Taprizz →
            </Link>
          </p>
        </section>

        <section id='about' aria-labelledby='about-h' className='grid items-center gap-10 md:grid-cols-2'>
          <div className='space-y-5'>
            <h2 id='about-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
              About Saksham Barnela
            </h2>
            <p className='text-foreground/80 leading-relaxed'>
              I am <strong>Saksham Barnela</strong>, son of <strong>{profile.fatherName}</strong>, from {profile.city}. I have studied at{' '}
              {profile.school} from class 1 and have experienced almost everything a student can think of. I am an entrepreneur, a
              national athlete in two sports, a singer, an artist, a class 10th merit holder (94%), an NCC best cadet and an RSS volunteer.
            </p>
            <p className='text-foreground/80 leading-relaxed'>
              I began my school journey in 2015 and have won in all three fields: academics, cultural activities and sports. Today I am
              completing class 12 while building a startup that helps hotels and cafes give their guests a better experience.
            </p>
          </div>
          <Image
            src={images.trophy.src}
            alt={images.trophy.alt}
            width={images.trophy.w}
            height={images.trophy.h}
            sizes='(min-width: 768px) 440px, 100vw'
            className='mx-auto max-h-[560px] w-auto rounded-2xl border object-cover'
          />
        </section>

        <section id='awards' aria-labelledby='awards-h'>
          <h2 id='awards-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            Awards, MPS International 2026-27
          </h2>
          <div className='mt-8 grid gap-6 md:grid-cols-2'>
            {topAwards.map(a => {
              const img = a.id === 'principals-trophy' ? images.trophy : images.ncc
              return (
                <article key={a.id} className='bg-card overflow-hidden rounded-2xl border'>
                  <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes='(min-width: 768px) 50vw, 100vw' loading='lazy' className={`h-72 w-full object-cover ${a.id === 'principals-trophy' ? 'object-[50%_68%]' : 'object-top'}`} />
                  <div className='p-6'>
                    <p className='text-foreground/60 text-xs font-semibold tracking-[0.12em] uppercase'>{a.by} · {a.year}</p>
                    <h3 className='mt-2 text-3xl font-black'>{a.title}</h3>
                    <p className='text-foreground/75 mt-3 leading-relaxed'>{a.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
          <Link href='/awards' className='mt-5 inline-block text-sm font-semibold underline underline-offset-4'>
            All awards and recognition →
          </Link>
        </section>

        <section id='startup' aria-labelledby='startup-h'>
          <h2 id='startup-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            A startup built alongside Class 12
          </h2>
          <p className='text-foreground/80 mt-4 max-w-3xl leading-relaxed'>{startup.intro}</p>
          <Link href='/taprizz' className='mt-4 inline-block text-sm font-semibold underline underline-offset-4'>
            Read more about Taprizz →
          </Link>
          <div className='mt-8 grid gap-4 md:grid-cols-2'>
            {startup.products.map(p => (
              <article key={p.name} className='bg-card rounded-2xl border p-6'>
                <p className='text-foreground/60 text-xs font-semibold tracking-[0.12em] uppercase'>{p.forWho}</p>
                <h3 className='mt-2 text-2xl font-black'>{p.name}</h3>
                <p className='text-foreground/75 mt-3 leading-relaxed'>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id='achievements' aria-labelledby='ach-h'>
          <h2 id='ach-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            Achievements, class by class
          </h2>
          <ol className='mt-10 space-y-10 border-l pl-6 sm:pl-8'>
            {timeline.map(y => (
              <li key={y.cls} className='relative'>
                <span aria-hidden className='bg-foreground absolute top-2 -left-[31px] size-2.5 rounded-full sm:-left-[39px]' />
                <h3 className='text-xl font-bold'>
                  {y.cls} <span className='text-foreground/50 text-base font-medium'>({y.session})</span>
                </h3>
                {y.note && <p className='text-foreground/70 mt-1 text-sm'>{y.note}</p>}
                <ul className='text-foreground/80 mt-3 list-disc space-y-1.5 pl-5 text-[15px]'>
                  {y.items.map(i => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id='gallery' aria-labelledby='gal-h'>
          <h2 id='gal-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            Gallery
          </h2>
          {gallery.map(group => (
            <div key={group.id} className='mt-10'>
              <h3 className='text-foreground/70 text-lg font-semibold'>{group.title}</h3>
              <div className='mt-4 columns-2 gap-3 sm:columns-3 [&>*]:mb-3'>
                {group.photos.map(ph => (
                  <Image
                    key={ph.src}
                    src={ph.src}
                    alt={ph.alt}
                    width={ph.w}
                    height={ph.h}
                    sizes='(min-width: 640px) 33vw, 50vw'
                    loading='lazy'
                    className='w-full break-inside-avoid rounded-xl border'
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id='faq' aria-labelledby='faq-h'>
          <h2 id='faq-h' className='text-3xl font-black tracking-tight sm:text-4xl'>
            Frequently asked questions
          </h2>
          <div className='mt-8 space-y-3'>
            {faqs.map(f => (
              <details key={f.q} className='bg-card rounded-xl border p-4'>
                <summary className='cursor-pointer font-semibold'>{f.q}</summary>
                <p className='text-foreground/75 mt-3 leading-relaxed'>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <footer className='text-foreground/60 border-t px-5 py-8 text-center text-sm'>
        © 2026 {profile.name} · {profile.city}, {profile.region}, India ·{' '}
        <Link href='/awards' className='underline underline-offset-4'>Awards</Link> ·{' '}
        <Link href='/sports' className='underline underline-offset-4'>Sports</Link> ·{' '}
        <Link href='/taprizz' className='underline underline-offset-4'>Taprizz</Link> ·{' '}
        <a href={profile.instagram.url} target='_blank' rel='me noopener noreferrer' className='underline underline-offset-4'>Instagram {profile.instagram.handle}</a>
      </footer>
    </main>
  )
}
