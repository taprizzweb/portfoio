import Link from 'next/link'
import { profile } from '@/lib/profile'

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className='font-sans'>
      <header className='border-b'>
        <nav aria-label='Primary' className='mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8'>
          <Link href='/' className='font-black tracking-wide'>
            {profile.name.toUpperCase()}
          </Link>
          <div className='text-foreground/80 flex gap-5 text-sm font-medium'>
            <Link href='/#facts'>Quick facts</Link>
            <Link href='/awards'>Awards</Link>
            <Link href='/sports'>Sports</Link>
            <Link href='/taprizz'>Taprizz</Link>
          </div>
        </nav>
      </header>
      <main className='mx-auto max-w-5xl px-5 py-14 sm:px-8'>{children}</main>
      <footer className='text-foreground/60 border-t px-5 py-8 text-center text-sm'>
        © 2026 {profile.name} · {profile.city}, {profile.region}, India ·{' '}
        <Link href='/' className='underline underline-offset-4'>
          Home
        </Link>{' '}
        ·{' '}
        <a href={profile.instagram.url} target='_blank' rel='me noopener noreferrer' className='underline underline-offset-4'>Instagram {profile.instagram.handle}</a>
      </footer>
    </div>
  )
}
