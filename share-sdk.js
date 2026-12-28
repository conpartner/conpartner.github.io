/*! share-sdk.js · 상상 스튜디오 · 카카오톡·네이버·LINE 공유 · window.SS_KAKAO_JS_KEY */
(function(w,d){"use strict";if(w.SSShare)return;
var DK="d8f18564fed884e866151c36df37dc73",KS="https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js",OI="https://conpartner.github.io/og-sangsang-2026.png";
var Q=q=>d.querySelector(q),E=encodeURIComponent,T=s=>(s||"").trim(),H=s=>String(s).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";"),U=u=>{try{return new URL(u,location.href).href}catch(e){return u}},M=q=>T((Q(q)||{}).content),
D=()=>{var c=Q('link[rel=canonical]'),t=T(d.title),s=M('meta[name=description]')||M('meta[property="og:description"]');return{u:U(c?c.href:location.href.split("#")[0]),t:t,x:t,d:s,i:U(M('meta[property="og:image"]')||OI)}},
nU=(u,t)=>"https://share.naver.com/web/shareView?url="+E(u)+"&title="+E(t),lU=(u,t)=>"https://social-plugins.line.me/lineit/share?url="+E(u)+"&text="+E(t),K=()=>w.SS_KAKAO_JS_KEY==null?DK:T(w.SS_KAKAO_JS_KEY);
var CSS=".ss{max-width:460px;margin:22px auto 0;text-align:center;user-select:none;-webkit-user-select:none}.ss *{box-sizing:border-box}.ss-r{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ss-b{display:flex;align-items:center;justify-content:center;gap:6px;min-height:50px;padding:8px 4px;border:0;border-radius:14px;font:inherit;font-size:min(16px,4.5vw);font-weight:800;text-decoration:none;cursor:pointer;white-space:nowrap}.ss-i{width:19px;height:19px;flex:0 0 auto;fill:currentColor}.ss-k{background:#FEE500;color:#191600}.ss-n{background:#03C75A;color:#fff}.ss-l{background:#06C755;color:#fff}.ss-x{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;max-width:min(360px,100vw - 120px);padding:10px 16px;border-radius:14px;background:#1c2d46;color:#fff;font-size:15px;font-weight:700;text-align:center;opacity:0;pointer-events:none;user-select:none}.ss-x.on{opacity:1}";
function css(){if(!d.getElementById("sss-css")){var s=d.createElement("style");s.id="sss-css";s.textContent=CSS;d.head.appendChild(s)}}
var B="M12 4C7 4 3 7.6 3 11.9c0 2.5 1.5 4.7 3.9 6.1L6 21l3.4-2c.8.2 1.7.3 2.6.3 5 0 9-3.5 9-7.8S17 4 12 4z",I={k:'<path d="'+B+'"/>',n:'<path d="M4.5 4.5h4.7l5.6 8.1V4.5h4.7v15h-4.7l-5.6-8.1v8.1H4.5z"/>',l:'<path fill-rule="evenodd" d="'+B+'M9.8 8h2v4.7h2.9v1.9H9.8z"/>'};
var tT;
function toast(m){var t=d.getElementById("sss-to")||d.body.appendChild(Object.assign(d.createElement("div"),{id:"sss-to",className:"ss-x",role:"status"}));t.textContent=m;t.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("on"),2800)}
function cp(t,m){var c=navigator.clipboard,F=()=>toast("복사가 안 됐어요."),ok=()=>toast(m);c&&c.writeText?c.writeText(t).then(ok,F):F()}
var kP;
function lk(cb){var k=w.Kakao;if(k&&k.Share&&k.isInitialized&&k.isInitialized())return cb(1);if(kP===0)return cb(0);
if(!kP){kP=new Promise(r=>{var s=d.createElement("script");s.src=KS;s.async=1;s.onload=()=>{try{if(w.Kakao&&w.Kakao.Share){if(!w.Kakao.isInitialized||!w.Kakao.isInitialized())w.Kakao.init(K());r(1)}else{r(0);kP=0}}catch(e){r(0);kP=0}};s.onerror=()=>{r(0);kP=0};d.head.appendChild(s);setTimeout(()=>{r(0);kP=0},7000)})}
kP.then(ok=>cb(ok))}
function fk(o){var m="링크를 복사했어요. 카카오톡에 붙여넣어 보내 주세요.";try{if(navigator.share)return navigator.share({title:o.t,text:o.x,url:o.u}).then(()=>{},e=>{if(!e||e.name!="AbortError")cp(o.u,m)})}catch(e){}cp(o.u,m)}
function sk(o){if(!K())return fk(o);lk(ok=>{if(!ok)return fk(o);try{w.Kakao.Share.sendDefault({objectType:"feed",content:{title:o.t,description:o.d,imageUrl:o.i,link:{mobileWebUrl:o.u,webUrl:o.u}},buttons:[{title:o.b,link:{mobileWebUrl:o.u,webUrl:o.u}}]})}catch(e){fk(o)}})}
var bt=(c,tag,lab,ic,ex)=>'<'+tag+(ex?' href="'+ex+'" target="_blank" rel="noopener"':' type="button"')+' class="ss-b ss-'+c[0]+'" data-ss="'+c+'"><svg class="ss-i" viewBox="0 0 24 24">'+ic+'</svg>'+lab+'</'+tag+'>';
function renderShareBar(c,o){var el=typeof c=="string"?Q(c):c;if(!el)return null;o=o||{};var ds=el.dataset,b=D(),g={u:U(o.url||ds.url||b.u),t:o.title||ds.title||b.t,d:o.desc||ds.desc||b.d,i:U(o.image||ds.image||b.i)};
g.x=o.text||ds.text||g.t;g.b=o.button||ds.button||"보러 가기";css();
el.innerHTML='<div class="ss" role="group" aria-label="공유하기"><div class="ss-r">'+bt("kakao","button","카카오톡",I.k)+bt("naver","a","네이버",I.n,H(nU(g.u,g.t)))+bt("line","a","LINE",I.l,H(lU(g.u,g.x)))+'</div></div>';
var bar=el.querySelector(".ss");
bar.addEventListener("click",ev=>{var x=ev.target.closest("[data-ss]");if(x&&x.getAttribute("data-ss")=="kakao"){ev.preventDefault();sk(g)}});
if(K())lk(()=>{});return bar}
w.SSShare={renderShareBar,mount:()=>d.querySelectorAll("[data-share-bar]").forEach(el=>{el.firstChild||renderShareBar(el)}),naverUrl:nU,lineUrl:lU,toast};
d.readyState=="loading"?d.addEventListener("DOMContentLoaded",()=>{css();w.SSShare.mount()}):(css(),w.SSShare.mount());
})(window,document);
