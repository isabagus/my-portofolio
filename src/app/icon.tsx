import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#12161C',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingLeft: '6px',
      }}
    >
      <div
        style={{
          width: '6px',
          height: '22px',
          backgroundColor: '#E8590C',
        }}
      />
    </div>,
    { ...size }
  );
}
