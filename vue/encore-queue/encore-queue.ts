/*!
 * Queue · Motionmart · Encore app kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Up next as a list you can hold: grab a song by its handle and the row lifts while the others
 * make room, drop it and everything glides to its new place. Swipe a song left to take it out (Undo
 * puts it back exactly where it was). When the queue runs low an autoplay shelf of similar songs
 * slides in. Keyboard: Alt + arrow keys move the focused song, Delete removes it. No dependencies.
 */

export interface EncoreQueueOptions {
  photos?: EncorePhotos;
  /** Dark by default. */
  dark?: boolean;
  /** Now playing track id. */
  now?: string;
  /** Up next, in order. */
  queue?: string[];
  autoplay?: boolean;
  onChange?: (ids: string[]) => void;
}
export interface EncoreQueue {
  readonly ids: string[];
  destroy(): void;
}

const CSS = `
.mmenq .mmen__page{bottom:0;gap:10px}
.mmenq__top{display:flex;align-items:center;gap:10px;padding:4px var(--p) 0}
.mmenq__top > div{flex:1;min-width:0;text-align:center}
.mmenq__top small{display:block;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--mmen-soft)}
.mmenq__top strong{display:block;font-size:14px;font-weight:500}
.mmenq__now{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;margin:0 var(--g);padding:10px;border-radius:18px;background:var(--mmen-tint)}
.mmenq__now .mmen__cover{width:56px;height:56px}
.mmenq__now > span:nth-child(2){display:grid;min-width:0}
.mmenq__now strong{font-size:16px;font-weight:500;color:var(--mmen-at)}
.mmenq__now small{font-size:13px;color:var(--mmen-soft)}
.mmenq__lbl{display:flex;align-items:baseline;justify-content:space-between;padding:4px var(--p) 0;font-size:15px;font-weight:500}
.mmenq__lbl button{font-size:12.5px;color:var(--mmen-soft);font-weight:500}
.mmenq__list{position:relative;display:grid}
.mmenq__row{position:relative;height:60px;margin:0 var(--g);border-radius:14px;overflow:hidden;touch-action:pan-y}
.mmenq__row > i{position:absolute;inset:1px;border-radius:13px;opacity:0;transition:opacity .15s;display:flex;align-items:center;justify-content:flex-end;padding-right:20px;background:#e5484d;color:#fff;font-style:normal;font-size:13px;font-weight:600;gap:6px}
.mmenq__row > i svg{width:18px;height:18px}
.mmenq__row.sw > i{opacity:1}
.mmenq__in{position:absolute;inset:0;display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:0 4px 0 6px;background:var(--mmen-bg);transition:box-shadow .2s,background-color .2s;will-change:transform}
.mmenq__in .mmen__cover{width:46px;height:46px;border-radius:7px}
.mmenq__in > span:nth-child(2){display:grid;min-width:0}
.mmenq__in strong{font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmenq__in small{font-size:12.5px;color:var(--mmen-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmenq__grip{display:grid;place-items:center;width:44px;height:44px;color:var(--mmen-soft);cursor:grab;touch-action:none}
.mmenq__grip svg{width:22px;height:22px}
.mmenq__row.lift{z-index:5;overflow:visible}
.mmenq__row.lift .mmenq__in{background:var(--mmen-card2);box-shadow:0 14px 34px -12px rgb(0 0 0/.55);border-radius:14px}
.mmenq__row:focus-visible{outline:2px solid var(--mmen-a);outline-offset:-2px}
.mmenq__shelf{margin:0 var(--g);padding:12px 0 6px;border-radius:20px;background:var(--mmen-card);transition:transform .55s cubic-bezier(.2,1.2,.4,1),opacity .35s}
.mmenq__shelf.off{transform:translateY(30px);opacity:0;pointer-events:none}
.mmenq__shelf header{display:flex;align-items:center;justify-content:space-between;padding:0 14px 6px;font-size:14px;font-weight:500}
.mmenq__sw{position:relative;width:44px;height:26px;border-radius:13px;background:var(--mmen-card2);transition:background-color .25s}
.mmenq__sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgb(0 0 0/.3);transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.mmenq__sw[aria-checked="true"]{background:var(--mmen-a)}
.mmenq__sw[aria-checked="true"]::after{transform:translateX(18px)}
.mmenq__shelf .mmen__song{padding:5px 14px}
.mmenq__shelf .mmen__cover{width:40px;height:40px;border-radius:6px}
.mmenq__ctl{display:flex;align-items:center;justify-content:center;gap:28px;padding:6px 0 26px}
.mmenq__ctl button{display:grid;place-items:center;width:44px;height:44px}
.mmenq__ctl button svg{width:24px;height:24px}
.mmenq__ctl .mmen__play{width:56px;height:56px}
.mmenq__toast{position:absolute;z-index:20;left:var(--g);right:var(--g);bottom:96px;display:flex;align-items:center;justify-content:space-between;gap:10px;height:50px;padding:0 8px 0 16px;border-radius:14px;background:var(--mmen-text);color:var(--mmen-bg);font-size:14px;transform:translateY(20px);opacity:0;pointer-events:none;transition:transform .4s cubic-bezier(.2,1.3,.4,1),opacity .25s}
.mmenq__toast.on{transform:none;opacity:1;pointer-events:auto}
.mmenq__toast button{height:36px;padding:0 14px;border-radius:10px;font-weight:600;color:var(--mmen-a)}
`;
function injectCss() {
  if (document.getElementById('mmenq-css')) return;
  const s = document.createElement('style');
  s.id = 'mmenq-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const ROW = 60;

// ---- Encore kit (music streaming app: songs, waveforms, the record, lyrics, mini player, chrome) ----
const ENCORE_CSS = `
.mmen{--mmen-a:var(--encore-accent,#ff3b4e);--mmen-ink:var(--encore-ink,#ffffff);--g:12px;--p:16px;--mmen-bg:#0d0d10;--mmen-card:#17171c;--mmen-card2:#232329;--mmen-line:rgb(255 255 255/.08);--mmen-text:#f4f3f6;--mmen-soft:#9a98a3;--mmen-at:color-mix(in srgb,var(--mmen-a) 70%,#fff);--mmen-tint:color-mix(in srgb,var(--mmen-a) 22%,#17171c);--mmen-sh:0 1px 2px rgb(0 0 0/.3),0 10px 28px -12px rgb(0 0 0/.65);--mmen-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;position:relative;width:360px;max-width:100%;height:720px;border-radius:36px;overflow:hidden;background:var(--mmen-bg);color:var(--mmen-text);font:15px/1.45 var(--mm-font-body,system-ui,sans-serif);box-shadow:inset 0 0 0 1px rgb(255 255 255/.07);isolation:isolate;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mmen.mmen--light{--mmen-bg:#f4f3f1;--mmen-card:#ffffff;--mmen-card2:#eae9e5;--mmen-line:rgb(20 18 24/.09);--mmen-text:#141317;--mmen-soft:#6c6a72;--mmen-at:color-mix(in srgb,var(--mmen-a) 78%,#000);--mmen-tint:color-mix(in srgb,var(--mmen-a) 12%,#fff);--mmen-sh:0 1px 2px rgb(20 18 24/.06),0 8px 24px -10px rgb(20 18 24/.18);box-shadow:inset 0 0 0 1px rgb(0 0 0/.06)}
.mmen,.mmen *,.mmen *::before,.mmen *::after{box-sizing:border-box}
:where(.mmen) button,:where(.mmen) input{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmen) button{cursor:pointer}
.mmen img{display:block;-webkit-user-drag:none}
.mmen button:focus-visible,.mmen [tabindex]:focus-visible,.mmen input:focus-visible{outline:2px solid var(--mmen-a);outline-offset:2px}
.mmen__bar{position:relative;z-index:8;display:flex;justify-content:space-between;align-items:center;height:22px;margin-top:13px;padding:0 calc(var(--g) + var(--p));font-size:13.5px;font-weight:600;font-variant-numeric:tabular-nums;pointer-events:none}
.mmen__bar--on{color:#fff;text-shadow:0 1px 6px rgb(0 0 0/.3)}
.mmen__bar span:last-child{display:flex;align-items:center;gap:5px}
.mmen__bar svg{display:block;height:11px;width:auto;fill:currentColor}
.mmen__page{position:absolute;left:0;right:0;top:40px;bottom:84px;display:flex;flex-direction:column;gap:12px;padding:0 var(--g) 10px}
.mmen__page--mini{bottom:150px}
.mmen__page--full{bottom:0}
.mmen__page > *{flex:none}
.mmen__page > .mmen__grow{flex:1;min-height:0}
.mmen__scroll{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;overscroll-behavior:contain}
.mmen__scroll::-webkit-scrollbar{display:none}
.mmen__head{display:flex;align-items:center;gap:12px;padding:6px var(--p) 0}
.mmen__head > div{flex:1;min-width:0}
.mmen__head h2{margin:0;font-size:26px;line-height:1.12;font-weight:500;letter-spacing:-.025em;text-wrap:balance}
.mmen__head p{margin:3px 0 0;font-size:13.5px;line-height:1.35;color:var(--mmen-soft);text-wrap:balance}
.mmen__h3{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0;padding:0 var(--p);font-size:18px;font-weight:500;letter-spacing:-.015em}
.mmen__h3 button{font-size:13px;font-weight:500;color:var(--mmen-soft)}
.mmen__card{padding:14px var(--p);border-radius:22px;background:var(--mmen-card);box-shadow:var(--mmen-sh)}
.mmen__ico{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--mmen-card);flex:none;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmen__ico:active{transform:scale(.92)}
.mmen__ico--glass{background:rgb(255 255 255/.14);color:#fff;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.mmen__thin{font-family:var(--mmen-num);font-weight:300;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.mmen__lbl{font-size:12px;font-weight:600;color:var(--mmen-soft)}
.mmen__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 22px;border-radius:26px;background:var(--mmen-a);color:var(--mmen-ink);font-size:16px;font-weight:600;white-space:nowrap;transition:transform .25s cubic-bezier(.3,1.5,.5,1),opacity .2s}
.mmen__btn:active{transform:scale(.97)}
.mmen__btn svg{width:18px;height:18px}
.mmen__btn--soft{background:var(--mmen-card2);color:var(--mmen-text)}
.mmen__btn[disabled]{opacity:.4;pointer-events:none}
.mmen__play{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--mmen-a);color:var(--mmen-ink);flex:none;transition:transform .3s cubic-bezier(.3,1.5,.5,1)}
.mmen__play:active{transform:scale(.92)}
.mmen__play svg{width:24px;height:24px}
.mmen__chip{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:17px;background:var(--mmen-card2);font-size:13px;font-weight:500;white-space:nowrap;color:var(--mmen-text);flex:none;transition:background-color .2s,color .2s,transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmen__chip:active{transform:scale(.95)}
.mmen__chip[aria-pressed="true"]{background:var(--mmen-a);color:var(--mmen-ink)}
.mmen__row{display:flex;gap:8px;padding:0 var(--p);overflow-x:auto;scrollbar-width:none}
.mmen__row::-webkit-scrollbar{display:none}
.mmen__fy{-webkit-mask:linear-gradient(transparent,#000 10px,#000 calc(100% - 26px),transparent);mask:linear-gradient(transparent,#000 10px,#000 calc(100% - 26px),transparent)}
.mmen__fx{-webkit-mask:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 22px),transparent);mask:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 22px),transparent)}
.mmen__pic{position:relative;display:block;overflow:hidden;background:var(--mmen-card2)}
.mmen__pic > img{width:100%;height:100%;object-fit:cover}
.mmen__face{display:block;border-radius:50%;object-fit:cover;flex:none;background:var(--mmen-card2)}
.mmen__cover{position:relative;display:block;overflow:hidden;border-radius:10px;background:var(--mmen-card2);flex:none}
.mmen__cover > img{width:100%;height:100%;object-fit:cover}
.mmen__cover > b{position:absolute;left:9%;right:9%;bottom:8%;color:#fff;font-size:var(--cs,13px);line-height:1.05;font-weight:500;letter-spacing:-.01em;text-shadow:0 1px 10px rgb(0 0 0/.45);text-wrap:balance}
.mmen__meta{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--mmen-soft);white-space:nowrap;overflow:hidden}
.mmen__meta i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.6;flex:none}
.mmen__song{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:6px var(--p);text-align:left;width:100%;border-radius:14px;transition:background-color .2s}
.mmen__song:active{background:var(--mmen-card2)}
.mmen__song > span:nth-child(2){display:grid;min-width:0}
.mmen__song strong{font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmen__song[aria-current] strong{color:var(--mmen-at)}
.mmen__song small{font-size:12.5px;color:var(--mmen-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmen__song em{font-style:normal;font-size:12.5px;color:var(--mmen-soft);font-variant-numeric:tabular-nums}
.mmen__eq{display:inline-flex;align-items:flex-end;gap:2px;width:14px;height:13px;flex:none}
.mmen__eq i{flex:1;height:100%;border-radius:1px;background:var(--mmen-at);transform-origin:50% 100%;animation:mmen-eq .9s ease-in-out infinite alternate}
.mmen__eq i:nth-child(2){animation-duration:.7s;animation-delay:-.3s}
.mmen__eq i:nth-child(3){animation-duration:1.1s;animation-delay:-.6s}
.mmen__eq.off i{animation-play-state:paused;transform:scaleY(.25)}
@keyframes mmen-eq{0%{transform:scaleY(.2)}100%{transform:scaleY(1)}}
.mmen__roll{display:inline-flex;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmen__rd{display:inline-block;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}
.mmen__rd > span{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.2,1.25,.35,1)}
.mmen__rd > span > span{height:1.2em}
.mmen__seg{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:4px;border-radius:20px;background:var(--mmen-card2)}
.mmen__seg button{position:relative;z-index:1;height:32px;border-radius:16px;font-size:13.5px;font-weight:500;color:var(--mmen-soft);transition:color .25s}
.mmen__seg button[aria-pressed="true"]{color:var(--mmen-text)}
.mmen__seg > i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:16px;background:var(--mmen-card);box-shadow:var(--mmen-sh);transition:transform .45s cubic-bezier(.25,1.3,.4,1)}
.mmen__tabs{position:absolute;z-index:7;left:0;right:0;bottom:0;display:flex;justify-content:space-around;padding:9px 10px 26px;background:linear-gradient(transparent,var(--mmen-bg) 34%);color:var(--mmen-soft)}
.mmen__tabs button{position:relative;display:grid;justify-items:center;gap:3px;min-width:58px;padding:4px 2px;font-size:10.5px;font-weight:600;transition:color .2s}
.mmen__tabs button svg{width:22px;height:22px}
.mmen__tabs button[aria-current]{color:var(--mmen-text)}
.mmen__mini{position:absolute;z-index:8;left:8px;right:8px;bottom:80px;display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;height:60px;padding:8px 10px 8px 8px;border-radius:16px;background:var(--mmen-mc,#3a1d24);color:#fff;box-shadow:0 12px 30px -14px rgb(0 0 0/.7);overflow:hidden;text-align:left;transition:background-color .6s}
.mmen__mini .mmen__cover{width:44px;height:44px;border-radius:8px}
.mmen__mini > span:nth-child(2){display:grid;min-width:0}
.mmen__mini strong{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmen__mini small{font-size:12px;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmen__mini > button{display:grid;place-items:center;width:36px;height:36px;border-radius:50%}
.mmen__mini > button svg{width:22px;height:22px}
.mmen__mini > i{position:absolute;left:10px;right:10px;bottom:0;height:2px;border-radius:1px;background:rgb(255 255 255/.22);overflow:hidden}
.mmen__mini > i > b{display:block;height:100%;background:#fff;transform-origin:0 50%;transform:scaleX(0)}
.mmen__toast{position:absolute;z-index:30;left:50%;bottom:var(--mmen-tb,160px);display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:20px;background:var(--mmen-text);color:var(--mmen-bg);font-size:13.5px;font-weight:500;white-space:nowrap;transform:translate(-50%,60%);opacity:0;transition:transform .55s cubic-bezier(.2,1.3,.4,1),opacity .3s;pointer-events:none}
.mmen__toast.on{transform:translate(-50%,0);opacity:1}
.mmen__toast svg{width:16px;height:16px;color:var(--mmen-a)}
.mmen__sheet{position:absolute;z-index:12;left:0;right:0;bottom:0;border-radius:28px 28px 0 0;background:var(--mmen-card);box-shadow:0 -10px 40px -18px rgb(0 0 0/.5)}
.mmen__grab{display:block;width:38px;height:5px;margin:8px auto 4px;border-radius:3px;background:var(--mmen-line);box-shadow:inset 0 0 0 9px rgb(127 127 127/.25)}
.mmen__bg{position:absolute;inset:0;z-index:-1;background:var(--mmen-bgc,#2a1418);transition:background-color .8s}
.mmen__bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgb(0 0 0/.0),rgb(0 0 0/.35) 60%,rgb(0 0 0/.6))}
.mmen--light .mmen__h3 button{color:var(--mmen-at)}
.mmen-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmen *{transition-duration:.01s!important;animation:none!important}}
`;
export function encoreInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmen-css')) return;
  const s = document.createElement('style');
  s.id = 'mmen-css';
  s.textContent = ENCORE_CSS;
  document.head.appendChild(s);
}
export const encoreReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** One spring step for a {x, v} pair, sub-stepped for stability. */
export function encoreSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
/** Visibility-aware animation loop (pauses off screen). frame(dt, t). Returns a stop function. */
export function encoreLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0, last = performance.now(), t = 0, on = true;
  const io = new IntersectionObserver(([e]) => {
    const was = on;
    on = !!e?.isIntersecting;
    if (on && !was) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(el);
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}
/** Timers that die with the screen. */
export function encoreTimers() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() {
      ids.forEach((i) => clearTimeout(i));
      ids.clear();
    },
  };
}
/** Status bar with drawn signal, wifi and battery. */
export function encoreBar(time = '9:41', onPhoto = false): string {
  return `<div class="mmen__bar${onPhoto ? ' mmen__bar--on' : ''}" aria-hidden="true"><span>${time}</span><span><svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="4.6" y="5" width="3" height="6" rx=".8"/><rect x="9.2" y="2.6" width="3" height="8.4" rx=".8"/><rect x="13.8" y="0" width="3" height="11" rx=".8"/></svg><svg viewBox="0 0 15 11"><path d="M7.5 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 7.5.4C4.7.4 2.2 1.5.3 3.3l1.2 1.3a8.6 8.6 0 0 1 6-2.4zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.3a7 7 0 0 0-9.6 0l1.2 1.3c1-.9 2.2-1.4 3.6-1.4zm0 3.3c-.6 0-1.1.2-1.5.6L7.5 11 9 9.5c-.4-.4-.9-.6-1.5-.6z"/></svg><svg viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.2" y="2.2" width="17" height="7.6" rx="1.6"/><rect x="23.6" y="4" width="1.9" height="4" rx=".9" opacity=".45"/></svg></span></div>`;
}
/** Stroke icons on a 24px grid, drawn for this kit. */
export const ENCORE_IC: Record<string, string> = {
  home: '<path d="M4 11 12 4.5l8 6.5v8.5a1 1 0 0 1-1 1h-4.5V15h-5v5.5H5a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  library: '<path d="M5 4.5v15M9.5 4.5v15M14 5.2l4.6 14.1"/>',
  jam: '<circle cx="8.5" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19a5.5 5.5 0 0 1 11 0M13 14.5a5.5 5.5 0 0 1 8 4.5"/>',
  play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  next: '<path d="M6 5.5v13l9.5-6.5z" fill="currentColor" stroke="none"/><path d="M18 5.5v13"/>',
  prev: '<path d="M18 5.5v13L8.5 12z" fill="currentColor" stroke="none"/><path d="M6 5.5v13"/>',
  shuffle: '<path d="M4 7h3.5c4.5 0 5.5 10 10 10H20M4 17h3.5c1.6 0 2.7-1.3 3.6-3M14 10c.9-1.7 2-3 3.5-3H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/>',
  repeat: '<path d="M5 11V9.5A2.5 2.5 0 0 1 7.5 7H19M16.5 4.5 19 7l-2.5 2.5M19 13v1.5a2.5 2.5 0 0 1-2.5 2.5H5M7.5 19.5 5 17l2.5-2.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  heartf: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5 10 17l9-10"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  more: '<circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12v6.5a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5V12"/>',
  lyrics: '<path d="M4.5 6.5h11M4.5 11h8M4.5 15.5h6"/><circle cx="17" cy="16" r="2.5"/><path d="M19.5 16V7.5l2-1"/>',
  queue: '<path d="M4.5 6.5h15M4.5 11h15M4.5 15.5h8"/><path d="M15.5 14v6l4.5-3z" fill="currentColor" stroke="none"/>',
  device: '<rect x="6.5" y="3.5" width="11" height="17" rx="2.5"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7.5" r=".9" fill="currentColor"/>',
  download: '<path d="M12 4.5v10M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  list: '<path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11"/><circle cx="4.8" cy="6.5" r="1" fill="currentColor"/><circle cx="4.8" cy="12" r="1" fill="currentColor"/><circle cx="4.8" cy="17.5" r="1" fill="currentColor"/>',
  sort: '<path d="M7 4.5v15M4 16.5l3 3 3-3M17 19.5v-15M14 7.5l3-3 3 3"/>',
  grip: '<path d="M8 8.5h8M8 12h8M8 15.5h8"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  ticket: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  sparkle: '<path d="M12 3.5c.6 4.2 2.5 6.6 7 7.5-4.5.9-6.4 3.3-7 7.5-.6-4.2-2.5-6.6-7-7.5 4.5-.9 6.4-3.3 7-7.5z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  send: '<path d="M4 12 20 4l-5 16-3.5-6.5z"/><path d="M11.5 13.5 20 4"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  vinyl: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/>',
  wifi: '<path d="M4.5 10a11 11 0 0 1 15 0M7.5 13.2a6.5 6.5 0 0 1 9 0M10.5 16.3a2.2 2.2 0 0 1 3 0"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  hq: '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M7.5 9v6M10.5 9v6M7.5 12h3M16.5 15l1 1.2M14.5 9.5h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/>',
  noads: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12M8.5 14.5 10 9.5l1.5 5M9 13h2M13.5 9.5v5h1a2.5 2.5 0 0 0 0-5z"/>',
  offline: '<path d="M7 18.5h10.5a3.5 3.5 0 0 0 .5-7 5.5 5.5 0 0 0-10.7-1A4 4 0 0 0 7 18.5z"/><path d="M12 10.5v5M10 13.5l2 2 2-2"/>',
  skip: '<path d="M5 6v12l7-6zM12 6v12l7-6z"/>',
  people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0M15.5 5.6a3.2 3.2 0 0 1 0 6M17.5 13.6a6 6 0 0 1 3.5 5.9"/>',
  edit: '<path d="m15 5 4 4L9 19H5v-4z"/>',
};
export const encoreIcon = (k: string, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ENCORE_IC[k] ?? ''}</svg>`;
/** Bottom tab bar (0 Home, 1 Search, 2 Library, 3 Jam). */
export function encoreTabs(active: number): string {
  const tabs: [string, string][] = [['Home', 'home'], ['Search', 'search'], ['Library', 'library'], ['Jam', 'jam']];
  return `<nav class="mmen__tabs" aria-label="Sections">${tabs.map(([n, k], i) => `<button type="button" data-tab="${i}"${i === active ? ' aria-current="page"' : ''}>${encoreIcon(k, 22)}<span>${n}</span></button>`).join('')}</nav>`;
}
/** Rolling digits: each digit is a column that springs to its value. Same length = roll, new length = rebuild. */
export function encoreRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = () => Array.from(el.children) as HTMLElement[];
  if (prev === undefined || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add('mmen__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmen__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${ch === ' ' ? '&nbsp;' : ch}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmen__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.textContent = ch;
  });
}
/** Position of an element inside the phone root, in the root's own (unscaled) pixels. */
export function encoreRect(root: HTMLElement, el: Element) {
  const r = root.getBoundingClientRect(), e = el.getBoundingClientRect();
  const k = r.width / (root.offsetWidth || 1) || 1;
  return { x: (e.left - r.left) / k, y: (e.top - r.top) / k, w: e.width / k, h: e.height / k };
}
/** Pointer position inside an element in its own unscaled pixels (survives transform: scale hosts). */
export function encorePoint(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** A canvas kept at its CSS size times the device pixel ratio. */
export function encoreCanvas(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const st = { W: 1, H: 1, dpr: 1 };
  const size = () => {
    st.dpr = Math.min(2, window.devicePixelRatio || 1);
    st.W = Math.max(1, cv.clientWidth);
    st.H = Math.max(1, cv.clientHeight);
    cv.width = Math.round(st.W * st.dpr);
    cv.height = Math.round(st.H * st.dpr);
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  return {
    ctx,
    st,
    begin() {
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      ctx.clearRect(0, 0, st.W, st.H);
      return ctx;
    },
    destroy: () => ro.disconnect(),
  };
}
/** The accent colour as rgb, read from CSS about once a second (so swatches recolour canvases). */
export function encoreAccent(el: Element) {
  let at = -1e9, c: [number, number, number] = [255, 59, 78];
  return (): [number, number, number] => {
    const n = performance.now();
    if (n - at > 1000) {
      at = n;
      const s = getComputedStyle(el).getPropertyValue('--mmen-a').trim();
      const m = /^#([0-9a-f]{6})$/i.exec(s);
      if (m) {
        const v = parseInt(m[1]!, 16);
        c = [(v >> 16) & 255, (v >> 8) & 255, v & 255];
      } else {
        const r = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(s);
        if (r) c = [+r[1]!, +r[2]!, +r[3]!];
      }
    }
    return c;
  };
}
export const encoreRgb = (c: [number, number, number], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
/** Root element for a screen. Dark by default; pass dark: false for the light theme. */
export function encoreRoot(prefix: string, label: string, dark: boolean) {
  encoreInjectCss();
  const root = document.createElement('div');
  root.className = `mmen ${prefix}${dark ? '' : ' mmen--light'}`;
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', label);
  return root;
}
/** Small toast at the top of the phone. */
export function encoreToast(root: HTMLElement, text: string, icon = 'check') {
  let t = root.querySelector<HTMLElement>(':scope > .mmen__toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'mmen__toast';
    t.setAttribute('role', 'status');
    root.appendChild(t);
  }
  t.innerHTML = `${encoreIcon(icon, 16)}<span>${text}</span>`;
  t.classList.remove('on');
  void t.offsetWidth;
  t.classList.add('on');
  clearTimeout(+(t.dataset.h ?? 0));
  t.dataset.h = String(window.setTimeout(() => t!.classList.remove('on'), 2200));
}
/** Segmented control: moves the pill under the pressed button. */
export function encoreSeg(seg: HTMLElement, on: (i: number) => void) {
  const bs = Array.from(seg.querySelectorAll<HTMLButtonElement>('button'));
  const pill = seg.querySelector<HTMLElement>(':scope > i')!;
  const set = (i: number) => {
    bs.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    pill.style.width = `calc((100% - 8px) / ${bs.length})`;
    pill.style.transform = `translateX(${i * 100}%)`;
  };
  bs.forEach((b, i) => b.addEventListener('click', () => (set(i), on(i))));
  const cur = bs.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  set(cur < 0 ? 0 : cur);
  return set;
}

/** Demo photography (Unsplash). Replace any slot with your own URL through the `photos` option. */
export const ENCORE_PHOTOS = {
  concert: '1499364615650-ec38552f4f34', guitar: '1471478331149-c72f17e33c73', mic: '1516280440614-37939bbacd81', vinyl: '1458560871784-56d23406c091', camp: '1533873984035-25970ab07461', cassette: '1494232410401-ad00d5433cfa',
  silk: '1618005182384-a83a8bd57fbe', bloom: '1620641788421-7a1c342ea42e', haze: '1500534314209-a25ddb2bd429', canopy: '1504851149312-7a075b496cc7', milky: '1519681393784-d120267933ba', shore: '1505142468610-359e7d316be0',
  ripple: '1634017839464-5c339ebe3cb4', fire: '1475483768296-6163e08872a1', skyline: '1496568816309-51d7c20e3b21', lights: '1444723121867-7a241cacace9', pastel: '1524678606370-a47ad25cb82a', petals: '1522383225653-ed111181a951',
  nora: '1438761681033-6461ffad8d80', omar: '1506794778202-cad84cf45f1d', mia: '1534528741775-53994a69daeb', ilan: '1539109136881-3be0616acf4b', ezra: '1633332755192-727a05c4013d', june: '1580489944761-15a19d654956',
  tom: '1472099645785-5658abf4ff4e', rosa: '1573497019940-1c28c88b4f3e', sam: '1507003211169-0a1dd7228f2d', amara: '1531123897727-8f129e1688ce', ana: '1573496359142-b8d87734a5a2', will: '1500648767791-00dcc994a43e',
} as const;
export type EncorePhotoKey = keyof typeof ENCORE_PHOTOS;
export type EncorePhotos = Partial<Record<EncorePhotoKey, string>>;
const ENCORE_FACES = new Set(['nora', 'omar', 'mia', 'ilan', 'ezra', 'june', 'tom', 'rosa', 'sam', 'amara', 'ana', 'will']);
export function encoreSrc(photos: EncorePhotos | undefined, key: EncorePhotoKey, w = 600, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  return `https://images.unsplash.com/photo-${ENCORE_PHOTOS[key]}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${ENCORE_FACES.has(key) ? '&crop=faces' : ''}&q=70`;
}
export function encoreImg(photos: EncorePhotos | undefined, key: EncorePhotoKey, alt: string, w = 600, h = 0, cls = ''): string {
  return `<img${cls ? ` class="${cls}"` : ''} src="${encoreSrc(photos, key, w, h)}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" draggable="false" crossorigin="anonymous">`;
}
export function encoreFace(photos: EncorePhotos | undefined, key: EncorePhotoKey, size = 40, alt = ''): string {
  return `<img class="mmen__face" src="${encoreSrc(photos, key, size * 2, size * 2)}" alt="${alt}" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy" decoding="async" draggable="false">`;
}

