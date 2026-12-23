// Authentic colored brand logo SVGs (inline, zero external CDN dependencies)
const sz = { width: 42, height: 42, viewBox: '0 0 48 48', 'aria-hidden': true }

export function BrandLogo({ name }) {
  switch (name) {
    case 'Python':
      return (
        <svg {...sz}>
          <path
            fill="#3776AB"
            d="M23.8 5c-4.9 0-9.1 1.6-9.1 6.3v4.4h9.4v1.6H10.6C7 17.3 4 20.4 4 25.1c0 4.6 2.5 7.6 6.2 7.6h3.8v-4.7c0-3.9 3.2-7.1 7.3-7.1h8.8c3.1 0 5.5-2.5 5.5-5.6V10.7C35.6 6.7 31.3 5 23.8 5Zm-4.9 4.1a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Z"
          />
          <path
            fill="#FFD43B"
            d="M34.3 17.3v4.5c0 4.1-3.4 7.3-7.4 7.3h-8.7c-3 0-5.5 2.5-5.5 5.5v4.7c0 3.8 3.6 5.7 9.1 5.7 5.1 0 9.1-1.7 9.1-6.2v-4.5h-9.4v-1.6h13.6c3.7 0 6.9-3.1 6.9-7.8 0-4.7-2.6-7.6-6.2-7.6h-1.5Zm-5.1 22.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Z"
          />
        </svg>
      )

    case 'C':
      return (
        <svg {...sz}>
          <path
            fill="#A8B9CC"
            d="M24 5a19 19 0 1 0 16.4 28.6l-7.2-4.2A10.7 10.7 0 1 1 33.1 18.6l7.3-4.2A19 19 0 0 0 24 5Z"
          />
        </svg>
      )

    case 'JavaScript':
      return (
        <svg {...sz}>
          <rect x="6" y="6" width="36" height="36" rx="4" fill="#F7DF1E" />
          <text
            x="27"
            y="36"
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="19"
            fill="#111827"
          >
            JS
          </text>
        </svg>
      )

    case 'React':
      return (
        <svg {...sz} fill="none">
          <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61DAFB" strokeWidth="2.2" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            stroke="#61DAFB"
            strokeWidth="2.2"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            stroke="#61DAFB"
            strokeWidth="2.2"
            transform="rotate(120 24 24)"
          />
        </svg>
      )

    case 'Next.js':
      return (
        <svg {...sz}>
          <circle cx="24" cy="24" r="18" fill="#0f172a" stroke="#f8fafc" strokeWidth="2" />
          <path d="M17.5 31.5V16.5l14.5 18" stroke="#f8fafc" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30.5 16.5v10" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg {...sz}>
          <path
            fill="#38BDF8"
            d="M24 12c-5.3 0-8.6 2.6-10 7.9 2-2.6 4.3-3.6 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.6-2.6 10-7.9-2 2.6-4.3 3.6-7 3-1.5-.4-2.6-1.5-3.8-2.7C31.2 14.3 28.9 12 24 12ZM14 24c-5.3 0-8.6 2.6-10 7.9 2-2.6 4.3-3.6 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.6-2.6 10-7.9-2 2.6-4.3 3.6-7 3-1.5-.4-2.6-1.5-3.8-2.7C21.2 26.3 18.9 24 14 24Z"
          />
        </svg>
      )

    case 'CSS':
      return (
        <svg {...sz}>
          <path fill="#1572B6" d="M8 6l3 32 13 4 13-4 3-32H8Z" />
          <path fill="#33A9DC" d="M24 9v30.2l10.5-3 2.4-27.2H24Z" />
          <path
            fill="#fff"
            d="M14.2 14h19.6l-.6 6.2H14.8l-.6-6.2Zm1 9.5h17.6l-1.1 10.6-7.7 2.2-7.7-2.2-.5-5h4.3l.3 2 3.6 1 3.6-1 .4-3.7H15.6l-.4-3.9Z"
          />
        </svg>
      )

    case 'FastAPI':
      return (
        <svg {...sz}>
          <circle cx="24" cy="24" r="18" fill="#009688" />
          <path fill="#fff" d="M26 11L15 26h7.5l-1.5 11 12-15.5h-7.5L26 11Z" />
        </svg>
      )

    case 'Spring Boot':
      return (
        <svg {...sz}>
          <path
            fill="#6DB33F"
            d="M39.5 11.2c-1.8 4.2-6 5.9-10.3 6.2-6.2.4-12.1 2-15.8 7.5-2.6 3.8-3.4 8.7-1.6 13.1 4.2-5 10.1-7.4 16.4-9.2-5.1 2.7-10.3 5.8-13.8 10.5 3.6 1.7 7.8 2.4 11.9 1.6 9.8-1.9 15.8-10.6 15.8-20.5 0-3.2-.9-6.4-2.6-9.2Z"
          />
          <circle cx="33.5" cy="30.5" r="2.2" fill="#0f172a" />
        </svg>
      )

    case 'PostgreSQL (Neon)':
      return (
        <svg {...sz}>
          <path
            fill="#336791"
            d="M24 6C14 6 8 11.5 8 19.5c0 5.5 2.5 9.8 6.5 12v8.2c0 1.4 1.6 2.1 2.6 1.2l4.4-4c.8.1 1.7.1 2.5.1 10 0 16-5.5 16-17.5S34 6 24 6Z"
          />
          <ellipse cx="18.5" cy="19" rx="2.6" ry="3.2" fill="#fff" />
          <ellipse cx="29.5" cy="19" rx="2.6" ry="3.2" fill="#fff" />
          <circle cx="19" cy="19.5" r="1.3" fill="#0f172a" />
          <circle cx="29" cy="19.5" r="1.3" fill="#0f172a" />
          <path d="M24 23v8" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )

    case 'REST APIs':
      return (
        <svg {...sz} fill="none">
          <circle cx="24" cy="24" r="17" stroke="#38BDF8" strokeWidth="2.5" />
          <ellipse cx="24" cy="24" rx="8" ry="17" stroke="#38BDF8" strokeWidth="2" />
          <line x1="7" y1="24" x2="41" y2="24" stroke="#38BDF8" strokeWidth="2" />
          <line x1="10" y1="15.5" x2="38" y2="15.5" stroke="#7dd3fc" strokeWidth="1.6" />
          <line x1="10" y1="32.5" x2="38" y2="32.5" stroke="#7dd3fc" strokeWidth="1.6" />
        </svg>
      )

    case 'Git':
      return (
        <svg {...sz}>
          <rect
            x="24"
            y="4"
            width="28"
            height="28"
            rx="4"
            transform="rotate(45 24 4)"
            fill="#F05032"
          />
          <path
            d="M21 15l9 9M24 18v13"
            stroke="#fff"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="24" cy="18" r="2.8" fill="#fff" />
          <circle cx="24" cy="31" r="2.8" fill="#fff" />
          <circle cx="30" cy="24" r="2.8" fill="#fff" />
        </svg>
      )

    case 'GitHub':
      return (
        <svg {...sz}>
          <circle cx="24" cy="24" r="18" fill="#f8fafc" />
          <path
            fill="#0b0e1c"
            d="M24 10a14 14 0 0 0-4.4 27.3c.7.1 1-.3 1-.7v-2.4c-3.9.9-4.7-1.9-4.7-1.9-.6-1.6-1.6-2-1.6-2-1.3-.9.1-.9.1-.9 1.4.1 2.2 1.5 2.2 1.5 1.3 2.2 3.3 1.5 4.1 1.2.1-.9.5-1.5.9-1.9-3.1-.4-6.4-1.6-6.4-6.9 0-1.5.5-2.8 1.5-3.8-.2-.4-.6-1.8.1-3.7 0 0 1.2-.4 3.9 1.4 1.1-.3 2.3-.5 3.5-.5s2.4.2 3.5.5c2.7-1.8 3.9-1.4 3.9-1.4.7 1.9.3 3.3.1 3.7 1 1 1.5 2.3 1.5 3.8 0 5.4-3.3 6.5-6.4 6.9.5.4 1 1.3 1 2.6v3.8c0 .4.2.8 1 .7A14 14 0 0 0 24 10Z"
          />
        </svg>
      )

    case 'Vercel':
      return (
        <svg {...sz}>
          <polygon points="24,8 42,38 6,38" fill="#f8fafc" />
        </svg>
      )

    case 'Docker':
      return (
        <svg {...sz}>
          <path
            fill="#2496ED"
            d="M12 24h5v5h-5zm6 0h5v5h-5zm6 0h5v5h-5zm-6-6h5v5h-5zm6 0h5v5h-5zm6 6h5v5h-5zm6.5 1.2c-1.3-.9-3.4-1-4.8-.6-.4-1.6-1.5-3-2.9-3.9l-.8-.5-.5.8c-.9 1.5-1.1 3.9-.3 5.5-.7.4-1.9.7-3.4.7H5.5l-.1.9c-.4 3.8.5 7.7 2.8 10.6 2.5 3.1 6.3 4.6 11.1 4.6 8.8 0 15.6-3.9 19.1-11 1.4 0 4.3 0 5.8-2.9l.3-.6-.6-.4Z"
          />
        </svg>
      )

    case 'Cloudinary':
      return (
        <svg {...sz}>
          <path
            fill="#3448C5"
            d="M36 22a9 9 0 0 0-17.2-2.7A7 7 0 1 0 14 32h22a6 6 0 0 0 0-10Z"
          />
          <path d="M24 22v10m-4-6 4-4 4 4" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )

    case 'Google Cloud':
      return (
        <svg {...sz}>
          <path fill="#EA4335" d="M24 10c-4.7 0-8.8 2.8-10.6 7l5.8 3.2A6.3 6.3 0 0 1 24 16.3V10Z" />
          <path fill="#4285F4" d="M34.6 17A11.5 11.5 0 0 0 24 10v6.3c3 0 5.6 1.8 6.8 4.4L34.6 17Z" />
          <path fill="#34A853" d="M13.4 17A9.5 9.5 0 0 0 15 35h10v-6.2H15a3.3 3.3 0 0 1-.8-6.5l5-2.1L13.4 17Z" />
          <path fill="#FBBC05" d="M34.6 17l-3.8 3.7a6 6 0 0 1-5.8 8.1V35h9.5a8.5 8.5 0 0 0 .1-18Z" />
        </svg>
      )

    case 'AWS':
      return (
        <svg {...sz}>
          <text
            x="24"
            y="24"
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="15"
            fill="#f8fafc"
          >
            aws
          </text>
          <path
            d="M10 30c8 5.5 20 5.5 28 0"
            stroke="#FF9900"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M34 28.2l5 1.5-2.2 4.5"
            stroke="#FF9900"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )

    default:
      return (
        <svg {...sz} fill="none">
          <circle cx="24" cy="24" r="16" stroke="#38BDF8" strokeWidth="2.5" />
        </svg>
      )
  }
}
