export function ServiceHeroGraphic({ slug }: { slug: string }) {
  switch (slug) {
    case "web-development":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent-data/80" />
            </div>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/50">
              app/architecture.tsx
            </span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <rect x="8" y="8" width="248" height="168" rx="14" fill="#131622" stroke="rgba(255,255,255,0.1)" />
            <rect x="24" y="26" width="120" height="14" rx="7" fill="rgba(244,245,247,0.85)" />
            <rect x="24" y="50" width="180" height="8" rx="4" fill="rgba(244,245,247,0.28)" />
            <rect x="24" y="66" width="150" height="8" rx="4" fill="rgba(244,245,247,0.2)" />
            <rect x="24" y="94" width="90" height="28" rx="14" fill="#6D5EF8" />
            <rect x="124" y="94" width="90" height="28" rx="14" stroke="rgba(255,255,255,0.2)" />
            <rect x="272" y="8" width="140" height="78" rx="14" fill="#131622" stroke="rgba(61,224,194,0.35)" />
            <text x="290" y="42" fill="#3DE0C2" fontSize="22" fontWeight="600" fontFamily="monospace">99</text>
            <text x="290" y="64" fill="rgba(244,245,247,0.55)" fontSize="10" fontFamily="sans-serif">PERFORMANCE</text>
            <rect x="272" y="98" width="140" height="78" rx="14" fill="#131622" stroke="rgba(109,94,248,0.35)" />
            <text x="290" y="132" fill="#F4F5F7" fontSize="20" fontWeight="600" fontFamily="monospace">0.8s</text>
            <text x="290" y="154" fill="rgba(244,245,247,0.55)" fontSize="10" fontFamily="sans-serif">LCP SPEED</text>
            <rect x="8" y="190" width="404" height="60" rx="14" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <path d="M28 220 H180" stroke="#6D5EF8" strokeWidth="3" strokeLinecap="round" />
            <path d="M200 220 H340" stroke="#3DE0C2" strokeWidth="3" strokeLinecap="round" />
            <circle cx="384" cy="220" r="8" fill="#3DE0C2" fillOpacity="0.25" />
            <circle cx="384" cy="220" r="3.5" fill="#3DE0C2" />
          </svg>
        </div>
      );

    case "seo-management":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent-data">
              Search Console Telemetry
            </span>
            <span className="rounded-full border border-accent-data/30 bg-accent-data/10 px-2.5 py-0.5 font-mono text-[0.62rem] text-accent-data">
              Indexed · Healthy
            </span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <defs>
              <linearGradient id="seo-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3DE0C2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3DE0C2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="404" height="172" rx="14" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <path d="M28 152 L95 130 L165 112 L235 82 L305 64 L388 32 L388 160 L28 160 Z" fill="url(#seo-area)" />
            <path d="M28 152 L95 130 L165 112 L235 82 L305 64 L388 32" stroke="#3DE0C2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="388" cy="32" r="5" fill="#3DE0C2" />
            <rect x="8" y="194" width="126" height="56" rx="12" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <text x="22" y="218" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="monospace">Top 3</text>
            <text x="22" y="236" fill="rgba(244,245,247,0.5)" fontSize="9">INTENT KEYWORDS</text>
            <rect x="147" y="194" width="126" height="56" rx="12" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <text x="161" y="218" fill="#3DE0C2" fontSize="14" fontWeight="600" fontFamily="monospace">100%</text>
            <text x="161" y="236" fill="rgba(244,245,247,0.5)" fontSize="9">SCHEMA VALID</text>
            <rect x="286" y="194" width="126" height="56" rx="12" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <text x="300" y="218" fill="#C4B8FF" fontSize="14" fontWeight="600" fontFamily="monospace">CWV</text>
            <text x="300" y="236" fill="rgba(244,245,247,0.5)" fontSize="9">ALL GREEN</text>
          </svg>
        </div>
      );

    case "content-writing":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-amber-300">
              Editorial &amp; Messaging Framework
            </span>
            <span className="font-mono text-[0.65rem] text-white/45">Voice · Clarity</span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <rect x="8" y="8" width="404" height="244" rx="16" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <rect x="30" y="30" width="96" height="22" rx="11" fill="rgba(251,191,36,0.14)" stroke="rgba(251,191,36,0.35)" />
            <text x="46" y="45" fill="#FCD34D" fontSize="10" fontFamily="monospace">HEADLINE</text>
            <rect x="30" y="68" width="310" height="16" rx="8" fill="rgba(244,245,247,0.9)" />
            <rect x="30" y="94" width="240" height="16" rx="8" fill="#6D5EF8" />
            <line x1="30" y1="132" x2="390" y2="132" stroke="rgba(255,255,255,0.08)" />
            <rect x="30" y="152" width="350" height="9" rx="4.5" fill="rgba(244,245,247,0.35)" />
            <rect x="30" y="170" width="320" height="9" rx="4.5" fill="rgba(244,245,247,0.25)" />
            <rect x="30" y="188" width="280" height="9" rx="4.5" fill="rgba(244,245,247,0.2)" />
            <rect x="30" y="212" width="120" height="24" rx="12" fill="#3DE0C2" />
          </svg>
        </div>
      );

    case "ecommerce-shopify":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#95BF47]">
              Shopify Plus · Checkout Flow
            </span>
            <span className="font-mono text-[0.65rem] text-white/45">OS 2.0 Custom</span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <rect x="8" y="8" width="240" height="244" rx="16" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <rect x="24" y="24" width="208" height="132" rx="12" fill="#191D2D" stroke="rgba(149,191,71,0.3)" />
            <circle cx="128" cy="90" r="34" fill="rgba(149,191,71,0.18)" stroke="#95BF47" strokeWidth="1.5" />
            <rect x="24" y="172" width="130" height="12" rx="6" fill="rgba(244,245,247,0.85)" />
            <rect x="24" y="194" width="80" height="10" rx="5" fill="#95BF47" />
            <rect x="24" y="216" width="208" height="24" rx="12" fill="#F4F5F7" />
            <rect x="264" y="8" width="148" height="114" rx="16" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <text x="282" y="54" fill="#95BF47" fontSize="22" fontWeight="600" fontFamily="monospace">+34%</text>
            <text x="282" y="76" fill="rgba(244,245,247,0.55)" fontSize="10">MOBILE CONV.</text>
            <rect x="264" y="136" width="148" height="116" rx="16" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <rect x="282" y="162" width="112" height="10" rx="5" fill="rgba(244,245,247,0.4)" />
            <rect x="282" y="184" width="84" height="10" rx="5" fill="rgba(244,245,247,0.25)" />
            <rect x="282" y="212" width="112" height="22" rx="11" fill="#6D5EF8" />
          </svg>
        </div>
      );

    case "business-solutions":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-sky-300">
              Operations &amp; Cloud Topology
            </span>
            <span className="font-mono text-[0.65rem] text-white/45">Automated Sync</span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <rect x="14" y="24" width="114" height="64" rx="14" fill="#131622" stroke="rgba(109,94,248,0.45)" />
            <text x="34" y="60" fill="#F4F5F7" fontSize="12" fontWeight="600">Entity Setup</text>
            <rect x="154" y="98" width="114" height="64" rx="14" fill="#131622" stroke="rgba(61,224,194,0.45)" />
            <text x="174" y="134" fill="#3DE0C2" fontSize="12" fontWeight="600">Cloud &amp; DB</text>
            <rect x="292" y="24" width="114" height="64" rx="14" fill="#131622" stroke="rgba(255,255,255,0.18)" />
            <text x="318" y="60" fill="#F4F5F7" fontSize="12" fontWeight="600">CRM Sync</text>
            <rect x="292" y="172" width="114" height="64" rx="14" fill="#131622" stroke="rgba(255,255,255,0.18)" />
            <text x="314" y="208" fill="#F4F5F7" fontSize="12" fontWeight="600">Billing API</text>
            <path d="M128 56 H142 V130 H154" stroke="#6D5EF8" strokeWidth="2" />
            <path d="M268 130 H280 V56 H292" stroke="#3DE0C2" strokeWidth="2" />
            <path d="M268 130 H280 V204 H292" stroke="#6D5EF8" strokeWidth="2" />
          </svg>
        </div>
      );

    case "ads-management":
    default:
      return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-rose-300">
              Paid Acquisition &amp; Attribution
            </span>
            <span className="font-mono text-[0.65rem] text-accent-data">ROAS Tracked</span>
          </div>
          <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
            <rect x="8" y="8" width="404" height="244" rx="16" fill="#131622" stroke="rgba(255,255,255,0.08)" />
            <rect x="34" y="130" width="46" height="90" rx="8" fill="rgba(109,94,248,0.35)" />
            <rect x="98" y="102" width="46" height="118" rx="8" fill="rgba(109,94,248,0.55)" />
            <rect x="162" y="84" width="46" height="136" rx="8" fill="rgba(109,94,248,0.8)" />
            <rect x="226" y="62" width="46" height="158" rx="8" fill="#6D5EF8" />
            <rect x="290" y="38" width="46" height="182" rx="8" fill="#3DE0C2" />
            <rect x="354" y="28" width="36" height="192" rx="8" fill="rgba(61,224,194,0.85)" />
            <line x1="24" y1="224" x2="396" y2="224" stroke="rgba(255,255,255,0.12)" />
          </svg>
        </div>
      );
  }
}