// ---------- the catalogue: artists, albums, songs ----------
export interface EncoreArtist {
  id: string;
  name: string;
  photo: EncorePhotoKey;
  genre: string;
  listeners: number;
  city: string;
}
export const ENCORE_ARTISTS: EncoreArtist[] = [
  { id: 'nova', name: 'Nova Reyes', photo: 'mia', genre: 'Electronic pop', listeners: 8412330, city: 'Lisbon' },
  { id: 'halden', name: 'Halden', photo: 'omar', genre: 'Indie rock', listeners: 3120554, city: 'Glasgow' },
  { id: 'juniper', name: 'Juniper Vale', photo: 'nora', genre: 'Folk', listeners: 1904221, city: 'Bergen' },
  { id: 'kito', name: 'Kito Sol', photo: 'sam', genre: 'R&B', listeners: 5260918, city: 'Lagos' },
  { id: 'ilse', name: 'Ilse & the Tide', photo: 'ana', genre: 'Dream pop', listeners: 912044, city: 'Milan' },
  { id: 'ezra', name: 'Ezra Lowe', photo: 'ezra', genre: 'Lo-fi', listeners: 2208760, city: 'Toronto' },
  { id: 'june', name: 'June Harlow', photo: 'june', genre: 'Soul', listeners: 1450339, city: 'Memphis' },
  { id: 'rosa', name: 'Rosa Marin', photo: 'rosa', genre: 'Latin jazz', listeners: 688120, city: 'Havana' },
];
export const encoreArtist = (id: string) => ENCORE_ARTISTS.find((a) => a.id === id) ?? ENCORE_ARTISTS[0]!;
export interface EncoreAlbum {
  id: string;
  title: string;
  artist: string;
  cover: EncorePhotoKey;
  year: number;
  kind: 'Album' | 'EP' | 'Single';
  /** dominant colour of the cover, used for backgrounds and the mini player */
  tone: string;
}
export const ENCORE_ALBUMS: EncoreAlbum[] = [
  { id: 'afterglow', title: 'Afterglow Season', artist: 'nova', cover: 'bloom', year: 2026, kind: 'Album', tone: '#3b1550' },
  { id: 'lowtide', title: 'Low Tide', artist: 'ilse', cover: 'shore', year: 2025, kind: 'Album', tone: '#0f3b3f' },
  { id: 'northern', title: 'Northern Hours', artist: 'juniper', cover: 'haze', year: 2025, kind: 'Album', tone: '#3d3a30' },
  { id: 'citylight', title: 'City Light Sermons', artist: 'kito', cover: 'skyline', year: 2026, kind: 'Album', tone: '#2a1d3a' },
  { id: 'campfire', title: 'Campfire Tapes', artist: 'halden', cover: 'fire', year: 2024, kind: 'EP', tone: '#2e1d12' },
  { id: 'silk', title: 'Silk Room', artist: 'ezra', cover: 'silk', year: 2026, kind: 'Album', tone: '#2a1f5c' },
  { id: 'milky', title: 'Milky Way Motel', artist: 'halden', cover: 'milky', year: 2026, kind: 'Album', tone: '#1c2140' },
  { id: 'petals', title: 'Petals', artist: 'june', cover: 'petals', year: 2025, kind: 'Single', tone: '#5a2e3c' },
  { id: 'ripple', title: 'Ripple Effect', artist: 'nova', cover: 'ripple', year: 2024, kind: 'EP', tone: '#0f2a6b' },
  { id: 'canopy', title: 'Under the Canopy', artist: 'rosa', cover: 'canopy', year: 2025, kind: 'Album', tone: '#1d2a22' },
];
export const encoreAlbum = (id: string) => ENCORE_ALBUMS.find((a) => a.id === id) ?? ENCORE_ALBUMS[0]!;
export interface EncoreTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  /** seconds */
  dur: number;
  bpm: number;
  plays: number;
  explicit?: boolean;
}
const tr = (id: string, title: string, artist: string, album: string, dur: number, bpm: number, plays: number, explicit = false): EncoreTrack => ({ id, title, artist, album, dur, bpm, plays, explicit });
export const ENCORE_TRACKS: EncoreTrack[] = [
  tr('t1', 'Neon Lungs', 'nova', 'afterglow', 214, 118, 412339201),
  tr('t2', 'Afterglow', 'nova', 'afterglow', 236, 104, 288104552),
  tr('t3', 'Paper Planets', 'nova', 'afterglow', 198, 122, 120556093),
  tr('t4', 'Slow Burn Satellite', 'nova', 'afterglow', 251, 96, 98420118),
  tr('t5', 'Halfway Home', 'nova', 'ripple', 189, 112, 210883340),
  tr('t6', 'Salt in the Static', 'ilse', 'lowtide', 243, 88, 61204887),
  tr('t7', 'Low Tide', 'ilse', 'lowtide', 268, 82, 44108231),
  tr('t8', 'Fjord Light', 'juniper', 'northern', 205, 76, 39880021),
  tr('t9', 'Kettle and Rain', 'juniper', 'northern', 177, 92, 28441902),
  tr('t10', 'Sermon at 3am', 'kito', 'citylight', 222, 94, 187334005, true),
  tr('t11', 'Gold on the Wire', 'kito', 'citylight', 208, 100, 140220981),
  tr('t12', 'Embers', 'halden', 'campfire', 231, 126, 77310244),
  tr('t13', 'Velvet Hours', 'ezra', 'silk', 165, 72, 66803129),
  tr('t14', 'Motel Sign', 'halden', 'milky', 219, 132, 54021998),
  tr('t15', 'Petals', 'june', 'petals', 201, 86, 33870120),
  tr('t16', 'Monsoon Bossa', 'rosa', 'canopy', 244, 108, 12904334),
];
export const encoreTrack = (id: string) => ENCORE_TRACKS.find((t) => t.id === id) ?? ENCORE_TRACKS[0]!;
export const encoreByArtist = (id: string) => ENCORE_TRACKS.filter((t) => t.artist === id);
export const encoreByAlbum = (id: string) => ENCORE_TRACKS.filter((t) => t.album === id);
/** "3:34" */
export const encoreTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** "8.4M", "912K", "412,339,201" */
export const encoreCount = (n: number, long = false) => (long ? n.toLocaleString('en-US') : n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n));
/** Album cover with the title set on the photo (album art built from a real photo). */
export function encoreCover(photos: EncorePhotos | undefined, album: EncoreAlbum, size: number, title = true, cls = ''): string {
  return `<span class="mmen__cover${cls ? ` ${cls}` : ''}" style="width:${size}px;height:${size}px;border-radius:${Math.max(4, Math.round(size * 0.06))}px;--cs:${Math.max(9, Math.round(size * 0.1))}px">${encoreImg(photos, album.cover, `${album.title} cover`, size * 2, size * 2)}${title && size >= 72 ? `<b aria-hidden="true">${album.title}</b>` : ''}</span>`;
}

