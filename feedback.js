/* Posty, the mailbox on the library: a teacher writes an idea, it goes to a private Google Form. Nothing else is sent.
   FORM.url and the entry names come from the form; with no url the mailbox does not show. */
{
  const FORM = { url: 'https://docs.google.com/forms/d/e/1FAIpQLSccGmdpUQ9da0udn-SPpCkfmlNPJ24FcXFRxmrSOoFU3bV4VQ/formResponse', kind: 'entry.966147305', text: 'entry.2041371291', page: 'entry.1609180906', name: 'entry.75125865' };
  const TEST = new URLSearchParams(location.search).has('posty');
  if (FORM.url || TEST) {
  const FACE = `<svg class="q" viewBox="8 14 88 88" aria-hidden="true"><path d="M45 74h10v22H45z" fill="#c98a5b"/>
    <g class="flag"><path d="M80 56V27" stroke="#10132b" stroke-width="4" stroke-linecap="round"/><path d="M80 25h15l-4 6 4 6H80z" fill="#ff5d73"/></g>
    <g class="body"><path d="M18 76V44a22 22 0 0 1 22-22h22a22 22 0 0 1 22 22v32q0 4-4 4H22q-4 0-4-4z" fill="#ffd43a"/><path d="M62 22a22 22 0 0 1 22 22v32q0 4-4 4H69V44q0-15-11-22z" fill="#f6b91a"/>
    <g class="eyes" fill="#10132b"><ellipse cx="34" cy="45" rx="4.600" ry="5.600"/><ellipse cx="54" cy="45" rx="4.600" ry="5.600"/><circle cx="35.700" cy="42.800" r="1.600" fill="#fff"/><circle cx="55.700" cy="42.800" r="1.600" fill="#fff"/></g>
    <circle cx="26" cy="54" r="3.200" fill="#ff9d6b"/><circle cx="62" cy="54" r="3.200" fill="#ff8a5c"/>
    <path d="M29 57h30q-1 14-15 14T29 57z" fill="#10132b"/><g class="let"><path d="M32 50h24v14H32z" fill="#fff"/><path d="m32 50 12 8 12-8" fill="none" stroke="#9aa0c0" stroke-width="2"/></g></g></svg>`;
  const el = document.createElement('div'); el.id = 'posty'; const R = el.attachShadow({ mode: 'open' }), $ = i => R.getElementById(i);
  const KINDS = [['Improve', 'What should be better?'], ['Add', 'What should we add?'], ['Delete', 'What should we take away, and why?'], ['Mistake', 'What is wrong, and where?']];
  R.innerHTML = `<style>
  :host{--card:#fff;--soft:#eceef6;--ink:#10132b;--mut:#5b6080;--line:#8b90ad;--btn:#10132b;--on:#fff;--pop:#3d4bff;--bad:#b3261e;--ease:cubic-bezier(.22,1,.36,1);font:400 16px/1.45 Onest,system-ui,sans-serif;color:var(--ink)}
  @media(prefers-color-scheme:dark){:host{--card:#171a2d;--soft:#222640;--ink:#f1f2fb;--mut:#a3a8c8;--line:#686f96;--btn:#f1f2fb;--on:#10132b;--pop:#8f99ff;--bad:#ffb4ab}}
  *{box-sizing:border-box;min-width:0}[hidden]{display:none!important}button,input,textarea{font:inherit;color:inherit}button{border:0;background:none;cursor:pointer;padding:0}h2,p{margin:0}h2{font:700 21px/1.2 Bricolage,Onest,sans-serif;letter-spacing:-.01em}
  :focus-visible{outline:3px solid var(--pop);outline-offset:2px}.q{display:block;width:100%;height:100%;overflow:visible}
  .eyes{transform-origin:44px 45px;animation:blink 5s infinite}.flag{transform-origin:80px 56px;transform:rotate(90deg);transition:transform .5s var(--ease)}.let{opacity:0}
  @keyframes blink{0%,95%,100%{transform:none}97.500%{transform:scaleY(.1)}}@keyframes post{0%{opacity:0;transform:translateY(-34px) rotate(-8deg)}35%{opacity:1;transform:translateY(-14px)}80%{opacity:1;transform:translateY(4px) scaleY(.5)}100%{opacity:0;transform:translateY(8px) scaleY(.1)}}@keyframes up{from{opacity:0;transform:translateY(24px) scale(.97)}}
  #fab{position:fixed;right:20px;bottom:20px;z-index:6;width:72px;height:72px;border-radius:50%;background:#3d4bff;padding:9px 5px 0;overflow:hidden;box-shadow:0 10px 26px -6px #10132b80,0 0 0 4px var(--card);transition:transform .35s var(--ease)}#fab .q{height:62px}#fab:active{transform:scale(.94)}
  #fab .flag{transform:none}#tip{position:fixed;right:104px;bottom:34px;z-index:6;background:var(--btn);color:var(--on);border-radius:14px 14px 4px 14px;padding:10px 14px;font-weight:600;animation:up .5s var(--ease) both}
  @media(hover:hover){#fab:hover{transform:translateY(-3px)}}
  #box{position:fixed;right:20px;bottom:20px;z-index:7;width:392px;max-height:calc(100dvh - 32px);overflow-y:auto;background:var(--card);border-radius:26px;box-shadow:0 24px 70px -12px #10132b80;animation:up .4s var(--ease);padding:16px 18px 18px}
  .top{display:flex;align-items:center;gap:12px;margin-bottom:14px}.av{width:56px;height:56px;border-radius:50%;background:#3d4bff;padding:7px 4px 0;overflow:hidden;flex:none}.av .q{height:48px}.top div:nth-child(2){flex:1}.top p{color:var(--mut);font-size:15px}
  #x{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;margin-right:-6px;align-self:start}#x:hover{background:var(--soft)}#x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
  .ks{display:grid;grid-template-columns:repeat(4,auto);gap:6px;margin-bottom:14px}.ks button{height:44px;border-radius:13px;background:var(--soft);font-weight:600;font-size:15px}.ks [aria-pressed=true]{background:var(--btn);color:var(--on)}
  label{display:block;font-weight:600;font-size:15px;margin-bottom:12px}label small{font-weight:400;color:var(--mut);font-size:14px}textarea,input{display:block;width:100%;margin-top:6px;border:1.500px solid var(--line);border-radius:15px;background:none;padding:11px 14px;font-weight:400;font-size:16px}textarea{height:118px;resize:vertical}textarea:focus,input:focus{outline:0;border-color:var(--pop);box-shadow:0 0 0 1px var(--pop)}
  .nt{color:var(--mut);font-size:14px;margin-bottom:12px}#er{color:var(--bad);font-weight:600;font-size:15px;margin-bottom:10px}
  .b{width:100%;min-height:50px;border-radius:15px;background:var(--btn);color:var(--on);font-weight:600;transition:transform .25s var(--ease)}.b:active{transform:scale(.97)}.b:disabled{opacity:.6;cursor:default}
  #ok{text-align:center;padding:4px 0}#ok .big{width:132px;height:132px;border-radius:50%;background:#3d4bff;margin:0 auto 14px;padding:16px 10px 0;overflow:hidden}#ok .big .q{height:112px}#ok h2{font-size:25px}#ok p{color:var(--mut);margin:6px 0 18px}#ok .flag{animation:rise .5s .9s var(--ease) both}#ok .let{animation:post 1s .1s both}@keyframes rise{from{transform:rotate(90deg)}to{transform:none}}
  @media(max-width:700px){#fab{right:14px;bottom:calc(86px + env(safe-area-inset-bottom));width:62px;height:62px;padding:8px 4px 0}#fab .q{height:54px}#tip{right:86px;bottom:calc(97px + env(safe-area-inset-bottom))}#box{left:8px;right:8px;bottom:8px;width:auto;max-height:calc(100dvh - 16px)}}
  @media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important}}@media print{:host{display:none}}
  </style>
  <button id="fab" aria-label="Send us an idea" aria-haspopup="dialog">${FACE}</button><div id="tip" hidden>Got an idea?</div>
  <section id="box" role="dialog" aria-labelledby="h" hidden><div class="top"><div class="av">${FACE}</div><div><h2 id="h">Tell Posty</h2><p>What can we do better?</p></div><button id="x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
  <form id="f"><div class="ks" role="group" aria-label="Kind of idea">${KINDS.map((k, i) => `<button type="button" data-k="${i}" aria-pressed="${!i}">${k[0]}</button>`).join('')}</div>
  <label><span id="ql"></span><textarea id="t" maxlength="1500"></textarea></label><label>Your name <small>(you can leave this empty)</small><input id="n" maxlength="60" autocomplete="off"></label>
  <p class="nt"><span id="pg"></span> Please do not write student names.</p><p id="er" role="alert" hidden></p><button class="b" id="s">Send</button></form>
  <div id="ok" role="status" hidden><div class="big">${FACE}</div><h2>Thank you!</h2><p>We read every idea before we change anything.</p><button class="b" id="again">Write another one</button></div></section>`;
  document.body.append(el);
  let k = 0;
  const page = () => document.title.split(' | ')[0], pick = i => { k = i; $('ql').textContent = KINDS[i][1]; R.querySelectorAll('.ks button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); };
  const err = m => { $('er').hidden = !m; $('er').textContent = m; };
  const fresh = () => { $('ok').hidden = true; $('f').hidden = false; };
  const seen = () => { $('tip').hidden = true; try { localStorage.setItem('tl_posty', 1); } catch (_) {} };
  const open = () => { seen(); fresh(); err(''); $('pg').textContent = 'We also get the page you are on: ' + page() + '.'; $('box').hidden = false; $('fab').hidden = true; $('t').focus({ preventScroll: true }); };
  const close = () => { $('box').hidden = true; $('fab').hidden = false; $('fab').focus({ preventScroll: true }); };
  pick(0);
  R.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'fab') open(); else if (b.id === 'x') close(); else if (b.id === 'again') { fresh(); $('t').focus(); } else if (b.dataset.k) pick(+b.dataset.k); });
  R.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('box').hidden) { e.stopPropagation(); close(); } });
  $('f').addEventListener('submit', async e => {
    e.preventDefault(); const text = $('t').value.trim(); if (text.length < 3) { err('Write your idea first.'); return $('t').focus(); }
    err(''); $('s').disabled = true; $('s').textContent = 'Sending…';
    const d = new URLSearchParams({ [FORM.kind]: KINDS[k][0], [FORM.text]: text, [FORM.page]: page() + (location.hash ? ' (' + location.hash + ')' : ''), [FORM.name]: $('n').value.trim() });
    try { if (FORM.url) await fetch(FORM.url, { method: 'POST', mode: 'no-cors', credentials: 'omit', body: d, signal: AbortSignal.timeout?.(20000) }); $('t').value = ''; $('f').hidden = true; $('ok').hidden = false; $('again').focus({ preventScroll: true }); }
    catch (_) { err('It was not sent. Check the internet and press Send again.'); }
    $('s').disabled = false; $('s').textContent = 'Send';
  });
  let was; try { was = localStorage.getItem('tl_posty'); } catch (_) {}
  if (!was) setTimeout(() => { if ($('box').hidden) { $('tip').hidden = false; setTimeout(() => $('tip').hidden = true, 7000); } }, 2500);
  }
}
