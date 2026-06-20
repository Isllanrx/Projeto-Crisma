import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#2E1065',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#D97706',
          fontFamily: 'Georgia, serif',
          lineHeight: 1,
          borderRadius: '4px',
        }}
      >
        †
      </div>
    ),
    { ...size }
  );
}
