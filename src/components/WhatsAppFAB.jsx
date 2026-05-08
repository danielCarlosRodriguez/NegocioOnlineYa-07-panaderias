export default function WhatsAppFAB({ whatsapp }) {
  const n = whatsapp?.replace(/\D/g, '') || ''
  const href = n ? `https://wa.me/${n}` : 'https://wa.me/'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110"
      style={{ bottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93a7.898 7.898 0 0 0-2.327-5.607z" />
      </svg>
    </a>
  )
}
