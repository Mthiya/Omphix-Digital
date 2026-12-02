const WHATSAPP_URL =
  "https://wa.me/27692186736?text=Hi%2C%20I%20need%20support%20with%20Omphix%20Digital.";

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-none stroke-current">
      <path
        d="M16 3.75a12.1 12.1 0 0 0-10.4 18.3L4 28l6.16-1.58A12.1 12.1 0 1 0 16 3.75Z"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.3 10.75c.3-.35.62-.38.98-.2l1.6.8c.3.16.44.43.3.76l-.57 1.36c-.1.24-.08.43.07.62.73.95 1.6 1.7 2.64 2.24.2.1.38.1.55-.06l1.1-1.02c.23-.2.5-.23.76-.07l1.52.9c.29.18.38.45.27.77-.18.54-.53 1.03-1.06 1.29-.62.3-1.43.22-2.1-.01a10.56 10.56 0 0 1-5.64-4.36c-.36-.56-.74-1.2-.78-1.87-.04-.48.08-.91.36-1.15Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function WhatsAppSupport() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Omphix Digital support on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-12px_rgba(37,211,102,0.95)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-[0_18px_38px_-12px_rgba(37,211,102,1)] focus-visible:outline-white sm:bottom-7 sm:right-7 sm:px-5 sm:py-3.5"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-[-8deg]">
        <WhatsAppGlyph />
      </span>
      <span className="hidden sm:block">Chat on WhatsApp</span>
    </a>
  );
}
