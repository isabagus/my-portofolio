import { ImageResponse } from 'next/og';
import { portfolioContent } from '@/data/content';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#E6E9EC',
        color: '#12161C',
        display: 'flex',
        padding: '64px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          width: '8px',
          height: '100%',
          backgroundColor: '#E8590C',
          marginRight: '40px',
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
        }}
      >
        <div style={{ fontSize: '26px', color: '#5B6672', fontWeight: 600 }}>
          {portfolioContent.profile.studentStatus.id}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '72px', fontWeight: 700, lineHeight: 1.05 }}>
            {portfolioContent.profile.name}
          </div>
          <div style={{ fontSize: '30px', lineHeight: 1.4, maxWidth: '920px' }}>
            {portfolioContent.profile.specificSentence.id}
          </div>
        </div>
        <div style={{ fontSize: '24px', fontWeight: 600, color: '#E8590C' }}>
          Laravel · Next.js · MikroTik · Proxmox · Docker · Nginx
        </div>
      </div>
    </div>,
    { ...size }
  );
}
