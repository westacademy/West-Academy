import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
//  WEST ACADEMY — Version Finale
//  Stack : React · Stripe (paiements) · Vimeo (vidéos)
//  Devises : CHF + EUR
// ─────────────────────────────────────────────────────────────

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500;600;700;800&family=Barlow:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  :root{
    --ink:#0E0E0E;--ink2:#171717;--ink3:#222;--ink4:#2C2C2C;
    --stone:#3E3E3E;--ash:#6B6B6B;--concrete:#9E9E9E;
    --plaster:#C8C4BC;--chalk:#E4E1DB;--paper:#F0EDE7;
    --off:#F7F5F2;--white:#FAFAF9;
    --green:#2D6A4F;--green-light:#52B788;
  }
  html{scroll-behavior:smooth;}
  body{font-family:'Barlow',sans-serif;background:var(--white);color:var(--ink);overflow-x:hidden;}
  body::after{content:'';position:fixed;inset:0;z-index:9999;pointer-events:none;opacity:0.02;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}

  /* NAV */
  .nav{position:fixed;top:0;left:0;right:0;z-index:500;display:flex;align-items:center;justify-content:space-between;padding:0 48px;height:64px;background:rgba(250,250,249,0.93);backdrop-filter:blur(16px);border-bottom:1px solid var(--chalk);transition:background 0.3s,border-color 0.3s;}
  .nav.dark{background:rgba(14,14,14,0.95);border-bottom-color:var(--ink3);}
  .logo{display:flex;align-items:center;gap:10px;cursor:pointer;user-select:none;}
  .logo-mark{width:34px;height:34px;border:1.5px solid var(--ink);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .logo-w{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:15px;letter-spacing:4px;text-transform:uppercase;color:var(--ink);}
  .logo-acad{font-family:'Barlow Condensed',sans-serif;font-weight:300;font-size:9px;letter-spacing:5px;text-transform:uppercase;color:var(--ash);margin-top:1px;}
  .nav-links{display:flex;gap:32px;align-items:center;}
  .nav-links a{font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--ash);cursor:pointer;transition:color 0.2s;}
  .nav-links a:hover{color:var(--ink);}
  .nav.dark .nav-links a:hover{color:var(--paper);}
  .nav-right{display:flex;align-items:center;gap:16px;}
  .currency-switch{display:flex;border:1px solid var(--chalk);overflow:hidden;}
  .cur-btn{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:1px;padding:6px 10px;background:none;border:none;cursor:pointer;color:var(--ash);transition:all 0.2s;}
  .cur-btn.active{background:var(--ink);color:var(--white);}
  .nav.dark .currency-switch{border-color:var(--ink3);}
  .nav.dark .cur-btn.active{background:var(--stone);}
  .nav-login{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--ash);background:none;border:none;cursor:pointer;transition:color 0.2s;}
  .nav-login:hover{color:var(--ink);}
  .nav.dark .nav-login:hover{color:var(--paper);}
  .nav-cta{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--white);background:var(--ink);border:none;padding:10px 20px;cursor:pointer;transition:background 0.2s;}
  .nav-cta:hover{background:var(--stone);}

  /* BUTTONS */
  .btn-solid{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--white);background:var(--ink);border:none;padding:14px 32px;cursor:pointer;transition:background 0.2s;}
  .btn-solid:hover{background:var(--stone);}
  .btn-ghost{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--ash);background:none;border:1px solid var(--chalk);padding:14px 32px;cursor:pointer;transition:all 0.2s;}
  .btn-ghost:hover{border-color:var(--stone);color:var(--ink);}
  .btn-ghost.light{color:rgba(255,255,255,0.45);border-color:rgba(255,255,255,0.15);}
  .btn-ghost.light:hover{color:var(--paper);border-color:rgba(255,255,255,0.4);}
  .btn-green{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--white);background:var(--green);border:none;padding:14px 32px;cursor:pointer;transition:background 0.2s;}
  .btn-green:hover{background:var(--green-light);}

  /* TYPOGRAPHY */
  .label{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--concrete);margin-bottom:20px;display:flex;align-items:center;gap:10px;}
  .label::before{content:'';display:inline-block;width:18px;height:1px;background:var(--concrete);}
  .label.light{color:var(--ash);}
  .label.light::before{background:var(--stone);}
  .h2{font-family:'Barlow Condensed',sans-serif;font-size:clamp(40px,5vw,66px);font-weight:800;text-transform:uppercase;letter-spacing:-1px;line-height:0.9;color:var(--ink);}
  .h2.light{color:var(--paper);}
  .h2 .thin{font-weight:300;color:var(--ash);}
  .h2.light .thin{color:var(--stone);}
  .body-text{font-size:14px;font-weight:300;line-height:1.8;color:var(--stone);max-width:460px;}
  .body-text.light{color:var(--ash);}
  .section{padding:96px 48px;}
  .section.bg-off{background:var(--off);}
  .section.bg-ink{background:var(--ink);}

  /* HERO */
  .hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;padding-top:64px;background:var(--white);}
  .hero-left{display:flex;flex-direction:column;justify-content:center;padding:80px 48px;border-right:1px solid var(--chalk);}
  .hero-eyebrow{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--concrete);text-transform:uppercase;margin-bottom:32px;display:flex;align-items:center;gap:12px;}
  .hero-eyebrow::before{content:'';display:inline-block;width:24px;height:1px;background:var(--concrete);}
  .hero-h1{font-family:'Barlow Condensed',sans-serif;font-size:clamp(72px,9vw,116px);font-weight:800;line-height:0.88;text-transform:uppercase;letter-spacing:-1px;color:var(--ink);}
  .hero-h1 .thin{font-weight:300;color:var(--ash);}
  .hero-body{margin-top:36px;font-size:15px;font-weight:300;line-height:1.75;color:var(--stone);max-width:400px;}
  .hero-actions{margin-top:48px;display:flex;gap:12px;flex-wrap:wrap;}
  .hero-stats{margin-top:64px;padding-top:32px;border-top:1px solid var(--chalk);display:flex;gap:40px;flex-wrap:wrap;}
  .stat-n{font-family:'Barlow Condensed',sans-serif;font-size:38px;font-weight:700;color:var(--ink);line-height:1;letter-spacing:-1px;}
  .stat-l{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--concrete);margin-top:4px;}
  .hero-right{background:var(--ink2);display:flex;flex-direction:column;justify-content:flex-end;padding:48px;position:relative;overflow:hidden;}
  .hero-right-bg{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 60px,rgba(255,255,255,0.013) 60px,rgba(255,255,255,0.013) 61px),repeating-linear-gradient(90deg,transparent,transparent 60px,rgba(255,255,255,0.013) 60px,rgba(255,255,255,0.013) 61px);}
  .hero-pill{position:absolute;top:48px;left:48px;z-index:1;border:1px solid rgba(255,255,255,0.1);padding:8px 16px;font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.35);}

  /* MARQUEE */
  .marquee-wrap{overflow:hidden;border-top:1px solid var(--chalk);border-bottom:1px solid var(--chalk);background:var(--ink);padding:14px 0;}
  .marquee-inner{display:flex;animation:marquee 30s linear infinite;white-space:nowrap;}
  .marquee-item{font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;letter-spacing:4px;text-transform:uppercase;color:var(--ash);padding:0 28px;flex-shrink:0;}
  @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}

  /* NETFLIX */
  .netflix-section{background:var(--ink);padding:64px 0 80px;}
  .netflix-header{padding:0 48px;margin-bottom:32px;display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:20px;}
  .netflix-strip{display:flex;gap:12px;overflow-x:auto;padding:0 48px 16px;scrollbar-width:none;}
  .netflix-strip::-webkit-scrollbar{display:none;}
  .nf-card{flex-shrink:0;width:220px;cursor:pointer;transition:transform 0.25s;}
  .nf-card:hover{transform:scale(1.04);z-index:2;}
  .nf-thumb{width:220px;height:130px;background:var(--ink3);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border:1px solid var(--ink4);}
  .nf-thumb-bg{position:absolute;inset:0;background:repeating-linear-gradient(135deg,transparent,transparent 20px,rgba(255,255,255,0.008) 20px,rgba(255,255,255,0.008) 21px);}
  .nf-play-btn{width:38px;height:38px;background:rgba(255,255,255,0.9);display:flex;align-items:center;justify-content:center;font-size:13px;z-index:1;color:var(--ink);transition:transform 0.2s;}
  .nf-card:hover .nf-play-btn{transform:scale(1.1);background:var(--white);}
  .nf-badge{position:absolute;top:10px;left:10px;z-index:2;font-family:'Space Mono',monospace;font-size:7px;letter-spacing:2px;text-transform:uppercase;padding:4px 8px;}
  .nf-badge.new{background:var(--stone);color:var(--paper);}
  .nf-locked{position:absolute;inset:0;background:rgba(14,14,14,0.7);display:flex;align-items:center;justify-content:center;z-index:3;font-size:24px;}
  .nf-info{padding:12px 2px 0;}
  .nf-tag{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-bottom:5px;}
  .nf-title{font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--plaster);margin-bottom:4px;line-height:1.1;}
  .nf-meta{font-size:11px;font-weight:300;color:var(--stone);display:flex;gap:12px;}
  .nf-prog{height:2px;background:var(--ink4);margin-top:8px;}
  .nf-prog-fill{height:100%;background:var(--plaster);}
  .nf-unlock-bar{background:rgba(255,255,255,0.04);border:1px solid var(--ink3);padding:20px 48px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-top:32px;}
  .nf-unlock-text{font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--plaster);}
  .nf-unlock-sub{font-size:12px;color:var(--ash);margin-top:2px;}

  /* MODULES */
  .mod-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:48px;flex-wrap:wrap;gap:24px;}
  .mod-grid{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--chalk);border-left:1px solid var(--chalk);}
  .mod-cell{border-right:1px solid var(--chalk);border-bottom:1px solid var(--chalk);padding:32px 28px;cursor:pointer;transition:background 0.2s;position:relative;}
  .mod-cell:hover{background:var(--off);}
  .mod-num{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;color:var(--concrete);margin-bottom:20px;}
  .mod-icon{font-size:22px;margin-bottom:16px;}
  .mod-title{font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--ink);margin-bottom:10px;line-height:1.1;white-space:pre-line;}
  .mod-desc{font-size:12px;font-weight:300;line-height:1.7;color:var(--ash);}
  .mod-count{margin-top:20px;font-family:'Space Mono',monospace;font-size:9px;letter-spacing:1px;color:var(--concrete);}
  .mod-arrow{position:absolute;bottom:20px;right:20px;font-size:16px;color:var(--chalk);transition:all 0.2s;}
  .mod-cell:hover .mod-arrow{color:var(--ink);transform:translateX(2px);}

  /* INSTRUCTOR */
  .instructor-split{display:grid;grid-template-columns:1fr 1fr;min-height:560px;}
  .instr-photo{background:var(--ink3);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;min-height:460px;}
  .instr-photo-grid{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(255,255,255,0.012) 40px,rgba(255,255,255,0.012) 41px);}
  .instr-info{padding:80px 48px;border-left:1px solid var(--chalk);background:var(--white);display:flex;flex-direction:column;justify-content:center;}
  .creds{margin-top:36px;}
  .cred-row{display:flex;align-items:flex-start;gap:20px;padding:20px 0;border-bottom:1px solid var(--chalk);}
  .cred-num{font-family:'Space Mono',monospace;font-size:9px;color:var(--concrete);letter-spacing:1px;flex-shrink:0;padding-top:3px;}
  .cred-title{font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--ink);margin-bottom:3px;}
  .cred-desc{font-size:12px;font-weight:300;color:var(--ash);}

  /* PRICING */
  .pricing-wrap{max-width:980px;margin:0 auto;}
  .pricing-head{text-align:center;margin-bottom:56px;}
  .pricing-head .body-text{margin:16px auto 0;text-align:center;}
  .currency-toggle{display:inline-flex;border:1px solid var(--chalk);margin:24px auto 0;overflow:hidden;}
  .ctog-btn{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;padding:10px 20px;background:none;border:none;cursor:pointer;color:var(--ash);transition:all 0.2s;}
  .ctog-btn.active{background:var(--ink);color:var(--white);}
  .plans-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--chalk);}
  .plan-col{padding:40px 32px;border-right:1px solid var(--chalk);position:relative;transition:background 0.2s;}
  .plan-col:last-child{border-right:none;}
  .plan-col.featured{background:var(--ink);}
  .plan-badge{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:3px;text-transform:uppercase;color:var(--white);background:var(--stone);padding:5px 12px;display:inline-block;margin-bottom:20px;}
  .plan-name-t{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:500;letter-spacing:4px;text-transform:uppercase;color:var(--concrete);margin-bottom:8px;}
  .plan-col.featured .plan-name-t{color:var(--ash);}
  .plan-price-t{font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:800;letter-spacing:-2px;color:var(--ink);line-height:1;}
  .plan-col.featured .plan-price-t{color:var(--white);}
  .plan-price-t sup{font-size:20px;vertical-align:top;margin-top:14px;}
  .plan-price-t .period{font-size:13px;font-weight:300;color:var(--concrete);}
  .plan-col.featured .plan-price-t .period{color:var(--stone);}
  .plan-cur-note{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--concrete);margin-top:4px;}
  .plan-col.featured .plan-cur-note{color:var(--stone);}
  .plan-divider{height:1px;background:var(--chalk);margin:24px 0;}
  .plan-col.featured .plan-divider{background:var(--ink3);}
  .plan-feat{font-size:12px;font-weight:300;color:var(--stone);padding:9px 0;border-bottom:1px solid var(--chalk);display:flex;align-items:center;gap:10px;}
  .plan-col.featured .plan-feat{color:var(--ash);border-bottom-color:var(--ink3);}
  .plan-feat .dot{width:4px;height:4px;background:var(--concrete);flex-shrink:0;}
  .plan-col.featured .plan-feat .dot{background:var(--ash);}
  .plan-feat .off{color:var(--chalk);}
  .plan-col.featured .plan-feat .off{color:var(--stone);}
  .plan-btn-wrap{margin-top:28px;}
  .plan-btn-border{width:100%;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ink);background:none;border:1px solid var(--chalk);padding:13px;cursor:pointer;transition:all 0.2s;}
  .plan-btn-border:hover{border-color:var(--stone);}
  .plan-btn-fill{width:100%;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ink);background:var(--white);border:none;padding:13px;cursor:pointer;transition:opacity 0.2s;}
  .plan-btn-fill:hover{opacity:0.85;}
  .stripe-note{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:24px;font-family:'Space Mono',monospace;font-size:9px;letter-spacing:1px;color:var(--concrete);}

  /* TESTIMONIALS */
  .testi-grid{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(255,255,255,0.08);border-left:1px solid rgba(255,255,255,0.08);margin-top:48px;}
  .testi-cell{border-right:1px solid rgba(255,255,255,0.08);border-bottom:1px solid rgba(255,255,255,0.08);padding:36px 32px;transition:background 0.2s;}
  .testi-cell:hover{background:rgba(255,255,255,0.025);}
  .testi-stars{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:3px;color:var(--stone);margin-bottom:20px;}
  .testi-quote{font-size:13px;font-weight:300;line-height:1.8;color:var(--plaster);font-style:italic;margin-bottom:24px;}
  .testi-author{display:flex;align-items:center;gap:12px;}
  .testi-av{width:36px;height:36px;background:var(--stone);display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;color:var(--paper);}
  .testi-name{font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--plaster);}
  .testi-loc{font-size:10px;color:var(--stone);margin-top:1px;}

  /* PLAYER */
  .player-overlay{position:fixed;inset:0;z-index:800;background:#000;display:flex;flex-direction:column;}
  .player-topbar{height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 32px;border-bottom:1px solid rgba(255,255,255,0.06);flex-shrink:0;}
  .player-mod-label{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-bottom:2px;}
  .player-vid-title{font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--paper);}
  .player-close{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ash);background:none;border:1px solid rgba(255,255,255,0.12);padding:9px 20px;cursor:pointer;transition:all 0.2s;}
  .player-close:hover{color:var(--paper);border-color:rgba(255,255,255,0.3);}
  .player-main{flex:1;display:flex;overflow:hidden;}
  .player-video-wrap{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;}
  .player-screen{width:100%;max-width:900px;aspect-ratio:16/9;background:var(--ink2);position:relative;overflow:hidden;border:1px solid var(--ink3);display:flex;align-items:center;justify-content:center;}
  .player-screen-bg{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(255,255,255,0.008) 40px,rgba(255,255,255,0.008) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(255,255,255,0.008) 40px,rgba(255,255,255,0.008) 41px);}
  .player-icon{font-size:56px;z-index:1;position:relative;opacity:0.25;}
  .player-vimeo-note{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.2);z-index:2;white-space:nowrap;}
  .player-center-play{position:absolute;z-index:2;width:72px;height:72px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);display:flex;align-items:center;justify-content:center;font-size:26px;cursor:pointer;transition:all 0.2s;color:var(--plaster);}
  .player-center-play:hover{background:rgba(255,255,255,0.14);}
  .player-controls{width:100%;max-width:900px;margin-top:20px;}
  .progress-track{height:3px;background:rgba(255,255,255,0.1);cursor:pointer;margin-bottom:16px;}
  .progress-track-fill{height:100%;background:var(--plaster);pointer-events:none;transition:width 0.1s;}
  .controls-row{display:flex;align-items:center;justify-content:space-between;}
  .ctrl-left{display:flex;align-items:center;gap:16px;}
  .ctrl-btn{background:none;border:none;cursor:pointer;color:var(--ash);font-size:16px;padding:4px;transition:color 0.2s;}
  .ctrl-btn:hover{color:var(--paper);}
  .ctrl-time{font-family:'Space Mono',monospace;font-size:10px;color:var(--stone);}
  .ctrl-right{display:flex;gap:10px;}
  .ctrl-tag{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--stone);padding:6px 10px;border:1px solid var(--ink3);cursor:pointer;transition:all 0.2s;}
  .ctrl-tag:hover{border-color:var(--stone);color:var(--ash);}
  .player-sidebar{width:300px;border-left:1px solid var(--ink3);background:var(--ink2);overflow-y:auto;flex-shrink:0;}
  .player-sidebar::-webkit-scrollbar{width:3px;}
  .player-sidebar::-webkit-scrollbar-track{background:var(--ink2);}
  .player-sidebar::-webkit-scrollbar-thumb{background:var(--ink3);}
  .sidebar-title{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ash);padding:24px 20px 16px;border-bottom:1px solid var(--ink3);}
  .sidebar-item{display:flex;gap:12px;padding:14px 20px;border-bottom:1px solid var(--ink3);cursor:pointer;transition:background 0.18s;}
  .sidebar-item:hover{background:rgba(255,255,255,0.03);}
  .sidebar-item.playing{background:rgba(255,255,255,0.05);border-left:2px solid var(--plaster);}
  .sidebar-num{font-family:'Space Mono',monospace;font-size:9px;color:var(--stone);flex-shrink:0;padding-top:2px;}
  .sidebar-item-title{font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--plaster);margin-bottom:3px;}
  .sidebar-item-meta{font-size:11px;color:var(--stone);}
  .sidebar-prog{height:2px;background:var(--ink3);margin-top:8px;}
  .sidebar-prog-f{height:100%;background:rgba(200,196,188,0.4);}

  /* DASHBOARD */
  .dash-wrap{padding-top:64px;min-height:100vh;background:var(--off);}
  .dash-layout{display:grid;grid-template-columns:220px 1fr;min-height:calc(100vh - 64px);}
  .dash-side{background:var(--ink);border-right:1px solid var(--ink3);padding:32px 0;display:flex;flex-direction:column;}
  .dash-side-logo{padding:0 24px 28px;border-bottom:1px solid var(--ink3);margin-bottom:20px;}
  .side-section{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2.5px;text-transform:uppercase;color:var(--stone);padding:0 24px;margin-bottom:8px;margin-top:16px;}
  .side-item{display:flex;align-items:center;gap:12px;padding:11px 24px;cursor:pointer;transition:all 0.18s;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:var(--stone);border-left:2px solid transparent;}
  .side-item:hover{color:var(--paper);background:rgba(255,255,255,0.03);}
  .side-item.active{color:var(--white);border-left-color:var(--white);background:rgba(255,255,255,0.05);}
  .dash-main{background:var(--off);padding:40px 48px;overflow-y:auto;}
  .dash-greeting{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--concrete);margin-bottom:4px;}
  .dash-title{font-family:'Barlow Condensed',sans-serif;font-size:36px;font-weight:800;text-transform:uppercase;letter-spacing:-1px;color:var(--ink);}
  .dash-plan-badge{display:inline-flex;align-items:center;gap:8px;font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--ash);margin-top:6px;padding:6px 12px;background:var(--white);border:1px solid var(--chalk);}
  .dash-plan-dot{width:6px;height:6px;background:var(--green-light);border-radius:50%;}
  .kpi-row{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--chalk);border:1px solid var(--chalk);margin:32px 0;}
  .kpi-box{background:var(--white);padding:24px 28px;}
  .kpi-label{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--concrete);margin-bottom:10px;}
  .kpi-val{font-family:'Barlow Condensed',sans-serif;font-size:42px;font-weight:800;letter-spacing:-2px;color:var(--ink);line-height:1;}
  .kpi-sub{font-size:11px;font-weight:300;color:var(--ash);margin-top:4px;}
  .dash-row-title{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ash);margin:32px 0 16px;display:flex;align-items:center;justify-content:space-between;}
  .dash-see-all{font-family:'Space Mono',monospace;font-size:9px;color:var(--concrete);cursor:pointer;letter-spacing:1px;transition:color 0.2s;}
  .dash-see-all:hover{color:var(--ash);}
  .dvid-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--chalk);border:1px solid var(--chalk);}
  .dvid-card{background:var(--white);cursor:pointer;transition:background 0.18s;overflow:hidden;}
  .dvid-card:hover{background:var(--off);}
  .dvid-thumb{height:100px;background:var(--ink2);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
  .dvid-thumb-grid{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(255,255,255,0.012) 30px,rgba(255,255,255,0.012) 31px);}
  .dvid-play{width:32px;height:32px;background:rgba(255,255,255,0.9);display:flex;align-items:center;justify-content:center;font-size:11px;z-index:1;color:var(--ink);transition:transform 0.2s;}
  .dvid-card:hover .dvid-play{transform:scale(1.08);}
  .dvid-info{padding:14px 16px;}
  .dvid-tag{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--concrete);margin-bottom:5px;}
  .dvid-title{font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--ink);margin-bottom:5px;}
  .dvid-meta{font-size:11px;font-weight:300;color:var(--ash);display:flex;gap:12px;}
  .dvid-prog{height:2px;background:var(--chalk);margin-top:8px;}
  .dvid-prog-f{height:100%;background:var(--ink);}
  .upgrade-box{background:var(--ink);padding:28px 32px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:8px;}
  .upgrade-title{font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:var(--paper);margin-bottom:3px;}
  .upgrade-sub{font-size:12px;font-weight:300;color:var(--ash);}

  /* MODAL */
  .overlay{position:fixed;inset:0;z-index:999;background:rgba(14,14,14,0.72);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px);}
  .modal{background:var(--white);max-width:440px;width:100%;padding:48px 40px;border:1px solid var(--chalk);position:relative;}
  .modal-hl{font-family:'Barlow Condensed',sans-serif;font-size:32px;font-weight:800;text-transform:uppercase;letter-spacing:-1px;color:var(--ink);line-height:1;margin-bottom:4px;}
  .modal-sub{font-size:12px;font-weight:300;color:var(--ash);margin-bottom:28px;}
  .field{margin-bottom:12px;}
  .field label{display:block;font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;text-transform:uppercase;color:var(--concrete);margin-bottom:6px;}
  .field input,.field select{width:100%;background:var(--off);border:1px solid var(--chalk);color:var(--ink);padding:12px 14px;font-family:'Barlow',sans-serif;font-size:14px;font-weight:300;outline:none;transition:border-color 0.2s;}
  .field input:focus,.field select:focus{border-color:var(--stone);}
  .field input::placeholder{color:var(--concrete);}
  .stripe-field{background:var(--off);border:1px solid var(--chalk);padding:12px 14px;display:flex;align-items:center;gap:10px;margin-bottom:12px;}
  .stripe-field-label{font-size:13px;font-weight:300;color:var(--concrete);}
  .stripe-badge{display:flex;align-items:center;gap:6px;margin-top:16px;padding:10px 14px;background:var(--off);border:1px solid var(--chalk);}
  .stripe-badge-text{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:1.5px;text-transform:uppercase;color:var(--ash);}
  .plan-select-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px;}
  .plan-select-opt{padding:12px 8px;border:1px solid var(--chalk);cursor:pointer;text-align:center;transition:all 0.2s;}
  .plan-select-opt.selected{border-color:var(--ink);background:var(--ink);}
  .plan-select-opt-name{font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink);}
  .plan-select-opt.selected .plan-select-opt-name{color:var(--white);}
  .plan-select-opt-price{font-size:11px;color:var(--ash);margin-top:2px;}
  .plan-select-opt.selected .plan-select-opt-price{color:var(--plaster);}
  .modal-btn{width:100%;margin-top:8px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--white);background:var(--ink);border:none;padding:14px;cursor:pointer;transition:background 0.2s;}
  .modal-btn:hover{background:var(--stone);}
  .modal-toggle{font-size:11px;color:var(--ash);text-align:center;margin-top:16px;}
  .modal-toggle span{color:var(--ink);font-weight:500;cursor:pointer;border-bottom:1px solid var(--chalk);}
  .modal-close{position:absolute;top:16px;right:20px;background:none;border:none;font-size:18px;color:var(--concrete);cursor:pointer;}
  .success-icon{font-size:40px;margin-bottom:16px;}
  .success-list{margin:16px 0;display:flex;flex-direction:column;gap:10px;}
  .success-item{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--stone);}
  .success-check{color:var(--green-light);font-size:14px;}

  /* FOOTER */
  .footer{background:var(--ink);border-top:1px solid var(--ink3);}
  .footer-main{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:48px;padding:64px 48px 48px;}
  .footer-tagline{font-size:12px;font-weight:300;color:var(--stone);line-height:1.7;max-width:260px;margin-top:16px;}
  .footer-col-title{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:3px;text-transform:uppercase;color:var(--stone);margin-bottom:20px;}
  .footer-links{display:flex;flex-direction:column;gap:12px;}
  .footer-links a{font-size:12px;font-weight:300;color:var(--ash);cursor:pointer;transition:color 0.18s;}
  .footer-links a:hover{color:var(--plaster);}
  .footer-bottom{padding:20px 48px;border-top:1px solid var(--ink3);display:flex;justify-content:space-between;align-items:center;}
  .footer-copy{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:1px;color:var(--stone);}
  .footer-socials{display:flex;gap:4px;}
  .soc{width:32px;height:32px;border:1px solid var(--ink3);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:border-color 0.18s;font-size:13px;color:var(--stone);}
  .soc:hover{border-color:var(--stone);color:var(--plaster);}

  @media(max-width:960px){
    .nav{padding:0 20px;}.nav-links{display:none;}
    .hero{grid-template-columns:1fr;}.hero-left{padding:70px 20px 40px;}.hero-right{min-height:260px;padding:32px 20px;}
    .section{padding:64px 20px;}
    .netflix-header{padding:0 20px;}.netflix-strip{padding:0 20px 12px;}
    .mod-grid{grid-template-columns:repeat(2,1fr);}
    .plans-grid{grid-template-columns:1fr;}.plan-col{border-right:none;border-bottom:1px solid var(--chalk);}.plan-col.featured{border-bottom-color:var(--ink3);}
    .instructor-split{grid-template-columns:1fr;}.instr-info{padding:48px 20px;}
    .testi-grid{grid-template-columns:1fr;}
    .footer-main{grid-template-columns:1fr 1fr;padding:40px 20px;}.footer-bottom{flex-direction:column;gap:12px;padding:20px;}
    .dash-layout{grid-template-columns:1fr;}.dash-side{display:none;}.dash-main{padding:28px 16px;}
    .kpi-row{grid-template-columns:1fr 1fr;}.dvid-grid{grid-template-columns:1fr 1fr;}
    .player-sidebar{display:none;}.player-video-wrap{padding:16px;}
  }
