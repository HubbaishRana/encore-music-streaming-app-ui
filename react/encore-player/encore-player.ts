/*!
 * Now playing · Motionmart · Encore app kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The player is a record. Its grooves are drawn from the song itself (loud parts cut wider and
 * brighter), it turns at 33⅓ rpm, the tonearm tracks inward as the song plays and an accent ring
 * marks where the needle is. Grab the record to scratch backwards or forwards through the song,
 * let go and it spins back up. Pause and the platter winds down while the arm lifts; skip and the
 * record slides out and the next one drops in. A waveform scrubber, the current lyric line and the
 * usual controls sit underneath. No dependencies.
 */

export interface EncorePlayerOptions {
  photos?: EncorePhotos;
  /** Dark by default. */
  dark?: boolean;
  /** Track ids to play, in order. Default: Afterglow Season. */
  queue?: string[];
  /** Starting position, 0..1 of the first track. */
  start?: number;
  autoplay?: boolean;
  onTrack?: (id: string) => void;
  onOpenLyrics?: () => void;
  onOpenQueue?: () => void;
}
export interface EncorePlayer {
  play(): void;
  pause(): void;
  next(): void;
  prev(): void;
  seek(p: number): void;
  destroy(): void;
}

const CSS = `
.mmenp{color:#fff;--mmen-tb:128px}
.mmenp .mmen__page{bottom:0;gap:0;padding:0}
.mmenp__top{display:flex;align-items:center;gap:8px;padding:4px 16px 0}
.mmenp__top > div{flex:1;min-width:0;text-align:center}
.mmenp__top small{display:block;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;opacity:.7}
.mmenp__top strong{display:block;font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmenp__deck{position:relative;height:284px;margin-top:4px;touch-action:none;cursor:grab}
.mmenp__deck:active{cursor:grabbing}
.mmenp__deck canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.mmenp__arm{position:absolute;right:22px;top:14px;width:22px;height:200px;transform-origin:11px 11px;transform:rotate(var(--arm,1deg));pointer-events:none;transition:transform .9s cubic-bezier(.3,1.15,.4,1)}
.mmenp__arm i{position:absolute;left:4px;top:4px;width:14px;height:14px;border-radius:50%;background:linear-gradient(145deg,#e9e7ec,#8d8a93);box-shadow:0 2px 6px rgb(0 0 0/.5)}
.mmenp__arm b{position:absolute;left:9px;top:12px;width:4px;height:168px;border-radius:2px;background:linear-gradient(90deg,#f2f0f4,#a5a1ab);box-shadow:2px 3px 8px rgb(0 0 0/.35);transform:rotate(-6deg);transform-origin:50% 0}
.mmenp__arm em{position:absolute;left:-1px;top:172px;width:16px;height:26px;border-radius:3px 3px 5px 5px;background:linear-gradient(90deg,#3b3940,#1d1c21);box-shadow:0 3px 8px rgb(0 0 0/.5);transform:rotate(-14deg)}
.mmenp__info{display:flex;align-items:center;gap:10px;padding:4px 22px 0}
.mmenp__info > div{flex:1;min-width:0}
.mmenp__info h2{margin:0;font-size:22px;font-weight:500;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmenp__info p{margin:1px 0 0;font-size:14.5px;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmenp__info .mmen__ico{background:none;width:44px;height:44px}
.mmenp__info .mmen__ico svg{width:26px;height:26px}
.mmenp__info .mmen__ico[aria-pressed="true"]{color:var(--mmen-a)}
.mmenp__wave{position:relative;height:44px;margin:12px 22px 0;touch-action:none;cursor:pointer}
.mmenp__wave canvas{width:100%;height:100%;display:block}
.mmenp__times{display:flex;justify-content:space-between;padding:4px 22px 0;font-size:12px;opacity:.7;font-variant-numeric:tabular-nums}
.mmenp__ctl{display:flex;align-items:center;justify-content:space-between;padding:6px 18px 0}
.mmenp__ctl > button{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;transition:transform .25s cubic-bezier(.3,1.5,.5,1),opacity .2s}
.mmenp__ctl > button:active{transform:scale(.9)}
.mmenp__ctl > button svg{width:26px;height:26px}
.mmenp__ctl > button[aria-pressed="false"]{opacity:.6}
.mmenp__ctl > button[aria-pressed="true"]{color:var(--mmen-a)}
.mmenp__ctl .mmen__play{width:68px;height:68px;background:#fff;color:#111}
.mmenp__ctl .mmen__play svg{width:30px;height:30px}
.mmenp__foot{display:flex;align-items:center;justify-content:space-between;padding:6px 26px 0}
.mmenp__foot button{display:inline-flex;align-items:center;gap:6px;height:36px;font-size:12.5px;font-weight:500;opacity:.78}
.mmenp__foot button svg{width:20px;height:20px}
.mmenp__line{margin:8px 16px 0;padding:10px 14px;border-radius:16px;background:rgb(255 255 255/.1);font-size:14px;line-height:1.35;text-align:left;min-height:42px;width:calc(100% - 32px);display:flex;align-items:center;gap:10px}
.mmenp__line svg{flex:none;width:18px;height:18px;opacity:.75}
.mmenp__line span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .3s,transform .3s}
.mmenp__burst{position:absolute;z-index:9;pointer-events:none;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:var(--mmen-a)}
.mmen--light.mmenp .mmen__bg::after{background:linear-gradient(180deg,rgb(0 0 0/.05),rgb(0 0 0/.3) 60%,rgb(0 0 0/.55))}
`;
function injectCss() {
  if (document.getElementById('mmenp-css')) return;
  const s = document.createElement('style');
  s.id = 'mmenp-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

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
export function createEncorePlayer(host: HTMLElement, opts: EncorePlayerOptions = {}): EncorePlayer {
  const ph = opts.photos;
  const root = encoreRoot('mmenp', 'Now playing', opts.dark !== false);
  injectCss();
  const queue = (opts.queue ?? ['t1', 't2', 't3', 't4', 't5']).map(encoreTrack);
  let qi = 0, track = queue[0]!, album = encoreAlbum(track.album);
  root.innerHTML = `
    <div class="mmen__bg" data-bg style="--mmen-bgc:${album.tone}"></div>
    ${encoreBar('9:41', true)}
    <div class="mmen__page">
      <div class="mmenp__top"><button type="button" class="mmen__ico mmen__ico--glass" aria-label="Close player">${encoreIcon('down', 20)}</button><div><small>Playing from album</small><strong data-from>${album.title}</strong></div><button type="button" class="mmen__ico mmen__ico--glass" aria-label="More options">${encoreIcon('more', 20)}</button></div>
      <div class="mmenp__deck" data-deck role="slider" tabindex="0" aria-label="Record. Drag to scratch through the song" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><canvas data-disc></canvas><div class="mmenp__arm" data-arm aria-hidden="true"><i></i><b></b><em></em></div></div>
      <div class="mmenp__info"><div><h2 data-title>${track.title}</h2><p data-artist>${encoreArtist(track.artist).name}</p></div><button type="button" class="mmen__ico" data-like aria-pressed="false" aria-label="Like">${encoreIcon('heart', 26)}</button></div>
      <div class="mmenp__wave" data-wave role="slider" tabindex="0" aria-label="Song position" aria-valuemin="0" aria-valuemax="100"><canvas></canvas></div>
      <div class="mmenp__times"><span data-now>0:00</span><span data-left>-0:00</span></div>
      <div class="mmenp__ctl">
        <button type="button" data-shuffle aria-pressed="false" aria-label="Shuffle">${encoreIcon('shuffle', 24)}</button>
        <button type="button" data-prev aria-label="Previous">${encoreIcon('prev', 26)}</button>
        <button type="button" class="mmen__play" data-play aria-label="Pause">${encoreIcon('pause', 30)}</button>
        <button type="button" data-next aria-label="Next">${encoreIcon('next', 26)}</button>
        <button type="button" data-repeat aria-pressed="false" aria-label="Repeat">${encoreIcon('repeat', 24)}</button>
      </div>
      <div class="mmenp__foot"><button type="button">${encoreIcon('device', 20)}Living room</button><button type="button" data-share aria-label="Share">${encoreIcon('share', 20)}</button><button type="button" data-queue>${encoreIcon('queue', 20)}Up next</button></div>
      <button type="button" class="mmenp__line" data-lyrics>${encoreIcon('lyrics', 18)}<span data-line>Lyrics</span>${encoreIcon('chev', 16)}</button>
    </div>`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const timers = encoreTimers();
  const accent = encoreAccent(root);
  const reduced = encoreReduced();
  const deck = $('[data-deck]'), arm = $('[data-arm]');
  const dc = encoreCanvas($<HTMLCanvasElement>('[data-disc]'));
  const wc = encoreCanvas($('[data-wave]').querySelector('canvas')!);
  let user = false, playing = true;
  let pos = track.dur * (opts.start ?? 0.18);
  let wave = encoreWave(track, 64);
  let label: HTMLImageElement | null = null;
  const loadLabel = () => {
    const want = track.id;
    label = null;
    void encoreLoad(encoreSrc(ph, album.cover, 300, 300)).then((im) => {
      if (want === track.id) label = im;
    });
  };
  loadLabel();
  // platter: angle and angular speed (rad/s); 33⅓ rpm = 3.49 rad/s
  const RPM = (100 / 3 / 60) * Math.PI * 2;
  const plat = { a: 0, w: RPM };
  let held = false, lastA = 0, dragW = 0;
  // record swap: -1..0 out to the left, 0..1 in from the right
  let swap = 0, swapDir = 0;
  const lines = () => ENCORE_LYRICS[track.id] ?? [];
  let lineIdx = -2;
  const setInfo = () => {
    $('[data-title]').textContent = track.title;
    $('[data-artist]').textContent = encoreArtist(track.artist).name;
    $('[data-from]').textContent = album.title;
    $('[data-bg]').style.setProperty('--mmen-bgc', album.tone);
    lineIdx = -2;
  };
  const go = (dir: number) => {
    if (swapDir) return;
    swapDir = dir;
    swap = 0;
    if (reduced) {
      qi = (qi + dir + queue.length) % queue.length;
      track = queue[qi]!;
      album = encoreAlbum(track.album);
      pos = 0;
      wave = encoreWave(track, 64);
      loadLabel();
      setInfo();
      swapDir = 0;
      opts.onTrack?.(track.id);
    }
  };
  const setPlaying = (p: boolean) => {
    playing = p;
    const b = $('[data-play]');
    b.innerHTML = encoreIcon(p ? 'pause' : 'play', 30);
    b.setAttribute('aria-label', p ? 'Pause' : 'Play');
  };
  $('[data-play]').addEventListener('click', () => ((user = true), setPlaying(!playing)));
  $('[data-next]').addEventListener('click', () => ((user = true), go(1)));
  $('[data-prev]').addEventListener('click', () => {
    user = true;
    if (pos > 4) pos = 0;
    else go(-1);
  });
  for (const k of ['shuffle', 'repeat']) {
    const b = $(`[data-${k}]`);
    b.addEventListener('click', () => {
      user = true;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      encoreToast(root, `${k === 'shuffle' ? 'Shuffle' : 'Repeat'} ${on ? 'on' : 'off'}`, k);
    });
  }
  const like = $('[data-like]');
  like.addEventListener('click', () => {
    user = true;
    const on = like.getAttribute('aria-pressed') !== 'true';
    like.setAttribute('aria-pressed', String(on));
    like.innerHTML = encoreIcon(on ? 'heartf' : 'heart', 26);
    encoreToast(root, on ? 'Added to Liked songs' : 'Removed from Liked songs', on ? 'heartf' : 'heart');
    if (!on || reduced) return;
    const r = encoreRect(root, like);
    for (let i = 0; i < 10; i++) {
      const d = document.createElement('i');
      d.className = 'mmenp__burst';
      d.style.left = `${r.x + r.w / 2}px`;
      d.style.top = `${r.y + r.h / 2}px`;
      root.appendChild(d);
      const a = (i / 10) * Math.PI * 2, dist = 26 + (i % 3) * 8;
      d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * dist}px,${Math.sin(a) * dist}px) scale(.2)`, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => d.remove();
    }
  });
  $('[data-lyrics]').addEventListener('click', () => opts.onOpenLyrics?.());
  $('[data-queue]').addEventListener('click', () => opts.onOpenQueue?.());
  $('[data-share]').addEventListener('click', () => encoreToast(root, 'Link copied', 'link'));
  // scratch: the record follows the finger's angle around the centre
  const angleAt = (e: PointerEvent) => {
    const p = encorePoint(deck, e);
    return Math.atan2(p.y - 142, p.x - deck.offsetWidth / 2);
  };
  deck.addEventListener('pointerdown', (e) => {
    user = true;
    held = true;
    lastA = angleAt(e);
    dragW = 0;
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', (e) => {
    if (!held) return;
    const a = angleAt(e);
    let d = a - lastA;
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    lastA = a;
    plat.a += d;
    // one turn of the record is 1.8 seconds of song at 33⅓ rpm
    pos = Math.max(0, Math.min(track.dur - 0.5, pos + (d / (Math.PI * 2)) * 1.8));
    dragW = d * 60;
  });
  const up = () => {
    if (!held) return;
    held = false;
    plat.w = dragW;
  };
  deck.addEventListener('pointerup', up);
  deck.addEventListener('pointercancel', up);
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      user = true;
      pos = Math.max(0, Math.min(track.dur - 1, pos + (e.key === 'ArrowRight' ? 5 : -5)));
      plat.a += e.key === 'ArrowRight' ? 1.2 : -1.2;
      e.preventDefault();
    } else if (e.key === ' ' || e.key === 'Enter') {
      setPlaying(!playing);
      e.preventDefault();
    }
  });
  // waveform scrubber
  const wv = $('[data-wave]');
  let scrub = false;
  const seekAt = (e: PointerEvent) => {
    const p = encorePoint(wv, e);
    pos = Math.max(0, Math.min(1, p.x / wv.offsetWidth)) * track.dur;
  };
  wv.addEventListener('pointerdown', (e) => {
    user = true;
    scrub = true;
    wv.setPointerCapture(e.pointerId);
    seekAt(e);
  });
  wv.addEventListener('pointermove', (e) => scrub && seekAt(e));
  wv.addEventListener('pointerup', () => (scrub = false));
  wv.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      user = true;
      pos = Math.max(0, Math.min(track.dur - 1, pos + (e.key === 'ArrowRight' ? 5 : -5)));
      e.preventDefault();
    }
  });
  // demo when nobody touches it: a scratch back, then the next record drops in
  let demoT = 0, demoStep = 0;
  const now = $('[data-now]'), left = $('[data-left]'), lineEl = $('[data-line]');
  const stop = encoreLoop(root, (dt, t) => {
    // auto demo
    if (!user && opts.autoplay !== false && !reduced) {
      demoT += dt;
      if (demoStep === 0 && demoT > 2.6) demoStep = 1;
      if (demoStep === 1) {
        // a hand pulls the record back about a turn and a half, then lets go
        const k = Math.min(1, (demoT - 2.6) / 0.9);
        plat.w = -RPM * 2.4 * Math.sin(k * Math.PI);
        pos = Math.max(0, pos + (plat.w * dt * 1.8) / (Math.PI * 2));
        if (k >= 1) ((demoStep = 2), (plat.w = 0));
      }
      if (demoStep === 2 && demoT > 6.8) ((demoStep = 3), go(1));
      if (demoStep === 3 && demoT > 12) ((demoT = 0), (demoStep = 0));
    }
    // platter physics: spins up to 33⅓ when playing, winds down when paused
    if (!held && demoStep !== 1) {
      const target = playing && !reduced ? RPM : 0;
      plat.w += (target - plat.w) * Math.min(1, dt * (playing ? 2.6 : 1.4));
    }
    if (!held) plat.a += plat.w * dt;
    if (playing && !held && demoStep !== 1) pos += dt;
    if (pos >= track.dur - 0.3) {
      pos = 0;
      go(1);
    }
    // record swap animation
    if (swapDir) {
      swap += dt * 1.9;
      if (swap >= 0.5 && swap - dt * 1.9 < 0.5) {
        qi = (qi + swapDir + queue.length) % queue.length;
        track = queue[qi]!;
        album = encoreAlbum(track.album);
        pos = 0;
        wave = encoreWave(track, 64);
        loadLabel();
        setInfo();
        opts.onTrack?.(track.id);
      }
      if (swap >= 1) ((swap = 0), (swapDir = 0));
    }
    const p = pos / track.dur;
    // tonearm: lifted when paused or swapping, otherwise tracks inward with the song
    // pivot geometry: 15deg puts the needle on the outer groove, 28deg on the last groove before the label
    arm.style.setProperty('--arm', `${playing && !swapDir ? 15 + p * 13 : 1}deg`);
    // draw the record
    const ctx = dc.begin(), W = dc.st.W, H = dc.st.H, r = 132;
    const disc = encoreDisc(track, Math.round(r * 2 * dc.st.dpr), label, album.tone);
    const off = swapDir ? (swap < 0.5 ? -swap * 2 : 1 - (swap - 0.5) * 2) * swapDir * -1 : 0;
    const ease = (x: number) => Math.sign(x) * (1 - Math.pow(1 - Math.abs(x), 3));
    const cx = W / 2 - 14 + ease(off) * (W * 0.9), cy = H / 2;
    const A = accent();
    encoreDrawDisc(ctx, disc, cx, cy, r, plat.a, { progress: p, accent: A, wave: encorePulse(track, pos) });
    // waveform scrubber
    const wctx = wc.begin(), ww = wc.st.W, wh = wc.st.H, n = wave.length, bw = ww / n;
    for (let i = 0; i < n; i++) {
      const v = wave[i]!, h = Math.max(3, v * wh * 0.92);
      const played = (i + 0.5) / n <= p;
      wctx.fillStyle = played ? '#fff' : 'rgba(255,255,255,.28)';
      wctx.beginPath();
      wctx.roundRect(i * bw + bw * 0.18, (wh - h) / 2, bw * 0.64, h, 2);
      wctx.fill();
    }
    wctx.fillStyle = encoreRgb(A);
    wctx.fillRect(Math.round(p * ww) - 1, 2, 2, wh - 4);
    now.textContent = encoreTime(pos);
    left.textContent = `-${encoreTime(track.dur - pos)}`;
    deck.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    wv.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    wv.setAttribute('aria-valuetext', `${encoreTime(pos)} of ${encoreTime(track.dur)}`);
    // current lyric line
    const ls = lines();
    let li = -1;
    for (let i = 0; i < ls.length; i++) if (ls[i]!.at <= pos) li = i;
    if (li !== lineIdx) {
      lineIdx = li;
      const text = !ls.length ? 'Lyrics' : li < 0 ? '♪' : ls[li]!.text;
      if (!reduced) lineEl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,1,.4,1)' });
      lineEl.textContent = text;
    }
    void t;
  });
  const destroy = () => {
    stop();
    dc.destroy();
    wc.destroy();
    timers.clear();
    root.remove();
  };
  return {
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    next: () => go(1),
    prev: () => go(-1),
    seek: (p: number) => (pos = Math.max(0, Math.min(1, p)) * track.dur),
    destroy,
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