// ---------- the song engine: a deterministic waveform, sections and a beat clock ----------
const EN_HASH = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) >>> 0;
  h = ((h ^ (h >>> 13)) * 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const enSeed = (id: string) => [...id].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) >>> 0;
/** Song structure as fractions of the length: intro, verse, chorus, verse, chorus, bridge, chorus, outro. */
const EN_FORM: [number, number][] = [[0, 0.35], [0.06, 0.55], [0.22, 0.95], [0.34, 0.6], [0.48, 1], [0.62, 0.45], [0.72, 1], [0.9, 0.4]];
/** Loudness of the song at position p (0..1), 0..1. Each song gets its own small variation of the form. */
export function encoreEnergy(track: EncoreTrack, p: number) {
  let e = 0.3;
  const lift = (enSeed(track.id) % 7) * 0.012;
  for (const [at, v] of EN_FORM) if (p >= at) e = v;
  const fadeIn = Math.min(1, p / 0.03), fadeOut = Math.min(1, (1 - p) / 0.04);
  return Math.min(1, e + (e > 0.9 ? 0 : lift)) * fadeIn * fadeOut;
}
/** n peaks (0..1) for a track: energy of the section times a beat pattern and a little grain. Same track, same wave. */
export function encoreWave(track: EncoreTrack, n: number): number[] {
  const seed = enSeed(track.id), beats = (track.dur / 60) * track.bpm;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const p = (i + 0.5) / n, beat = p * beats;
    const kick = Math.pow(1 - (beat % 1), 3);
    const grain = EN_HASH(seed, i);
    out.push(Math.min(1, encoreEnergy(track, p) * (0.55 + kick * 0.35 + grain * 0.25)));
  }
  return out;
}
/** Beat pulse 0..1 (1 on the beat, decays) for a time in seconds. */
export const encorePulse = (track: EncoreTrack, sec: number) => Math.pow(1 - (((sec * track.bpm) / 60) % 1), 4);