`;

// ── DATA ──────────────────────────────────────────────────────
const PRICES = {
  CHF: { starter: "9.90", pro: "24", elite: "59", sym: "" },
  EUR: { starter: "9.90", pro: "22", elite: "54", sym: "" },
};

const MODULES = [
  {num:"01",icon:"✂",title:"Outils &\nÉquipements",desc:"Ciseaux, tondeuses, rasoirs. Choix, entretien, maîtrise de chaque instrument.",count:"12 vidéos · 3 PDF"},
  {num:"02",icon:"◈",title:"Techniques\nde Coupe",desc:"Fondu, dégradé, coupe classique. Du geste précis à ta signature artistique.",count:"24 vidéos · 8 PDF"},
  {num:"03",icon:"◻",title:"Rasage\n& Lame",desc:"Rasoir droit, hot towel, contours parfaits. La quintessence du barbershop.",count:"15 vidéos · 4 PDF"},
  {num:"04",icon:"◇",title:"Design\n& Lignes",desc:"Lignes, patterns, personnalisation. Transforme chaque coupe en œuvre singulière.",count:"18 vidéos · 5 PDF"},
  {num:"05",icon:"▣",title:"Image\n& Posture",desc:"Code vestimentaire, posture, hygiène, langage corporel. L'excellence visible.",count:"10 vidéos · 6 PDF"},
  {num:"06",icon:"□",title:"Design\ndu Salon",desc:"Aménagement, ambiance, branding, expérience client unique.",count:"8 vidéos · 7 PDF"},
  {num:"07",icon:"◉",title:"Mental\nTraining",desc:"Développement personnel, discipline, confiance. Deviens la meilleure version de toi.",count:"14 vidéos · 5 PDF"},
  {num:"08",icon:"◎",title:"Business\n& Clientèle",desc:"Fidéliser, tarifer, réseaux sociaux, développer une activité durable.",count:"16 vidéos · 9 PDF"},
];

const ALL_VIDEOS = [
  {id:1,tag:"Technique",title:"Skin Fade Masterclass",dur:"18 min",prog:34,badge:"",icon:"✂",free:true},
  {id:2,tag:"Rasage",title:"Rasoir Droit — Bases",dur:"22 min",prog:0,badge:"new",icon:"◻",free:false},
  {id:3,tag:"Design",title:"Ligne Parfaite",dur:"14 min",prog:100,badge:"",icon:"◇",free:false},
  {id:4,tag:"Image",title:"Posture en Cabine",dur:"9 min",prog:0,badge:"new",icon:"▣",free:false},
  {id:5,tag:"Business",title:"Fidéliser sa Clientèle",dur:"22 min",prog:62,badge:"",icon:"◎",free:false},
  {id:6,tag:"Outils",title:"Entretien des Ciseaux",dur:"12 min",prog:0,badge:"",icon:"◈",free:false},
  {id:7,tag:"Mental",title:"Routine du Matin",dur:"16 min",prog:0,badge:"new",icon:"◉",free:false},
  {id:8,tag:"Salon",title:"Créer son Ambiance",dur:"20 min",prog:0,badge:"",icon:"□",free:false},
];

const PLAYLIST = [
  {num:"01",title:"Introduction — Fondu",meta:"4 min",prog:100},
  {num:"02",title:"Préparation & Outils",meta:"6 min",prog:100},
  {num:"03",title:"Technique 0mm",meta:"8 min",prog:34},
  {num:"04",title:"Transition 1→3",meta:"7 min",prog:0},
  {num:"05",title:"Finitions & Contours",meta:"6 min",prog:0},
  {num:"06",title:"Résultat Final",meta:"3 min",prog:0},
];

const TESTIMONIALS = [
  {text:"Avant cette formation je galérais sur les fondus. Maintenant mes clients reviennent spécialement pour ça.",name:"Karim B.",loc:"Paris",initials:"K"},
  {text:"Pas seulement la coupe — l'image, la posture, le business. J'ai ouvert mon salon 6 mois après.",name:"Sofia M.",loc:"Montréal",initials:"S"},
  {text:"Le module mental training m'a changé. West Academy parle de coupe et de qui tu veux être.",name:"Théo R.",loc:"Lyon",initials:"T"},
];

// ── LOGO ─────────────────────────────────────────────────────
const WLogo = ({light=false}) => (
  <div className="logo">
    <div className="logo-mark" style={light?{borderColor:"rgba(255,255,255,0.2)"}:{}}>
      <svg viewBox="0 0 20 20" fill="none">
        <path d="M2 4L6.5 16L10 7L13.5 16L18 4" stroke={light?"#C8C4BC":"#0E0E0E"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <div className="logo-text">
      <div className="logo-w" style={light?{color:"var(--paper)"}:{}}>West</div>
      <div className="logo-acad">Academy</div>
    </div>
  </div>
);

// ── APP ───────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]           = useState("home");
  const [modal, setModal]         = useState(null);
  const [currency, setCurrency]   = useState("CHF");
  const [player, setPlayer]       = useState(null);
  const [playing, setPlaying]     = useState(false);
  const [progress, setProgress]   = useState(34);
  const [currentVid, setCurrentVid] = useState(2);
  const [dashTab, setDashTab]     = useState("accueil");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("starter");
  const [signupStep, setSignupStep] = useState(1); // 1=info, 2=payment, 3=success
  const [loaded, setLoaded]       = useState(false);
  const timerRef = useRef(null);

  useEffect(() => { setTimeout(()=>setLoaded(true), 80); }, []);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setProgress(p => { if(p>=100){setPlaying(false);clearInterval(timerRef.current);return 100;} return p+0.25; });
      }, 120);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [playing]);

  const openPlayer = (vid) => {
    if (!isLoggedIn && !vid.free) { setModal("signup"); return; }
    setPlayer(vid); setPlaying(false); setProgress(vid.prog||0);
  };
  const closePlayer = () => { setPlayer(null); setPlaying(false); };
  const goHome = () => setPage("home");
  const scrollTo = (id) => { setPage("home"); setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),60); };

  const P = PRICES[currency];

  const handleSignupComplete = () => {
    setSignupStep(3);
    setTimeout(() => {
      setModal(null);
      setIsLoggedIn(true);
      setPage("dashboard");
      setSignupStep(1);
    }, 2000);
  };

  const MARQUEE = ["Skin Fade","Rasoir Droit","Hot Towel","Design Salon","Mental Training","Business","Dégradé","Posture Pro","Outils","Lame Classique"];

  return (
    <>
      <style>{css}</style>
      <div style={{opacity:loaded?1:0,transition:"opacity 0.35s"}}>

        {/* ── NAV ── */}
        <nav className={`nav${(page==="dashboard"||player)?" dark":""}`}>
          <div onClick={goHome}><WLogo light={page==="dashboard"}/></div>
          <div className="nav-links">
            <a onClick={goHome}>Accueil</a>
            <a onClick={()=>scrollTo("modules")}>Formation</a>
            <a onClick={()=>scrollTo("pricing")}>Tarifs</a>
            {isLoggedIn && <a onClick={()=>setPage("dashboard")}>Mon Espace</a>}
          </div>
          <div className="nav-right">
            <div className="currency-switch">
              {["CHF","EUR"].map(c=>(
                <button key={c} className={`cur-btn${currency===c?" active":""}`} onClick={()=>setCurrency(c)}>{c}</button>
              ))}
            </div>
            {isLoggedIn ? (
              <button className="nav-cta" onClick={()=>setPage("dashboard")}>Mon Espace →</button>
            ) : (
              <>
                <button className="nav-login" onClick={()=>setModal("login")}>Connexion</button>
                <button className="nav-cta" onClick={()=>{setSignupStep(1);setModal("signup");}}>S'inscrire</button>
              </>
            )}
          </div>
        </nav>

        {/* ── MODAL ── */}
        {modal && (
          <div className="overlay" onClick={()=>{setModal(null);setSignupStep(1);}}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <button className="modal-close" onClick={()=>{setModal(null);setSignupStep(1);}}>✕</button>
              <div style={{marginBottom:28}}><WLogo/></div>

              {modal==="login" && (
                <>
                  <div className="modal-hl">Se<br/>Connecter</div>
                  <div className="modal-sub">Bienvenue de retour dans West Academy.</div>
                  <div className="field"><label>Email</label><input type="email" placeholder="jordan@example.com"/></div>
                  <div className="field"><label>Mot de passe</label><input type="password" placeholder="••••••••"/></div>
                  <button className="modal-btn" onClick={()=>{setModal(null);setIsLoggedIn(true);setPage("dashboard");}}>Se connecter</button>
                  <div className="modal-toggle">Pas encore membre ? <span onClick={()=>{setSignupStep(1);setModal("signup");}}>S'inscrire</span></div>
                </>
              )}

              {modal==="signup" && signupStep===1 && (
                <>
                  <div className="modal-hl">Rejoindre<br/>l'Académie</div>
                  <div className="modal-sub">Choisis ton plan, commence dès aujourd'hui.</div>
                  <div className="field"><label>Choisir un plan</label></div>
                  <div className="plan-select-row">
                    {[
                      {id:"starter",name:"Accès",price:`${P.starter} ${currency}`},
                      {id:"pro",name:"Pro",price:`${P.pro} ${currency}`},
                      {id:"elite",name:"Elite",price:`${P.elite} ${currency}`},
                    ].map(p=>(
                      <div key={p.id} className={`plan-select-opt${selectedPlan===p.id?" selected":""}`} onClick={()=>setSelectedPlan(p.id)}>
                        <div className="plan-select-opt-name">{p.name}</div>
                        <div className="plan-select-opt-price">{p.price}/mois</div>
                      </div>
                    ))}
                  </div>
                  <div className="field"><label>Prénom & Nom</label><input placeholder="Jordan Martin"/></div>
                  <div className="field"><label>Email</label><input type="email" placeholder="jordan@example.com"/></div>
                  <div className="field"><label>Mot de passe</label><input type="password" placeholder="••••••••"/></div>
                  <button className="modal-btn" onClick={()=>setSignupStep(2)}>Continuer vers le paiement →</button>
                  <div className="modal-toggle">Déjà membre ? <span onClick={()=>setModal("login")}>Se connecter</span></div>
                </>
              )}

              {modal==="signup" && signupStep===2 && (
                <>
                  <div className="modal-hl">Paiement<br/>Sécurisé</div>
                  <div className="modal-sub">
                    Plan {selectedPlan==="starter"?"Accès Libre":selectedPlan==="pro"?"Pro":"Elite"} — {selectedPlan==="starter"?P.starter:selectedPlan==="pro"?P.pro:P.elite} {currency}/mois · Sans engagement
                  </div>
                  <div className="field"><label>Numéro de carte</label>
                    <div className="stripe-field"><span style={{fontSize:18}}>💳</span><span className="stripe-field-label">4242 4242 4242 4242</span></div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                    <div className="field"><label>Expiration</label><input placeholder="MM / AA"/></div>
                    <div className="field"><label>CVC</label><input placeholder="123"/></div>
                  </div>
                  <div className="field">
                    <label>Devise de facturation</label>
                    <select>
                      <option value="CHF">CHF — Franc Suisse</option>
                      <option value="EUR">EUR — Euro</option>
                    </select>
                  </div>
                  <div className="stripe-badge">
                    <span style={{fontSize:16}}>🔒</span>
                    <span className="stripe-badge-text">Paiement sécurisé par Stripe — Chiffrement SSL 256-bit</span>
                  </div>
                  <button className="modal-btn btn-green" style={{background:"var(--green)",marginTop:16}} onClick={handleSignupComplete}>
                    Confirmer — {selectedPlan==="starter"?P.starter:selectedPlan==="pro"?P.pro:P.elite} {currency}/mois
                  </button>
                  <div style={{marginTop:10,textAlign:"center"}}>
                    <span style={{fontSize:11,color:"var(--concrete)",fontFamily:"Space Mono,monospace",letterSpacing:1}}>
                      ← <span style={{cursor:"pointer",borderBottom:"1px solid var(--chalk)"}} onClick={()=>setSignupStep(1)}>Modifier le plan</span>
                    </span>
                  </div>
                </>
              )}

              {modal==="signup" && signupStep===3 && (
                <div style={{textAlign:"center",padding:"16px 0"}}>
                  <div className="success-icon">✅</div>
                  <div className="modal-hl" style={{textAlign:"center"}}>Bienvenue<br/>dans l'Académie</div>
                  <div className="modal-sub" style={{textAlign:"center",marginTop:8}}>Ton abonnement est actif. Redirection en cours...</div>
                  <div className="success-list">
                    <div className="success-item"><span className="success-check">✓</span>Accès au catalogue vidéo complet</div>
                    <div className="success-item"><span className="success-check">✓</span>PDF & ressources téléchargeables</div>
                    <div className="success-item"><span className="success-check">✓</span>Email de confirmation envoyé</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── VIDEO PLAYER ── */}
        {player && (
          <div className="player-overlay">
            <div className="player-topbar">
              <div>
                <div className="player-mod-label">Module 02 — Techniques de Coupe</div>
                <div className="player-vid-title">{player.title}</div>
              </div>
              <button className="player-close" onClick={closePlayer}>✕ Fermer</button>
            </div>
            <div className="player-main">
              <div className="player-video-wrap">
                <div className="player-screen">
                  <div className="player-screen-bg"/>
                  <div className="player-icon">{player.icon}</div>
                  {/* En production : remplacer par <iframe src="https://player.vimeo.com/video/ID" /> */}
                  <div className="player-vimeo-note">Hébergé sur Vimeo Pro — Vidéo privée</div>
                  <div className="player-center-play" onClick={()=>setPlaying(p=>!p)}>
                    {playing?"⏸":"▶"}
                  </div>
                </div>
                <div className="player-controls">
                  <div className="progress-track" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();setProgress(Math.round(((e.clientX-r.left)/r.width)*100));}}>
                    <div className="progress-track-fill" style={{width:`${progress}%`}}/>
                  </div>
                  <div className="controls-row">
                    <div className="ctrl-left">
                      <button className="ctrl-btn" onClick={()=>setPlaying(p=>!p)}>{playing?"⏸":"▶"}</button>
                      <button className="ctrl-btn" onClick={()=>{setProgress(0);setPlaying(false);}}>⏮</button>
                      <span className="ctrl-time">{Math.floor(progress*0.18)}:{String(Math.floor((progress*0.18%1)*60)).padStart(2,"0")} / {player.dur}</span>
                    </div>
                    <div className="ctrl-right">
                      <div className="ctrl-tag">HD</div>
                      <div className="ctrl-tag">CC</div>
                      <div className="ctrl-tag">⛶</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="player-sidebar">
                <div className="sidebar-title">Dans ce module</div>
                {PLAYLIST.map((item,i)=>(
                  <div key={i} className={`sidebar-item${currentVid===i?" playing":""}`} onClick={()=>{setCurrentVid(i);setProgress(item.prog);setPlaying(false);}}>
                    <div className="sidebar-num">{item.num}</div>
                    <div style={{flex:1}}>
                      <div className="sidebar-item-title">{item.title}</div>
                      <div className="sidebar-item-meta">{item.meta}</div>
                      {item.prog>0&&item.prog<100&&<div className="sidebar-prog"><div className="sidebar-prog-f" style={{width:`${item.prog}%`}}/></div>}
                    </div>
                    {item.prog===100&&<div style={{fontSize:10,color:"var(--green-light)",flexShrink:0}}>✓</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════ HOME ════════════════ */}
        {page==="home" && (<>

          {/* HERO */}
          <div className="hero">
            <div className="hero-left">
              <div className="hero-eyebrow">Formation Professionnelle Barbershop</div>
              <h1 className="hero-h1"><span className="thin">L'art</span><br/>du<br/>Barber</h1>
              <p className="hero-body">La formation qui transforme les coiffeurs en artistes. Technique, image, business — tout ce qu'il faut pour exceller.</p>
              <div className="hero-actions">
                <button className="btn-solid" onClick={()=>{setSignupStep(1);setModal("signup");}}>
                  Commencer — {P.starter} {currency}/mois
                </button>
                <button className="btn-ghost" onClick={()=>scrollTo("modules")}>Voir le Programme</button>
              </div>
              <div className="hero-stats">
                <div><div className="stat-n">500+</div><div className="stat-l">Élèves formés</div></div>
                <div><div className="stat-n">8</div><div className="stat-l">Modules</div></div>
                <div><div className="stat-n">120+</div><div className="stat-l">Vidéos HD</div></div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-right-bg"/>
              <div className="hero-pill">West Academy — 2025</div>
              <div style={{position:"relative",zIndex:1}}>
                <div style={{fontFamily:"Space Mono,monospace",fontSize:9,letterSpacing:2,textTransform:"uppercase",color:"var(--ash)",marginBottom:12}}>Formation en cours</div>
                <div style={{fontFamily:"Barlow Condensed,sans-serif",fontSize:48,fontWeight:700,textTransform:"uppercase",letterSpacing:-1,color:"var(--paper)",lineHeight:1}}>Skin Fade<br/>Masterclass</div>
                <div style={{fontSize:13,color:"var(--ash)",fontWeight:300,marginTop:8,lineHeight:1.6}}>Module 02 — Techniques de coupe<br/>18 min · Niveau intermédiaire</div>
                <div style={{marginTop:24,height:2,background:"rgba(255,255,255,0.06)"}}>
                  <div style={{height:"100%",width:"34%",background:"rgba(255,255,255,0.25)"}}/>
                </div>
                <div style={{marginTop:8,display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontFamily:"Space Mono,monospace",fontSize:8,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,0.25)"}}>34% complété</span>
                  <span style={{fontFamily:"Space Mono,monospace",fontSize:8,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,0.25)"}}>11:52 restant</span>
                </div>
                <button className="btn-ghost light" style={{marginTop:24,padding:"12px 24px",fontSize:10}} onClick={()=>openPlayer(ALL_VIDEOS[0])}>
                  ▶ Voir la vidéo gratuite
                </button>
              </div>
            </div>
          </div>

          {/* MARQUEE */}
          <div className="marquee-wrap">
            <div className="marquee-inner">
              {[...MARQUEE,...MARQUEE,...MARQUEE].map((item,i)=>(
                <span key={i} className="marquee-item">{item} <span style={{color:"var(--stone)"}}>/ </span></span>
              ))}
            </div>
          </div>

          {/* NETFLIX STRIP */}
          <div className="netflix-section">
            <div className="netflix-header">
              <div>
                <div className="label light">Catalogue Vidéo</div>
                <h2 className="h2 light">Toutes les<br/><span className="thin">Formations</span></h2>
              </div>
              <button className="btn-ghost light" style={{padding:"12px 24px",fontSize:10}} onClick={()=>{setSignupStep(1);setModal("signup");}}>
                Accès illimité — {P.starter} {currency}/mois →
              </button>
            </div>
            <div className="netflix-strip">
              {ALL_VIDEOS.map((v,i)=>(
                <div key={i} className="nf-card" onClick={()=>openPlayer(v)}>
                  <div className="nf-thumb">
                    <div className="nf-thumb-bg"/>
                    {v.badge==="new"&&<div className="nf-badge new">Nouveau</div>}
                    {!isLoggedIn&&!v.free&&(
                      <div className="nf-locked">🔒</div>
                    )}
                    <div className="nf-play-btn">▶</div>
                  </div>
                  <div className="nf-info">
                    <div className="nf-tag">{v.tag}</div>
                    <div className="nf-title">{v.title}</div>
                    <div className="nf-meta">
                      <span>⏱ {v.dur}</span>
                      {v.free&&<span style={{color:"var(--green-light)",fontFamily:"Space Mono,monospace",fontSize:8,letterSpacing:1}}>GRATUIT</span>}
                    </div>
                    {v.prog>0&&<div className="nf-prog"><div className="nf-prog-fill" style={{width:`${v.prog}%`}}/></div>}
                  </div>
                </div>
              ))}
            </div>
            {!isLoggedIn&&(
              <div className="nf-unlock-bar" style={{margin:"0 48px"}}>
                <div>
                  <div className="nf-unlock-text">🔒 Déverrouille tout le catalogue</div>
                  <div className="nf-unlock-sub">120+ vidéos HD · PDF · Lives Q&A — dès {P.starter} {currency}/mois</div>
                </div>
                <button className="btn-solid" onClick={()=>{setSignupStep(1);setModal("signup");}}>S'abonner maintenant</button>
              </div>
            )}
          </div>

          {/* MODULES */}
          <section id="modules" className="section">
            <div className="mod-header">
              <div>
                <div className="label">Programme Complet</div>
                <h2 className="h2">8 Modules<br/><span className="thin">Pour Tout<br/>Maîtriser</span></h2>
              </div>
              <p className="body-text">Du geste technique au business, en passant par ton image personnelle. Une formation à 360° pour les professionnels sérieux.</p>
            </div>
            <div className="mod-grid">
              {MODULES.map((m,i)=>(
                <div key={i} className="mod-cell">
                  <div className="mod-num">{m.num}</div>
                  <div className="mod-icon">{m.icon}</div>
                  <div className="mod-title">{m.title}</div>
                  <div className="mod-desc">{m.desc}</div>
                  <div className="mod-count">{m.count}</div>
                  <div className="mod-arrow">→</div>
                </div>
              ))}
            </div>
          </section>

          {/* INSTRUCTOR */}
          <div className="instructor-split">
            <div className="instr-photo">
              <div className="instr-photo-grid"/>
              <div style={{position:"relative",zIndex:1,textAlign:"center"}}>
                <div style={{fontSize:72}}>💈</div>
                <div style={{marginTop:16,fontFamily:"Barlow Condensed,sans-serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",color:"rgba(255,255,255,0.3)"}}>Master Barber</div>
              </div>
            </div>
            <div className="instr-info">
              <div className="label">Ton Formateur</div>
              <h2 className="h2">10 ans<br/><span className="thin">d'expérience<br/>transmise</span></h2>
              <p className="body-text" style={{marginTop:20}}>Champion, formateur, entrepreneur. Plus de dix ans derrière le fauteuil et une passion pour transmettre ce qui différencie un bon barber d'un artiste reconnu.</p>
              <div className="creds">
                {[{n:"01",t:"Champion National 2019",d:"Compétition France & Europe"},{n:"02",t:"10+ Ans d'Expérience",d:"Salon haut de gamme, clientèle VIP"},{n:"03",t:"500+ Élèves Formés",d:"En présentiel & en ligne"}].map((c,i)=>(
                  <div key={i} className="cred-row">
                    <div className="cred-num">{c.n}</div>
                    <div><div className="cred-title">{c.t}</div><div className="cred-desc">{c.d}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PRICING */}
          <section id="pricing" className="section bg-off">
            <div className="pricing-wrap">
              <div className="pricing-head">
                <div className="label" style={{justifyContent:"center"}}>Abonnements</div>
                <h2 className="h2" style={{textAlign:"center"}}>Simple &<br/><span className="thin">Transparent</span></h2>
                <p className="body-text" style={{margin:"12px auto 0",textAlign:"center"}}>Annulable à tout moment. Aucun engagement.</p>
                <div className="currency-toggle">
                  {["CHF","EUR"].map(c=>(
                    <button key={c} className={`ctog-btn${currency===c?" active":""}`} onClick={()=>setCurrency(c)}>{c}</button>
                  ))}
                </div>
              </div>
              <div className="plans-grid">
                {[
                  {id:"starter",name:"Accès Libre",price:P.starter,badge:null,featured:false,
                    features:[{ok:true,t:"Catalogue vidéo complet"},{ok:true,t:"Nouveautés chaque mois"},{ok:true,t:"PDF & ressources"},{ok:false,t:"Live Q&A mensuel"},{ok:false,t:"Coaching personnalisé"}]},
                  {id:"pro",name:"Pro",price:P.pro,badge:"Le plus choisi",featured:true,
                    features:[{ok:true,t:"Tout le plan Accès Libre"},{ok:true,t:"Live Q&A mensuel"},{ok:true,t:"PDF avancés & guides"},{ok:true,t:"Groupe communauté privé"},{ok:false,t:"Coaching personnalisé"}]},
                  {id:"elite",name:"Elite",price:P.elite,badge:null,featured:false,
                    features:[{ok:true,t:"Tout le plan Pro"},{ok:true,t:"Coaching 1-on-1 mensuel"},{ok:true,t:"Retour vidéo personnalisé"},{ok:true,t:"Accès bêta nouveaux modules"},{ok:true,t:"Certification finale"}]},
                ].map((plan,i)=>(
                  <div key={i} className={`plan-col${plan.featured?" featured":""}`}>
                    {plan.badge&&<div className="plan-badge">{plan.badge}</div>}
                    <div className="plan-name-t">{plan.name}</div>
                    <div className="plan-price-t">{plan.price}<span className="period">/mois</span></div>
                    <div className="plan-cur-note">{currency} · Sans engagement</div>
                    <div className="plan-divider"/>
                    {plan.features.map((f,j)=>(
                      <div key={j} className="plan-feat">
                        <div className="dot"/>
                        {f.ok?f.t:<span className="off">{f.t}</span>}
                      </div>
                    ))}
                    <div className="plan-btn-wrap">
                      {plan.featured
                        ?<button className="plan-btn-fill" onClick={()=>{setSelectedPlan(plan.id);setSignupStep(1);setModal("signup");}}>Choisir Pro</button>
                        :<button className="plan-btn-border" onClick={()=>{setSelectedPlan(plan.id);setSignupStep(1);setModal("signup");}}>Commencer</button>
                      }
                    </div>
                  </div>
                ))}
              </div>
              <div className="stripe-note">
                <span>🔒</span> Paiements sécurisés par Stripe · SSL 256-bit · Données chiffrées
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="section bg-ink">
            <div className="label light">Témoignages</div>
            <h2 className="h2 light">Ce que disent<br/><span className="thin">nos Élèves</span></h2>
            <div className="testi-grid">
              {TESTIMONIALS.map((t,i)=>(
                <div key={i} className="testi-cell">
                  <div className="testi-stars">★ ★ ★ ★ ★</div>
                  <div className="testi-quote">{t.text}</div>
                  <div className="testi-author">
                    <div className="testi-av">{t.initials}</div>
                    <div><div className="testi-name">{t.name}</div><div className="testi-loc">{t.loc}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer">
            <div className="footer-main">
              <div>
                <WLogo light/>
                <p className="footer-tagline">La formation de référence pour les barbers qui veulent exceller. Technique, image, business.</p>
              </div>
              <div>
                <div className="footer-col-title">Formation</div>
                <div className="footer-links"><a>Tous les modules</a><a>Programme</a><a>Certification</a><a>Abonnements</a></div>
              </div>
              <div>
                <div className="footer-col-title">Ressources</div>
                <div className="footer-links"><a>PDF gratuits</a><a>Blog</a><a>FAQ</a><a>Support</a></div>
              </div>
              <div>
                <div className="footer-col-title">Légal</div>
                <div className="footer-links"><a>CGV</a><a>Confidentialité</a><a>Mentions légales</a></div>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="footer-copy">© 2025 West Academy — Tous droits réservés</div>
              <div className="footer-socials">
                <div className="soc">𝕏</div><div className="soc">in</div><div className="soc">IG</div><div className="soc">▶</div>
              </div>
            </div>
          </footer>
        </>)}

        {/* ════════════════ DASHBOARD ════════════════ */}
        {page==="dashboard" && (
          <div className="dash-wrap">
            <div className="dash-layout">
              <div className="dash-side">
                <div className="dash-side-logo"><WLogo light/></div>
                <div className="side-section">Principal</div>
                {[{id:"accueil",icon:"○",label:"Tableau de bord"},{id:"videos",icon:"▷",label:"Mes Vidéos"},{id:"modules",icon:"□",label:"Modules"},{id:"pdf",icon:"◻",label:"PDF & Ressources"},{id:"live",icon:"◉",label:"Lives Q&A"}].map(item=>(
                  <div key={item.id} className={`side-item${dashTab===item.id?" active":""}`} onClick={()=>setDashTab(item.id)}>
                    <span>{item.icon}</span>{item.label}
                  </div>
                ))}
                <div className="side-section" style={{marginTop:24}}>Compte</div>
                {[{id:"profil",icon:"◇",label:"Mon Profil"},{id:"factures",icon:"◈",label:"Factures"}].map(item=>(
                  <div key={item.id} className={`side-item${dashTab===item.id?" active":""}`} onClick={()=>setDashTab(item.id)}>
                    <span>{item.icon}</span>{item.label}
                  </div>
                ))}
                <div style={{marginTop:"auto",padding:"24px"}}>
                  <button className="btn-ghost light" style={{width:"100%",fontSize:10,padding:"10px"}} onClick={goHome}>← Retour site</button>
                </div>
              </div>

              <div className="dash-main">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:32,flexWrap:"wrap",gap:16}}>
                  <div>
                    <div className="dash-greeting">Bienvenue de retour</div>
                    <div className="dash-title">Mon Espace</div>
                    <div className="dash-plan-badge"><div className="dash-plan-dot"/>{selectedPlan==="starter"?"Accès Libre":selectedPlan==="pro"?"Pro":"Elite"} · {selectedPlan==="starter"?P.starter:selectedPlan==="pro"?P.pro:P.elite} {currency}/mois · Actif</div>
                  </div>
                  <button className="btn-ghost" style={{fontSize:10,padding:"10px 20px"}} onClick={goHome}>← Site</button>
                </div>

                {selectedPlan==="starter"&&(
                  <div className="upgrade-box">
                    <div>
                      <div className="upgrade-title">Passe au plan Pro — {P.pro} {currency}/mois</div>
                      <div className="upgrade-sub">Débloque les Lives Q&A, le groupe privé et les PDF avancés.</div>
                    </div>
                    <button className="btn-solid" onClick={()=>{setSelectedPlan("pro");setSignupStep(2);setModal("signup");}}>Upgrader →</button>
                  </div>
                )}

                <div className="kpi-row">
                  <div className="kpi-box"><div className="kpi-label">Vidéos vues</div><div className="kpi-val">14</div><div className="kpi-sub">sur 120 disponibles</div></div>
                  <div className="kpi-box"><div className="kpi-label">Progression</div><div className="kpi-val">12%</div><div className="kpi-sub">Module en cours : Skin Fade</div></div>
                  <div className="kpi-box"><div className="kpi-label">PDF téléchargés</div><div className="kpi-val">6</div><div className="kpi-sub">sur 47 disponibles</div></div>
                </div>

                <div className="dash-row-title">Continuer à regarder<span className="dash-see-all">Tout voir →</span></div>
                <div className="dvid-grid">
                  {ALL_VIDEOS.slice(0,6).map((v,i)=>(
                    <div key={i} className="dvid-card" onClick={()=>openPlayer(v)}>
                      <div className="dvid-thumb">
                        <div className="dvid-thumb-grid"/>
                        <div className="dvid-play">▶</div>
                      </div>
                      <div className="dvid-info">
                        <div className="dvid-tag">{v.tag}</div>
                        <div className="dvid-title">{v.title}</div>
                        <div className="dvid-meta"><span>⏱ {v.dur}</span>{v.prog>0&&<span>{v.prog}%</span>}</div>
                        {v.prog>0&&<div className="dvid-prog"><div className="dvid-prog-f" style={{width:`${v.prog}%`}}/></div>}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="dash-row-title" style={{marginTop:40}}>Nouvelles sorties<span className="dash-see-all">Tout voir →</span></div>
                <div className="dvid-grid">
                  {ALL_VIDEOS.filter(v=>v.badge==="new").map((v,i)=>(
                    <div key={i} className="dvid-card" onClick={()=>openPlayer(v)}>
                      <div className="dvid-thumb">
                        <div className="dvid-thumb-grid"/>
                        <div style={{position:"absolute",top:10,left:10,fontFamily:"Space Mono,monospace",fontSize:7,letterSpacing:2,textTransform:"uppercase",padding:"3px 8px",background:"var(--stone)",color:"var(--paper)",zIndex:2}}>Nouveau</div>
                        <div className="dvid-play">▶</div>
                      </div>
                      <div className="dvid-info">
                        <div className="dvid-tag">{v.tag}</div>
                        <div className="dvid-title">{v.title}</div>
                        <div className="dvid-meta"><span>⏱ {v.dur}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
