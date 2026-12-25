
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Cairo', 'system-ui', '-apple-system', 'sans-serif']
          },
          colors: {
            brand: {
              DEFAULT: '#FFC300',
              dark: '#EAB308',
              light: '#FFFBEB'
            },
            ink: '#111827',
            surface: '#F8FAFC',
            ok: '#16A34A',
            err: '#DC2626'
          },
          boxShadow: {
            card: '0 6px 24px -4px rgba(17, 24, 39, 0.06), 0 2px 6px -1px rgba(17, 24, 39, 0.04)',
            float: '0 14px 30px -6px rgba(17, 24, 39, 0.16)'
          }
        }
      }
    };
  