import localFont from 'next/font/local';

const display = localFont({
  src: '../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  weight: '300 700', variable: '--font-display', display: 'swap',
});

const body = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900', variable: '--font-body', display: 'swap',
});

const mono = localFont({
  src: '../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800', variable: '--font-mono', display: 'swap', preload: false,
});

export const portfolioFonts = [display.variable, body.variable, mono.variable].join(' ');
