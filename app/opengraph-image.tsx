import { ImageResponse } from 'next/og'

export const alt = 'Saksham Barnela: Principal’s Trophy Winner, Best NCC Cadet & Founder of Taprizz'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0a0a0a', color: '#fff' }}>
        <div style={{ fontSize: 28, letterSpacing: 6, color: '#c6f432', display: 'flex' }}>JAIPUR · RAJASTHAN</div>
        <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1, marginTop: 24, display: 'flex' }}>SAKSHAM BARNELA</div>
        <div style={{ fontSize: 40, marginTop: 32, color: '#d4d4d4', lineHeight: 1.3, display: 'flex' }}>
          Principal’s Trophy Winner · Best NCC Cadet · Founder of Taprizz · National Muay Thai medallist
        </div>
      </div>
    ),
    size
  )
}
