export const theme = {
  colors: {
    primary: {
      DEFAULT: '#1E3A5F',
      dark: '#152A45',
      light: '#2A4A73',
    },
    secondary: {
      DEFAULT: '#D4AF37',
      dark: '#B8962E',
      light: '#E5C85C',
    },
    accent: {
      DEFAULT: '#2DD4BF',
      dark: '#20B2A0',
      light: '#5DE0D0',
    },
    neutral: {
      900: '#1F2937',
      700: '#374151',
      500: '#6B7280',
      300: '#D1D5DB',
      100: '#F3F4F6',
      50: '#FAFAFA',
    },
  },
  typography: {
    fontFamily: {
      heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      body: ['Inter', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      'display-1': ['4rem', { lineHeight: '1.1', fontWeight: '700' }],
      'display-2': ['3rem', { lineHeight: '1.15', fontWeight: '700' }],
      'heading-1': ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
      'heading-2': ['1.75rem', { lineHeight: '1.25', fontWeight: '600' }],
      'heading-3': ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
      'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
      'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
      'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
    },
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
    16: '64px',
    24: '96px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    gold: '0 4px 14px rgba(212, 175, 55, 0.25)',
  },
  animation: {
    duration: {
      micro: '150ms',
      standard: '200ms',
      emphasis: '300ms',
    },
    easing: {
      default: 'ease-out',
      enter: 'ease-out',
      exit: 'ease-in',
    },
  },
} as const;

export type Theme = typeof theme;
