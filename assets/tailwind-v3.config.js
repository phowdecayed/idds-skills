// IDDS config for Tailwind CSS v3. Verified with tailwindcss 3.4.19 and @idds/styles 1.6.43.
// Use one brand import; it must match setBrandTheme().
import idds from '@idds/styles/tailwind/ts/idds'
import brand from '@idds/styles/tailwind/ts/inagov'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,vue}'],
  // setThemeMode() writes data-theme on <html>.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: { ...idds, ...brand },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      // IDDS type scale (foundation/typography). Spacing needs no override.
      fontSize: {
        'display-lg': ['52px', { lineHeight: '56px', letterSpacing: '-0.02em' }],
        'display-sm': ['44px', { lineHeight: '48px', letterSpacing: '-0.02em' }],
        'h1': ['40px', { lineHeight: '48px' }],
        'h2': ['36px', { lineHeight: '44px' }],
        'h3': ['32px', { lineHeight: '40px' }],
        'h4': ['28px', { lineHeight: '36px' }],
        'h5': ['24px', { lineHeight: '32px' }],
        'body-lg': ['20px', { lineHeight: '28px' }],
        'body': ['18px', { lineHeight: '26px' }],
        'body-sm': ['16px', { lineHeight: '24px' }],
        'caption': ['14px', { lineHeight: '20px' }],
        'caption-sm': ['12px', { lineHeight: '16px' }],
        'caption-xs': ['10px', { lineHeight: '12px' }],
      },
    },
  },
  plugins: [],
}