// ---------- lyrics (two songs are fully timed; others show "Lyrics coming soon") ----------
export interface EncoreLine {
  at: number;
  text: string;
}
export const ENCORE_LYRICS: Record<string, EncoreLine[]> = {
  t1: [
    [4, 'City breathing through the window'], [9, 'I can hear it hum my name'], [14, 'Every streetlight is a promise'], [19, 'Every promise burns the same'],
    [25, 'Neon in my lungs tonight'], [30, 'I breathe it in, I let it shine'], [35, 'We were never made for daylight'], [40, 'Hold your breath and cross the line'],
    [47, 'Taxi radio is singing'], [52, 'Something that we used to know'], [57, 'You were laughing at the ceiling'], [62, 'I was learning to let go'],
    [69, 'Neon in my lungs tonight'], [74, 'I breathe it in, I let it shine'], [79, 'We were never made for daylight'], [84, 'Hold your breath and cross the line'],
    [92, 'And if the morning comes too early'], [98, 'We will paint it back to blue'], [104, 'Every colour that I carry'], [110, 'Is a colour I took from you'],
    [118, 'Neon in my lungs tonight'], [123, 'I breathe it in, I let it shine'], [128, 'We were never made for daylight'], [133, 'Hold your breath and cross the line'],
  ].map(([at, text]) => ({ at: at as number, text: text as string })),
  t6: [
    [6, 'Radio left on in the kitchen'], [12, 'Salt is drying on the sill'], [18, 'You said the sea is only listening'], [24, 'I think it is listening still'],
    [32, 'Salt in the static'], [37, 'Your voice in the waves'], [42, 'Turn the dial slowly'], [47, 'Until it says your name'],
  ].map(([at, text]) => ({ at: at as number, text: text as string })),
};

