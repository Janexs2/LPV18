"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <>
      <style>{`
        /* ═══════════════════════════════════════════════════
           HERO — Layout robusto mobile-first
           Mobile : foto em cima, texto embaixo (stack)
           Desktop: grid lado a lado, foto à direita
        ═══════════════════════════════════════════════════ */

        .h-section {
          background: #f0ebe5;
          position: relative;
          overflow: hidden;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
        }

        /* ── Textura grain sutil ── */
        .h-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
          background-size: 160px;
          pointer-events: none;
          z-index: 0;
        }

        /* ── Glows atmosféricos ── */
        .h-glow {
          position: absolute;
          top: -15%; right: -15%;
          width: 60%; height: 80%;
          background: radial-gradient(ellipse, rgba(205,181,120,0.13) 0%, transparent 68%);
          pointer-events: none;
          z-index: 0;
        }
        .h-glow2 {
          position: absolute;
          bottom: 0; left: -10%;
          width: 50%; height: 50%;
          background: radial-gradient(ellipse, rgba(205,119,120,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* ══════════════════════════════
           MOBILE  (< 1024px)
           Foto em cima, texto embaixo
        ══════════════════════════════ */
        .h-body {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          min-height: 100svh;
        }

        /* Foto: altura definida em px/vw — SEMPRE visível */
        .h-photo-wrap {
          position: relative;
          width: 100%;
          height: 60vw;
          min-height: 260px;
          max-height: 440px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .h-photo-wrap img {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          height: 115%;
          width: auto;
          max-width: none;
          display: block;
        }
        /* Fade na base para fundir com texto */
        .h-photo-fade {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 55%;
          background: linear-gradient(to bottom,
            transparent 0%,
            rgba(240,235,229,0.65) 50%,
            rgba(240,235,229,1) 100%
          );
          pointer-events: none;
        }

        /* Decorativos */
        .h-deco-ring {
          position: absolute;
          top: 8%; right: 6%;
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 1px solid rgba(148,110,61,0.2);
          animation: spinSlow 22s linear infinite;
          pointer-events: none;
        }
        .h-deco-ring::after {
          content: '';
          position: absolute;
          top: -3px; left: 50%;
          transform: translateX(-50%);
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #946e3d;
          opacity: 0.5;
        }
        .h-deco-ring2 {
          position: absolute;
          top: 5%; right: 22%;
          width: 58px; height: 58px;
          border-radius: 50%;
          border: 1px solid rgba(148,110,61,0.12);
          animation: spinSlow 16s linear infinite reverse;
          pointer-events: none;
        }
        .h-deco-blob {
          position: absolute;
          bottom: 28%; left: 6%;
          width: 32px; height: 32px;
          border-radius: 50%;
          background: rgba(237,216,120,0.5);
          filter: blur(4px);
          animation: floatUp 4.5s ease-in-out infinite;
          pointer-events: none;
        }
        .h-deco-dot {
          position: absolute;
          top: 36%; right: 18%;
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #946e3d;
          opacity: 0.3;
          pointer-events: none;
        }

        /* — Texto — */
        .h-text {
          position: relative;
          z-index: 2;
          padding: 20px 24px 48px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .h-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(148,110,61,0.1);
          border: 1px solid rgba(148,110,61,0.22);
          color: #946e3d;
          padding: 5px 14px;
          border-radius: 100px;
          width: fit-content;
          margin-bottom: 14px;
          animation: fadeUp 0.8s 0.1s both;
        }
        .h-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #946e3d;
          animation: pulseDot 2s infinite;
        }
        .h-badge-label {
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          font-family: var(--font-sans), sans-serif;
        }

        .h-eyebrow {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 12px;
          animation: fadeUp 0.8s 0.15s both;
        }
        .h-eyebrow-line { width: 22px; height: 1px; background: #946e3d; flex-shrink: 0; }
        .h-eyebrow-text {
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.3em; text-transform: uppercase;
          color: #946e3d;
          font-family: var(--font-sans), sans-serif;
        }

        .h-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(2.4rem, 10vw, 4rem);
          font-weight: 600;
          line-height: 0.88;
          text-transform: uppercase;
          color: #7a5828;
          letter-spacing: -0.02em;
          margin: 0 0 8px;
          animation: fadeUp 0.9s 0.2s both;
        }
        .h-title-rosa { color: #c96c6e; }
        .h-title-sub {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.5rem, 2vw, 0.65rem);
          font-weight: 400; letter-spacing: 0.4em;
          text-transform: uppercase; color: #5a5255;
          margin-top: 12px; opacity: 0.65;
        }

        .h-name {
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.46rem, 1.8vw, 0.6rem);
          font-weight: 300; letter-spacing: 0.4em;
          text-transform: uppercase; color: #946e3d;
          margin: 14px 0 16px;
          display: block;
          animation: fadeUp 0.9s 0.25s both;
        }

        .h-desc {
          font-family: var(--font-sans), sans-serif;
          font-size: 0.9rem; line-height: 1.75;
          color: #5a5255; opacity: 0.85;
          max-width: 380px;
          margin-bottom: 26px;
          animation: fadeUp 0.9s 0.3s both;
        }

        .h-ctas {
          display: flex; gap: 10px; flex-wrap: wrap;
          animation: fadeUp 0.9s 0.38s both;
        }
        .h-cta-main {
          display: inline-flex; align-items: center;
          background: #946e3d; color: #fff;
          padding: 13px 28px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(148,110,61,0.38);
          transition: background 0.2s, transform 0.18s, box-shadow 0.2s;
        }
        .h-cta-main:hover {
          background: #7a5828;
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(148,110,61,0.5);
        }
        .h-cta-sec {
          display: inline-flex; align-items: center;
          background: transparent; color: #946e3d;
          padding: 13px 24px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          border: 1.5px solid rgba(148,110,61,0.3);
          transition: border-color 0.2s, background 0.2s;
        }
        .h-cta-sec:hover {
          border-color: #946e3d;
          background: rgba(148,110,61,0.06);
        }

        .h-stats {
          display: flex; gap: 20px;
          margin-top: 26px;
          padding-top: 20px;
          border-top: 1px solid rgba(148,110,61,0.14);
          animation: fadeUp 0.9s 0.44s both;
        }
        .h-stat-val {
          font-family: var(--font-serif), serif;
          font-size: 1.45rem; font-weight: 600;
          color: #946e3d; line-height: 1;
        }
        .h-stat-lbl {
          font-family: var(--font-sans), sans-serif;
          font-size: 9px; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #5a5255; opacity: 0.6; margin-top: 4px;
        }

        /* ══ Keyframes ══ */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.75); }
        }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }

        /* ══════════════════════════════════════════
           DESKTOP  (>= 1024px)
           Lado a lado: texto esq | foto dir
        ══════════════════════════════════════════ */
        @media (min-width: 1024px) {

          .h-body {
            flex-direction: row;
            align-items: stretch;
            min-height: 100svh;
            max-width: 1400px;
            margin: 0 auto;
            width: 100%;
          }

          /* Texto: 48% esquerda, centralizado verticalmente */
          .h-text {
            flex: 0 0 48%;
            padding: 0 56px 80px 72px;
            margin-top: 0;
            justify-content: center;
          }

          /* Foto: 52% direita, altura completa */
          .h-photo-wrap {
            flex: 0 0 52%;
            height: 100svh;
            max-height: 100svh;
            min-height: 100svh;
            overflow: hidden;
            position: relative;
          }
          .h-photo-wrap img {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            height: 100%;
            width: auto;
            max-width: none;
            filter: drop-shadow(-20px 0 40px rgba(148,110,61,0.1));
          }
          .h-photo-fade { display: none; }

          /* Decorativos desktop */
          .h-deco-ring  { width: 150px; height: 150px; top: 12%; right: 4%; }
          .h-deco-ring2 { width: 82px;  height: 82px;  top: 8%;  right: 26%; }
          .h-deco-blob  { bottom: 32%; left: 2%; width: 40px; height: 40px; }
          .h-deco-dot   { top: 28%; right: 14%; }

          .h-title { font-size: clamp(3.2rem, 4.8vw, 5.5rem); }
        }

        /* Tablet */
        @media (min-width: 768px) and (max-width: 1023px) {
          .h-photo-wrap {
            height: 52vw;
            max-height: 500px;
          }
        }
      `}</style>

      <section id="hero" className="h-section">
        <div className="h-glow" />
        <div className="h-glow2" />

        <div className="h-body">

          {/* ══ Foto ══ */}
          <div className="h-photo-wrap">
            <div className="h-deco-ring" />
            <div className="h-deco-ring2" />
            <div className="h-deco-blob" />
            <div className="h-deco-dot" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.imgur.com/PKkhMU3.png"
              alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
            />
            <div className="h-photo-fade" />
          </div>

          {/* ══ Texto ══ */}
          <div className="h-text">
            <div className="h-badge">
              <span className="h-badge-dot" />
              <span className="h-badge-label">Vagas Abertas</span>
            </div>
            <div className="h-eyebrow">
              <span className="h-eyebrow-line" />
              <span className="h-eyebrow-text">Especialista em TEA &amp; TDAH</span>
            </div>
            <h1 className="h-title">
              Autismo<br />
              <span className="h-title-rosa">&amp; Nutrição</span>
              <span className="h-title-sub">Da Teoria à Prática</span>
            </h1>
            <span className="h-name">Joice L Mazzini · Nutricionista</span>
            <p className="h-desc">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>
            <div className="h-ctas">
              <a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="h-cta-main">
                Agendar Consulta
              </a>
              <a href="#sobre" className="h-cta-sec">Saiba mais</a>
            </div>
            <div className="h-stats">
              <div>
                <div className="h-stat-val">13+</div>
                <div className="h-stat-lbl">Anos de Exp.</div>
              </div>
              <div>
                <div className="h-stat-val">500+</div>
                <div className="h-stat-lbl">Famílias</div>
              </div>
              <div>
                <div className="h-stat-val">100%</div>
                <div className="h-stat-lbl">Online</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
