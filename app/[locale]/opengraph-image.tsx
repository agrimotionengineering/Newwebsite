import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Project Wheat and Rice - Fighting Global Hunger';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            textAlign: 'center',
            padding: '80px',
          }}
        >
          <div
            style={{
              fontSize: 120,
              fontWeight: 'bold',
              marginBottom: 20,
            }}
          >
            Project
          </div>
          <div
            style={{
              fontSize: 80,
              fontWeight: 'bold',
              marginBottom: 40,
            }}
          >
            Wheat and Rice
          </div>
          <div
            style={{
              fontSize: 40,
              opacity: 0.9,
            }}
          >
            Fighting Hunger, Nourishing Hope
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
