// © 2026 SP Data Consultancy Ltd. Studio look: the stage, drawn as a web page whose picture depends only on the time.
// window.seek(t) puts everything where it should be at t seconds, so every frame is exact and any part can be redrawn.
const fs = require('fs'), path = require('path');
const C = { navy: '#14284B', purple: '#7B3FC4', soft: '#4a5872', green: '#2f7a1f', amber: '#a15c00', red: '#b3261e', black: '#1c2733' };
const SHAPES = {
  green: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="${C.green}"/></svg>`,
  amber: `<svg viewBox="0 0 24 24"><path d="M12 3 22 21H2z" fill="${C.amber}"/></svg>`,
  red: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" fill="${C.red}"/></svg>`,
  black: `<svg viewBox="0 0 24 24"><path d="M12 1.500 22.500 12 12 22.500 1.500 12z" fill="${C.black}"/></svg>`,
  tick: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.purple}"/><path d="M6.500 12.500l3.700 3.700 7.300-8" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mark = (k) => /^\d+$/.test(k) ? `<b class="num">${k}</b>` : SHAPES[k] || '';

function html(plan, fmt) {
  const tall = fmt === 'tall', W = tall ? 1080 : 1920, H = tall ? 1920 : 1080;
  const icon = 'data:image/png;base64,' + fs.readFileSync(plan.icon).toString('base64');
  const imgs = Object.fromEntries(Object.entries(plan.states).map(([k, s]) => [k, 'file://' + s.file]));
  const scenes = plan.scenes.map((s, i) => {
    if (s.graphic) return `<section class="sc" id="s${i}">${typeof s.graphic === 'function' ? s.graphic({ tall, img: (n) => imgs[n], states: plan.states, shapes: SHAPES, C, icon }) : s.graphic}</section>`;
    const items = (s.items || []).map((it) => `<li data-l="${it.l || 0}" data-d="${it.d || 0}" data-a="up"><i>${mark(it.icon || 'tick')}</i><span>${esc(it.text)}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span></li>`).join('');
    return `<section class="sc dev" id="s${i}"><div class="panel"><div class="kick" data-l="0" data-a="fade">${esc(s.kicker || '')}</div><h2 data-l="0" data-a="up">${esc(s.title)}</h2>${tall ? '' : `<ul>${items}</ul>`}</div></section>`;
  }).join('');
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif;color:${C.navy};background:radial-gradient(${W}px ${H}px at 12% 6%,#fff 0%,#f6f3fc 48%,#e9e4f7 100%);position:relative}
.blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.5}
.logo{position:absolute;z-index:20;left:${tall ? 0 : 90}px;${tall ? 'right:0;justify-content:center;' : ''}top:${tall ? 128 : 64}px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:${tall ? 38 : 34}px;letter-spacing:-.02em}
.logo img{width:${tall ? 50 : 46}px;height:${tall ? 50 : 46}px}.logo b{color:${C.purple}}
.url{position:absolute;z-index:20;left:90px;bottom:58px;font-weight:700;font-size:30px;color:${C.purple};${tall ? 'display:none' : ''}}
.pill{position:absolute;z-index:30;display:flex;align-items:center;background:#fff7e0;color:#6f5200;border:2px solid #f0d27a;border-radius:999px;font-weight:700;white-space:nowrap;
 ${tall ? 'left:50%;transform:translateX(-50%);top:1262px;font-size:25px;padding:9px 24px' : 'right:80px;bottom:46px;font-size:24px;padding:9px 24px'}}
.sc{position:absolute;inset:0;opacity:0;z-index:5}
.panel{position:absolute;${tall ? 'left:60px;right:60px;top:200px;text-align:center' : 'left:90px;top:236px;width:560px'}}
.kick{font-weight:700;color:${C.purple};font-size:${tall ? 32 : 27}px;letter-spacing:.02em}
h2{font-weight:800;letter-spacing:-.025em;line-height:1.08;text-wrap:balance;font-size:${tall ? 62 : 64}px;margin-top:${tall ? 6 : 12}px}
.panel ul{list-style:none;margin-top:40px}.panel li{display:flex;gap:20px;align-items:flex-start;font-size:33px;font-weight:650;line-height:1.25;margin-top:26px}
.panel li i{flex:0 0 42px;height:42px}.panel li small{display:block;font-size:25px;font-weight:500;color:${C.soft};margin-top:4px}
.num{display:flex;width:42px;height:42px;border-radius:50%;background:${C.navy};color:#fff;font:700 24px Inter;align-items:center;justify-content:center;font-style:normal}
#win{position:absolute;z-index:8;overflow:hidden;background:#f4f5f8;border:${tall ? 8 : 10}px solid ${C.navy};box-shadow:0 34px 80px rgba(20,40,75,.30);opacity:0}
#win .pg{position:absolute;left:0;top:0;transform-origin:0 0}#win img{position:absolute;left:0;top:0;opacity:0}
#spot{position:absolute;border-radius:10px;box-shadow:0 0 0 4000px rgba(16,28,56,.46);outline:3px solid ${C.purple};outline-offset:0;opacity:0}
#tap{position:absolute;width:0;height:0;z-index:4}#tap i{position:absolute;left:-26px;top:-26px;width:52px;height:52px;border-radius:50%;background:rgba(123,63,196,.55);border:4px solid #fff;box-shadow:0 4px 16px rgba(0,0,0,.35);opacity:0}
#tap u{position:absolute;left:-26px;top:-26px;width:52px;height:52px;border-radius:50%;border:5px solid ${C.purple};opacity:0}
#cap{position:absolute;z-index:25;left:70px;right:70px;top:1326px;height:200px;display:${tall ? 'flex' : 'none'};align-items:center;justify-content:center}
#cap span{background:#fff;border-radius:26px;padding:20px 34px;font-weight:800;font-size:50px;line-height:1.18;text-align:center;text-wrap:balance;letter-spacing:-.015em;box-shadow:0 12px 34px rgba(20,40,75,.16);max-width:940px}
.center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;${tall ? 'padding:200px 60px 640px' : 'padding:110px 120px'}}
.big{font-weight:800;letter-spacing:-.03em;line-height:1.05;font-size:${tall ? 88 : 104}px}.lead{font-size:${tall ? 42 : 44}px;font-weight:600;color:${C.soft};line-height:1.3;margin-top:26px}
.card{background:#fff;border-radius:28px;box-shadow:0 24px 70px rgba(20,40,75,.2);text-align:left}
.paper{background:#fff;border-radius:14px;box-shadow:0 30px 80px rgba(20,40,75,.28);overflow:hidden;position:relative}.paper img{position:absolute}
.chip{display:inline-flex;align-items:center;gap:16px;background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(20,40,75,.13);font-weight:700}
${plan.css || ''}</style></head><body>
<div class="blob" style="width:${W * .5}px;height:${W * .5}px;left:${W * .62}px;top:${-W * .16}px;background:#e5d7fb"></div><div class="blob" style="width:${W * .42}px;height:${W * .42}px;left:${-W * .14}px;top:${H * .68}px;background:#d6def5"></div>
<div class="logo"><img src="${icon}"><span>AI <b>Safe</b>Keep</span></div><div class="url">aisafekeep.com</div>
${scenes}
<div id="win"><div class="pg">${Object.entries(imgs).map(([k, f]) => `<img data-s="${k}" src="${f}" width="${plan.states[k].w}">`).join('')}<div id="spot"></div><div id="tap"><u></u><i></i></div></div></div>
<div class="pill" id="pill">Example screen with demo data for an invented business</div><div id="cap"><span></span></div>
<script>
const P=${JSON.stringify({ scenes: plan.scenes.map((s) => ({ t0: s.t0, t1: s.t1, dev: !s.graphic, demo: s.demo !== false, lines: s.lines.map((l) => ({ t0: l.t0, t1: l.t1 })) })), cams: plan.cams, shows: plan.shows, taps: plan.taps, caps: plan.caps, states: Object.fromEntries(Object.entries(plan.states).map(([k, s]) => [k, { w: s.w, h: s.h, held: s.held }])) })};
const TALL=${tall};const $=(s)=>document.querySelector(s);const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const io=(x)=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};const out=(x)=>1-Math.pow(1-cl(x),3);const mix=(a,b,k)=>a+(b-a)*k;
const AREA=TALL?{cx:540,cy:804,w:960,h:860}:{cx:1275,cy:512,w:1130,h:850};
// Where the window sits, how big the page is drawn in it, and which point of the page is in the middle.
function pose(c){const st=P.states[c.s],phone=st.w<600;let S,w,h;const b=c.b;
 if(!b){ if(phone){S=TALL?1.62:1.12;w=st.w*S;h=TALL?AREA.h:Math.min(AREA.h,844*S);}else{w=AREA.w;S=w/st.w;h=Math.min(AREA.h,900*S);} }
 else{const mx=phone?(TALL?2.4:2.2):(TALL?1.75:1.7);S=Math.min(mx,AREA.w*.93/b.w,AREA.h*.86/b.h);S=Math.max(S,phone?(TALL?1.45:1.25):AREA.w/st.w);w=Math.min(AREA.w,st.w*S);h=phone?Math.min(AREA.h,Math.max(740,b.h*S+240)):Math.min(AREA.h,Math.max(TALL?700:760,b.h*S+200));}
 h=Math.min(h,(st.h-(st.top||0))*S);
 let vx=b?b.x+b.w/2:st.w/2, vy=b?b.y+b.h/2+(TALL?0:c.dy||0):(c.y||0)+h/S/2;
 if(b&&b.h*S>h-24)vy=b.y-14+h/S/2;   // taller than the window: start at its top
 vx=cl(vx,w/S/2,Math.max(w/S/2,st.w-w/S/2));vy=cl(vy,(c.top||0)+h/S/2,Math.max((c.top||0)+h/S/2,st.h-h/S/2));
 return{x:AREA.cx-w/2,y:AREA.cy-h/2,w,h,S,vx,vy,r:phone&&!b?46:24}}
const poses=P.cams.map(pose);const DUR=.75;
function camera(t){let i=0;while(i+1<P.cams.length&&P.cams[i+1].t<=t)i++;let p=poses[i];const c=P.cams[i];if(i>0&&!c.cut){const k=io((t-c.t)/DUR);if(k<1){const o=poses[i-1],q=P.cams[i-1].s===c.s&&!c.jump?o:{...o,vx:p.vx,vy:p.vy,S:p.S*.93};p=Object.fromEntries(Object.keys(p).map(n=>[n,mix(q[n],p[n],k)]));}}return p}
const els=[...document.querySelectorAll('.sc')].map((e)=>[...e.querySelectorAll('[data-a]')]);
els.flat().filter(e=>e.dataset.a==='type').forEach(e=>{e.dataset.full=e.textContent});
window.visible=function(t){const p=camera(t);let s=null;for(const x of P.shows)if(x.t<=t)s=x.s;return{s,x0:p.vx-p.w/p.S/2,y0:p.vy-p.h/p.S/2,x1:p.vx+p.w/p.S/2,y1:p.vy+p.h/p.S/2}};
window.seek=function(t){
 let dev=0,demo=0;
 P.scenes.forEach((s,i)=>{const e=$('#s'+i);const a=i?io((t-s.t0)/.35):1,b=i<P.scenes.length-1?1-io((t-s.t1)/.3):1;const o=Math.min(a,b);e.style.opacity=o;e.style.visibility=o>0?'visible':'hidden';if(s.dev)dev=Math.max(dev,o);if(s.demo)demo=Math.max(demo,o);
  if(o<=0)return;for(const x of els[i]){const l=s.lines[+x.dataset.l]||s.lines[0];const k0=t-(l.t0+(+x.dataset.d||0));const k=out(k0/(+x.dataset.k||.45));const a=x.dataset.a;
   if(a==='type'){const n=Math.round(cl(k0/(+x.dataset.k||2))*x.dataset.full.length);x.innerHTML='';x.append(x.dataset.full.slice(0,n));const r=document.createElement('span');r.style.opacity=0;r.textContent=x.dataset.full.slice(n);x.append(r);continue}
   const until=x.dataset.u!==undefined?1-out((t-s.lines[+x.dataset.u].t0)/.3):1;x.style.opacity=Math.min(k,until);
   x.style.transform=a==='up'?'translateY('+(1-k)*28+'px)':a==='pop'?'scale('+mix(.86,1,k)+')':a==='paper'?'translateY('+(1-k)*90+'px) rotate('+mix(-5,-1.2,k)+'deg) scale('+(1+Math.max(0,k0)*.006)+')':a==='left'?'translateX('+(1-k)*-40+'px)':'none';}});
 const w=$('#win');w.style.opacity=dev;$('#pill').style.opacity=demo;$('.url').style.opacity=demo;w.style.visibility=dev>0?'visible':'hidden';
 if(dev>0){const p=camera(t),B=TALL?8:10;Object.assign(w.style,{left:p.x-B+'px',top:p.y-B+'px',width:p.w+2*B+'px',height:p.h+2*B+'px',borderRadius:p.r+'px'});
  w.firstChild.style.transform='translate('+(p.w/2-p.vx*p.S)+'px,'+(p.h/2-p.vy*p.S)+'px) scale('+p.S+')';
  let i=-1;P.shows.forEach((x,n)=>{if(x.t<=t)i=n});document.querySelectorAll('#win img').forEach(m=>{const n=m.dataset.s;m.style.opacity=0;m.style.zIndex=0;m.style.transform='none';if(i>=0&&P.shows[i].s===n){m.style.opacity=P.shows[i].cut?1:cl((t-P.shows[i].t)/.25);m.style.zIndex=2}else if(i>0&&P.shows[i-1].s===n&&t-P.shows[i].t<.3){m.style.opacity=1;m.style.zIndex=1;const o=camera(P.shows[i].t-.001),q=o.S/p.S;m.style.transformOrigin='0 0';m.style.transform='translate('+(p.vx-o.vx*q)+'px,'+(p.vy-o.vy*q)+'px) scale('+q+')'}});
  let ci=0;while(ci+1<P.cams.length&&P.cams[ci+1].t<=t)ci++;const c=P.cams[ci],sp=$('#spot');const next=P.cams[ci+1];
  if(c.b&&c.spot!==false){const pad=7;Object.assign(sp.style,{left:c.b.x-pad+'px',top:c.b.y-pad+'px',width:c.b.w+2*pad+'px',height:c.b.h+2*pad+'px',zIndex:3,outlineWidth:3/p.S+'px'});sp.style.opacity=Math.min(cl((t-c.t-.35)/.35),next?cl((next.t-t)/.2):1)}else sp.style.opacity=0;
  const T=P.taps.find(x=>t>x.t-.55&&t<x.t+.55&&!(i>=0&&P.shows[i].t>x.t&&P.shows[i].t<=t&&!P.shows[i].cut&&!P.shows[i].keep)),q=$('#tap');if(T){q.style.left=T.x+'px';q.style.top=T.y+'px';q.style.transform='scale('+(TALL?1.25:1)/p.S+')';const pre=out((t-T.t+.55)/.4),po=(t-T.t)/.5;q.lastChild.style.opacity=t<T.t?pre:1-cl(po);q.lastChild.style.transform='scale('+(t<T.t?mix(1.7,1,pre):mix(.8,1,cl(po)))+')';q.firstChild.style.opacity=t<T.t?0:1-cl(po);q.firstChild.style.transform='scale('+(1+cl(po)*1.4)+')'}else{q.firstChild.style.opacity=0;q.lastChild.style.opacity=0}}
 if(TALL){const c=P.caps.find(x=>t>=x.t0&&t<x.t1);const e=$('#cap span');e.style.visibility=c?'visible':'hidden';if(c&&e.textContent!==c.text){e.style.width='';e.textContent=c.text;const g=document.createRange();g.selectNodeContents(e);e.style.width=Math.ceil(g.getBoundingClientRect().width)+72+'px'}}
};
window.ready=Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode().catch(()=>console.log('image failed',i.src)))]);
</script></body></html>`;
}
module.exports = { html, SHAPES, C, esc };
