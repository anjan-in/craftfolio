import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          color: '#ffffff',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Accent Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(147, 51, 234, 0.15)',
            border: '1px solid rgba(147, 51, 234, 0.3)',
            color: '#a855f7',
            padding: '8px 20px',
            borderRadius: '9999px',
            fontSize: '20px',
            fontWeight: 600,
            marginBottom: '32px',
          }}
        >
          Senior UI/UX Architect & Frontend Engineer
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: '64px',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
            backgroundImage: 'linear-gradient(to right, #ffffff, #a855f7)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Building Modern SaaS User Interfaces
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: '28px',
            color: '#a1a1aa',
            maxWidth: '800px',
            lineHeight: 1.4,
          }}
        >
          4+ Years Experience • React • Angular • TypeScript • System Architecture
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}