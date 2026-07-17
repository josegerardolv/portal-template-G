/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores primarios generalizados (Azul Tecnológico)
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1', // Color primario núcleo
          800: '#075985',
          900: '#0c4a6e',
        },
        // Colores secundarios generalizados (Esmeralda/Verde)
        secondary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d', // Color secundario núcleo
          800: '#166534',
          900: '#14532d',
        },
        // Colores terciarios generalizados (Indigo/Violeta)
        tertiary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca', // Color terciario núcleo
          800: '#3730a3',
          900: '#312e81',
        },
        // Aliases institucionales mapeados a la nueva paleta genérica para compatibilidad
        institucional: {
          guinda: '#0369a1',
          'guinda-dark': '#075985',
          'guinda-light': '#0ea5e9',
          rosa: '#15803d',
          'rosa-dark': '#166534',
          'rosa-light': '#22c55e',
          vino: '#4338ca',
          'vino-dark': '#3730a3',
          'vino-light': '#6366f1',
        },
        // Colores de estadísticas generales
        stats: {
          morado: '#9f3f8e',
          naranja: '#fe851c',
          azul: '#3b82f6',
          verde: '#10b981',
          rojo: '#ef4444',
          amarillo: '#f59e0b',
          celeste: '#06b6d4',
          'vino-gob': '#4338ca',
          turquesa: '#14b8a6',
          blanco: '#ffffff',
        },
        // Aliases del sistema anterior mapeados a colores limpios
        semovi: {
          blue: '#3b82f6',
          green: '#10b981',
          gray: '#64748b',
        }
      },
      fontFamily: {
        sans: ['Montserrat'],
        serif: ['Montserrat'],
        mono: ['Montserrat'],
      },
      boxShadow: {
        'institucional': '0 4px 6px -1px rgba(3, 105, 161, 0.1), 0 2px 4px -1px rgba(3, 105, 161, 0.06)',
        'institucional-lg': '0 10px 15px -3px rgba(3, 105, 161, 0.1), 0 4px 6px -2px rgba(3, 105, 161, 0.05)',
        'rosa': '0 4px 6px -1px rgba(21, 128, 61, 0.1), 0 2px 4px -1px rgba(21, 128, 61, 0.06)',
      },
      backgroundImage: {
        'gradient-institucional': 'linear-gradient(135deg, #0369a1 0%, #075985 100%)',
        'gradient-institucional-accent': 'linear-gradient(135deg, #15803d 0%, #166534 100%)',
        'gradient-header': 'linear-gradient(90deg, #0369a1 0%, #15803d 50%, #4338ca 100%)',
        'gradient-institucional-triple': 'linear-gradient(135deg, #0369a1 0%, #15803d 50%, #4338ca 100%)',
      }
    },
  },
  plugins: [],
}

