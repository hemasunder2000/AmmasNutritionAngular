/**** Tailwind config mirroring existing React project tokens ****/
module.exports = {
  content: [
    './src/**/*.{html,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'hsl(60, 9%, 98%)',
        foreground: 'hsl(0, 0%, 13%)',
        card: 'hsl(0, 0%, 100%)',
        'card-foreground': 'hsl(0, 0%, 13%)',
        popover: 'hsl(0, 0%, 100%)',
        'popover-foreground': 'hsl(0, 0%, 13%)',
        primary: 'hsl(26, 100%, 59%)',
        'primary-foreground': 'hsl(0, 0%, 100%)',
        secondary: 'hsl(123, 28%, 59%)',
        'secondary-foreground': 'hsl(0, 0%, 100%)',
        muted: 'hsl(60, 5%, 96%)',
        'muted-foreground': 'hsl(0, 0%, 45%)',
        accent: 'hsl(195, 100%, 21%)',
        'accent-foreground': 'hsl(0, 0%, 100%)',
        destructive: 'hsl(0, 84%, 60%)',
        'destructive-foreground': 'hsl(0, 0%, 100%)',
        border: 'hsl(0, 0%, 90%)',
        input: 'hsl(0, 0%, 100%)',
        ring: 'hsl(26, 100%, 59%)'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px'
      }
    }
  },
  plugins: [],
};