// ---------- the record: grooves drawn from the song, cover on the label ----------
export interface EncoreDisc {
  canvas: HTMLCanvasElement;
  size: number;
}
const EN_DISCS = new Map<string, EncoreDisc>();
/** Pre-renders a record for a track at a size (px, already x dpr): grooves whose width and brightness follow the waveform. */
export function encoreDisc(track: EncoreTrack, size: number, label?: HTMLImageElement | null, labelTone = '#3b1550'): EncoreDisc {
  const key = `${track.id}:${size}:${label?.complete ? 1 : 0}`;
  const hit = EN_DISCS.get(key);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d')!;
  const R = size / 2;
  g.translate(R, R);
  // body
  g.fillStyle = '#0b0b0d';
  g.beginPath();
  g.arc(0, 0, R, 0, Math.PI * 2);
  g.fill();
  // grooves: outer edge is the start of the song, the label edge is the end
  const rings = Math.round(R * 0.62), r0 = R * 0.95, r1 = R * 0.38;
  const wave = encoreWave(track, rings);
  const seed = enSeed(track.id);
  for (let i = 0; i < rings; i++) {
    const a = wave[i]!, r = r0 - ((r0 - r1) * i) / rings;
    g.lineWidth = Math.max(0.6, ((r0 - r1) / rings) * (0.35 + a * 0.55));
    g.beginPath();
    // each groove wobbles a little with its loudness: the music you can see
    for (let s = 0; s <= 96; s++) {
      const th = (s / 96) * Math.PI * 2;
      const rr = r + Math.sin(th * (6 + (i % 5)) + seed) * a * 0.35;
      const x = Math.cos(th) * rr, y = Math.sin(th) * rr;
      if (s) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.strokeStyle = `rgba(255,255,255,${0.03 + a * 0.12})`;
    g.stroke();
  }
  // gaps between tracks of the side (lead-in, a quiet band before the chorus)
  g.strokeStyle = 'rgba(0,0,0,.55)';
  g.lineWidth = Math.max(1, R * 0.012);
  for (const f of [0.02, 0.47, 0.985]) {
    g.beginPath();
    g.arc(0, 0, r0 - (r0 - r1) * f, 0, Math.PI * 2);
    g.stroke();
  }
  // label
  const lr = R * 0.34;
  g.save();
  g.beginPath();
  g.arc(0, 0, lr, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = labelTone;
  g.fillRect(-lr, -lr, lr * 2, lr * 2);
  if (label?.complete && label.naturalWidth) {
    try {
      g.drawImage(label, -lr, -lr, lr * 2, lr * 2);
    } catch {
      /* the label colour stays if the image cannot be drawn */
    }
  }
  g.fillStyle = 'rgba(0,0,0,.12)';
  g.fillRect(-lr, -lr, lr * 2, lr * 2);
  g.restore();
  g.strokeStyle = 'rgba(0,0,0,.35)';
  g.lineWidth = Math.max(1, R * 0.01);
  g.beginPath();
  g.arc(0, 0, lr, 0, Math.PI * 2);
  g.stroke();
  // spindle hole
  g.fillStyle = '#d9d6dc';
  g.beginPath();
  g.arc(0, 0, R * 0.028, 0, Math.PI * 2);
  g.fill();
  const disc = { canvas: cv, size };
  EN_DISCS.set(key, disc);
  return disc;
}
/** Draws a record spinning at angle (radians) with a fixed light sheen and an optional accent ring where the needle plays. */
export function encoreDrawDisc(ctx: CanvasRenderingContext2D, disc: EncoreDisc, cx: number, cy: number, r: number, angle: number, o: { progress?: number; accent?: [number, number, number]; wave?: number } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  // soft contact shadow under the record
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath();
  ctx.ellipse(0, r * 0.06, r * 1.0, r * 1.0, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(angle);
  ctx.drawImage(disc.canvas, -r, -r, r * 2, r * 2);
  ctx.rotate(-angle);
  // the sheen does not turn with the record: two soft wedges of light
  for (const [a0, a1, al] of [[-2.35, -1.75, 0.09], [0.75, 1.35, 0.06]] as [number, number, number][]) {
    const gr = ctx.createRadialGradient(0, 0, r * 0.36, 0, 0, r);
    gr.addColorStop(0, 'rgba(255,255,255,0)');
    gr.addColorStop(0.55, `rgba(255,255,255,${al})`);
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r * 0.97, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
  if (o.progress !== undefined && o.accent) {
    const rr = r * 0.95 - (r * 0.95 - r * 0.38) * o.progress;
    ctx.strokeStyle = encoreRgb(o.accent, 0.55 + (o.wave ?? 0) * 0.35);
    ctx.lineWidth = Math.max(1.5, r * 0.012);
    ctx.beginPath();
    ctx.arc(0, 0, rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
/** Loads an image for canvas drawing (CORS-safe), resolves even if it fails. */
export function encoreLoad(src: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.decoding = 'async';
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
}

// ---------- mini player (shared by Home, Search, Library, Album, Artist, Jam) ----------
export function encoreMini(photos: EncorePhotos | undefined, track: EncoreTrack): string {
  const al = encoreAlbum(track.album), ar = encoreArtist(track.artist);
  return `<div class="mmen__mini" data-mini style="--mmen-mc:color-mix(in srgb,${al.tone} 82%,#000)"><span class="mmen__cover" style="width:44px;height:44px;border-radius:8px">${encoreImg(photos, al.cover, '', 88, 88)}</span><span><strong data-mt>${track.title}</strong><small data-ma>${ar.name}</small></span><button type="button" aria-label="Add to liked songs" data-mlike>${encoreIcon('heart', 22)}</button><button type="button" aria-label="Pause" data-mplay>${encoreIcon('pause', 22)}</button><i><b data-mprog></b></i></div>`;
}
/** Wires the mini player: progress follows a clock, play/pause and like toggle. Returns tick(dt) and setTrack. */
export function encoreMiniBind(root: HTMLElement, photos: EncorePhotos | undefined, first: EncoreTrack, startAt = 0.32) {
  const mini = root.querySelector<HTMLElement>('[data-mini]');
  let track = first, pos = track.dur * startAt, playing = true, liked = false;
  if (!mini) return { tick: (_dt: number) => {}, setTrack: (_t: EncoreTrack) => {}, get pos() { return 0; }, get track() { return track; } };
  const prog = mini.querySelector<HTMLElement>('[data-mprog]')!;
  const play = mini.querySelector<HTMLElement>('[data-mplay]')!;
  const like = mini.querySelector<HTMLElement>('[data-mlike]')!;
  const setPlay = (p: boolean) => {
    playing = p;
    play.innerHTML = encoreIcon(p ? 'pause' : 'play', 22);
    play.setAttribute('aria-label', p ? 'Pause' : 'Play');
  };
  play.addEventListener('click', (e) => {
    e.stopPropagation();
    setPlay(!playing);
  });
  like.addEventListener('click', (e) => {
    e.stopPropagation();
    liked = !liked;
    like.innerHTML = encoreIcon(liked ? 'heartf' : 'heart', 22);
    like.style.color = liked ? 'var(--mmen-a)' : '';
    if (liked && !encoreReduced()) like.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.2,1.4,.4,1)' });
    encoreToast(root, liked ? 'Added to Liked songs' : 'Removed from Liked songs', liked ? 'heartf' : 'heart');
  });
  return {
    tick(dt: number) {
      if (!playing) return;
      pos = (pos + dt) % track.dur;
      prog.style.transform = `scaleX(${(pos / track.dur).toFixed(4)})`;
    },
    setTrack(t: EncoreTrack) {
      track = t;
      pos = 0;
      const al = encoreAlbum(t.album);
      mini.style.setProperty('--mmen-mc', `color-mix(in srgb,${al.tone} 82%,#000)`);
      mini.querySelector('[data-mt]')!.textContent = t.title;
      mini.querySelector('[data-ma]')!.textContent = encoreArtist(t.artist).name;
      const img = mini.querySelector('.mmen__cover img') as HTMLImageElement | null;
      if (img) img.src = encoreSrc(photos, al.cover, 88, 88);
      if (!playing) setPlay(true);
      if (!encoreReduced()) mini.animate([{ transform: 'translateY(6px)', opacity: 0.6 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,1.2,.4,1)' });
    },
    get pos() {
      return pos;
    },
    get track() {
      return track;
    },
  };
}
/** A song row: number or EQ bars, title, artist, length. */
export function encoreSongRow(t: EncoreTrack, i: number, o: { current?: boolean; cover?: string; sub?: string } = {}): string {
  const lead = o.cover ?? (o.current ? `<span class="mmen__eq" aria-hidden="true"><i></i><i></i><i></i></span>` : `<em style="width:14px;text-align:center">${i + 1}</em>`);
  return `<button type="button" class="mmen__song" data-tid="${t.id}"${o.current ? ' aria-current="true"' : ''}>${lead}<span><strong>${t.title}</strong><small>${t.explicit ? '<span aria-label="Explicit" style="display:inline-grid;place-items:center;width:15px;height:15px;margin-right:5px;border-radius:3px;background:var(--mmen-soft);color:var(--mmen-bg);font-size:9.5px;font-weight:700;vertical-align:1px">E</span>' : ''}${o.sub ?? encoreArtist(t.artist).name}</small></span><em>${encoreTime(t.dur)}</em></button>`;
}
// ---- end Encore kit ----
export function createEncoreQueue(host: HTMLElement, opts: EncoreQueueOptions = {}): EncoreQueue {
  const ph = opts.photos;
  const root = encoreRoot('mmenq', 'Queue', opts.dark !== false);
  injectCss();
  const nowT = encoreTrack(opts.now ?? 't1'), nowAl = encoreAlbum(nowT.album);
  let ids = [...(opts.queue ?? ['t2', 't6', 't11', 't3', 't13', 't4'])];
  const similar = ['t5', 't14', 't15', 't10'];
  root.innerHTML = `
    ${encoreBar('9:41')}
    <div class="mmen__page">
      <div class="mmenq__top"><button type="button" class="mmen__ico" aria-label="Back to player">${encoreIcon('down', 20)}</button><div><small>Playing from album</small><strong>${nowAl.title}</strong></div><button type="button" class="mmen__ico" aria-label="Save queue as playlist">${encoreIcon('plus', 20)}</button></div>
      <div class="mmenq__now">${encoreCover(ph, nowAl, 56, false)}<span><strong>${nowT.title}</strong><small>${encoreArtist(nowT.artist).name}</small></span><span class="mmen__eq" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="mmenq__lbl"><span>Up next</span><button type="button" data-clear>Clear queue</button></div>
      <div class="mmen__grow mmen__scroll mmen__fy" data-scroll style="margin:0 calc(var(--g) * -1);padding:0 var(--g) 10px">
        <div class="mmenq__list" data-list role="list" aria-label="Up next"></div>
        <div class="mmenq__shelf off" data-shelf style="margin-top:12px"><header><span>Autoplay similar songs</span><button type="button" class="mmenq__sw" role="switch" aria-checked="true" aria-label="Autoplay similar songs" data-auto></button></header>${similar.map((id, i) => encoreSongRow(encoreTrack(id), i, { cover: encoreCover(ph, encoreAlbum(encoreTrack(id).album), 40, false) })).join('')}</div>
      </div>
      <div class="mmenq__ctl"><button type="button" aria-label="Shuffle">${encoreIcon('shuffle', 24)}</button><button type="button" aria-label="Previous">${encoreIcon('prev', 24)}</button><button type="button" class="mmen__play" data-play aria-label="Pause">${encoreIcon('pause', 24)}</button><button type="button" aria-label="Next">${encoreIcon('next', 24)}</button><button type="button" aria-label="Repeat">${encoreIcon('repeat', 24)}</button></div>
    </div>
    <div class="mmenq__toast" role="status" data-toast><span data-tt></span><button type="button" data-undo>Undo</button></div>`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const timers = encoreTimers();
  const reduced = encoreReduced();
  const list = $('[data-list]'), shelf = $('[data-shelf]'), toast = $('[data-toast]');
  let user = false, playing = true;
  $('[data-play]').addEventListener('click', () => {
    playing = !playing;
    $('[data-play]').innerHTML = encoreIcon(playing ? 'pause' : 'play', 24);
    root.querySelector('.mmenq__now .mmen__eq')!.classList.toggle('off', !playing);
  });
  const sw = $('[data-auto]');
  sw.addEventListener('click', () => sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true')));
  const changed = () => {
    shelf.classList.toggle('off', ids.length > 3);
    opts.onChange?.([...ids]);
  };
  const rowHtml = (id: string) => {
    const t = encoreTrack(id);
    return `<div class="mmenq__row" role="listitem" tabindex="0" data-id="${id}" aria-label="${t.title} by ${encoreArtist(t.artist).name}. Alt and arrow keys to move, Delete to remove"><i aria-hidden="true">${encoreIcon('close', 18)}Remove</i><div class="mmenq__in">${encoreCover(ph, encoreAlbum(t.album), 46, false)}<span><strong>${t.title}</strong><small>${encoreArtist(t.artist).name}</small></span><span class="mmenq__grip" data-grip aria-hidden="true">${encoreIcon('grip', 22)}</span></div></div>`;
  };
  /** Re-render in the new order; every row glides from where it was (FLIP). */
  const render = (animate = true) => {
    const before = new Map<string, number>();
    list.querySelectorAll<HTMLElement>('.mmenq__row').forEach((r) => before.set(r.dataset.id!, r.getBoundingClientRect().top));
    const focused = (document.activeElement as HTMLElement | null)?.dataset?.id;
    list.innerHTML = ids.map(rowHtml).join('');
    const rows = Array.from(list.querySelectorAll<HTMLElement>('.mmenq__row'));
    rows.forEach((r) => {
      bind(r);
      const was = before.get(r.dataset.id!);
      if (animate && !reduced && was !== undefined) {
        const dy = was - r.getBoundingClientRect().top;
        if (Math.abs(dy) > 1) r.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.15,.4,1)' });
      } else if (animate && !reduced && was === undefined) r.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,1.2,.4,1)' });
    });
    if (focused) rows.find((r) => r.dataset.id === focused)?.focus();
    changed();
  };
  let last: { id: string; at: number } | null = null;
  const showToast = (text: string) => {
    $('[data-tt]').textContent = text;
    toast.classList.add('on');
    timers.after(3600, () => toast.classList.remove('on'));
  };
  const remove = (id: string) => {
    const at = ids.indexOf(id);
    if (at < 0) return;
    const row = list.querySelector<HTMLElement>(`[data-id="${id}"]`);
    last = { id, at };
    const done = () => {
      ids = ids.filter((x) => x !== id);
      render();
      showToast(`Removed ${encoreTrack(id).title}`);
    };
    if (row && !reduced) {
      row.classList.add('sw');
      row.querySelector<HTMLElement>('.mmenq__in')!.style.transform = 'translateX(-110%)';
      row.animate([{ height: `${ROW}px` }, { height: '0px' }], { duration: 260, delay: 120, easing: 'ease-in', fill: 'forwards' }).onfinish = done;
    } else done();
  };
  const undo = () => {
    if (!last) return;
    ids.splice(Math.min(last.at, ids.length), 0, last.id);
    last = null;
    toast.classList.remove('on');
    render();
  };
  $('[data-undo]').addEventListener('click', undo);
  $('[data-clear]').addEventListener('click', () => {
    user = true;
    ids = [];
    render();
    showToast('Queue cleared');
  });
  // drag to reorder (by the handle) and swipe to remove (anywhere else on the row)
  function bind(row: HTMLElement) {
    const inner = row.querySelector<HTMLElement>('.mmenq__in')!;
    const grip = row.querySelector<HTMLElement>('[data-grip]')!;
    grip.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      user = true;
      drag(row, e.clientY, e.pointerId, grip);
    });
    let sx = -1, sy = 0, dx = 0, swiping = false;
    inner.addEventListener('pointerdown', (e) => {
      user = true;
      sx = e.clientX;
      sy = e.clientY;
      dx = 0;
      swiping = false;
    });
    inner.addEventListener('pointermove', (e) => {
      if (sx < 0) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if (!swiping && Math.abs(mx) > 8 && Math.abs(mx) > Math.abs(my)) {
        swiping = true;
        row.classList.add('sw');
        inner.setPointerCapture(e.pointerId);
      }
      if (!swiping) return;
      const k = row.offsetWidth / (row.getBoundingClientRect().width || 1);
      dx = Math.min(0, mx * k);
      inner.style.transition = 'none';
      inner.style.transform = `translateX(${dx}px)`;
    });
    const end = () => {
      if (sx < 0) return;
      sx = -1;
      inner.style.transition = 'transform .35s cubic-bezier(.2,1.2,.4,1)';
      if (swiping && dx < -row.offsetWidth * 0.32) remove(row.dataset.id!);
      else {
        inner.style.transform = '';
        timers.after(360, () => row.classList.remove('sw'));
      }
      swiping = false;
    };
    inner.addEventListener('pointerup', end);
    inner.addEventListener('pointercancel', end);
    row.addEventListener('keydown', (e) => {
      const i = ids.indexOf(row.dataset.id!);
      if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        const j = i + (e.key === 'ArrowUp' ? -1 : 1);
        if (j < 0 || j >= ids.length) return;
        [ids[i], ids[j]] = [ids[j]!, ids[i]!];
        render();
        e.preventDefault();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        remove(row.dataset.id!);
        e.preventDefault();
      }
    });
  }
  /** Lift a row and follow the pointer (or a scripted path); others make room; drop reorders. */
  function drag(row: HTMLElement, startY: number, pointerId: number | null, cap: HTMLElement | null, scripted?: (t: number) => number) {
    const rows = Array.from(list.querySelectorAll<HTMLElement>('.mmenq__row'));
    const from = rows.indexOf(row);
    if (from < 0) return;
    let to = from, y = 0;
    row.classList.add('lift');
    row.style.transition = 'none';
    const k = row.getBoundingClientRect().height / row.offsetHeight || 1;
    const move = (dy: number) => {
      y = dy;
      row.style.transform = `translateY(${y}px) scale(1.03)`;
      to = Math.max(0, Math.min(rows.length - 1, Math.round(from + y / ROW)));
      rows.forEach((r, i) => {
        if (r === row) return;
        const shift = from < to && i > from && i <= to ? -ROW : from > to && i < from && i >= to ? ROW : 0;
        r.style.transition = 'transform .3s cubic-bezier(.2,1.2,.4,1)';
        r.style.transform = shift ? `translateY(${shift}px)` : '';
      });
    };
    // rows are replaced by render(), which measures them where they are now (shifted), so nothing jumps
    const drop = () => {
      const [id] = ids.splice(from, 1);
      ids.splice(to, 0, id!);
      render(to !== from);
    };
    if (scripted) {
      let t0 = -1;
      const step = (now: number) => {
        if (t0 < 0) t0 = now;
        const t = Math.min(1, (now - t0) / 1100);
        move(scripted(t));
        if (t < 1) requestAnimationFrame(step);
        else timers.after(140, drop);
      };
      requestAnimationFrame(step);
      return;
    }
    if (cap && pointerId !== null) cap.setPointerCapture(pointerId);
    const mv = (e: PointerEvent) => move((e.clientY - startY) / k);
    const up = () => {
      cap?.removeEventListener('pointermove', mv);
      cap?.removeEventListener('pointerup', up);
      cap?.removeEventListener('pointercancel', up);
      drop();
    };
    cap?.addEventListener('pointermove', mv);
    cap?.addEventListener('pointerup', up);
    cap?.addEventListener('pointercancel', up);
  }
  shelf.querySelectorAll<HTMLElement>('[data-tid]').forEach((b) => b.addEventListener('click', () => {
    user = true;
    const id = b.dataset.tid!;
    if (!ids.includes(id)) {
      ids.push(id);
      render();
      encoreToast(root, `Added ${encoreTrack(id).title}`, 'plus');
    }
  }));
  render(false);
  // demo: move the fourth song to the top, then swipe one away and undo it
  const demo = () => {
    if (user || opts.autoplay === false || reduced) return;
    timers.after(2200, () => {
      if (user) return;
      const row = list.querySelectorAll<HTMLElement>('.mmenq__row')[3];
      if (row) drag(row, 0, null, null, (t) => -ROW * 3 * (1 - Math.pow(1 - t, 3)));
      timers.after(2600, () => {
        if (user) return;
        const r2 = list.querySelectorAll<HTMLElement>('.mmenq__row')[2];
        if (!r2) return;
        const inner = r2.querySelector<HTMLElement>('.mmenq__in')!;
        r2.classList.add('sw');
        inner.style.transition = 'transform .5s cubic-bezier(.4,0,.6,1)';
        inner.style.transform = 'translateX(-45%)';
        timers.after(520, () => remove(r2.dataset.id!));
        timers.after(2400, () => {
          if (user) return;
          undo();
          demo();
        });
      });
    });
  };
  demo();
  return {
    get ids() {
      return [...ids];
    },
    destroy() {
      timers.clear();
      root.remove();
    },
  };
}


/** Recolor: Encore components read --encore-accent / --encore-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--encore-accent': accent, '--encore-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1a0a0d';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#1a0a0d' : '#ffffff';
}
