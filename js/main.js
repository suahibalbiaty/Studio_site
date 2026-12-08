(function(){
var S=window.SITE,d=document,h=d.documentElement,$=function(s){return d.querySelector(s)},$$=function(s){return Array.prototype.slice.call(d.querySelectorAll(s))};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var lang=get('lang')==='ar'?'ar':'en',theme=get('theme')==='light'?'light':'dark',ups=[];
function T(){return S.t[lang]}
/* Build static-structure components once */
var sk=$('#skills');for(var i=0;i<4;i++){(function(i){var li=el('li','rv');sk.appendChild(li);ups.push(function(){li.textContent=T().skills[i]})})(i)}
var tg=$('#teamGrid');
S.team.forEach(function(m){
 var c=el('article','card rv');c.style.setProperty('--a',m.accent);
 var f=el('div','frame'),im=new Image();im.src=m.img;im.width=640;im.height=640;im.loading='lazy';im.decoding='async';f.appendChild(im);
 var b=el('div','cbody'),rl=el('p','real'),px=el('h3','px',m.en),ar=el('p','arname',m.ar),al=el('p','alias','('+m.alias+')'),nt=el('p','note');
 ar.lang='ar';ar.dir='rtl';al.dir='ltr';
 b.appendChild(rl);b.appendChild(px);b.appendChild(ar);b.appendChild(al);b.appendChild(nt);c.appendChild(f);c.appendChild(b);tg.appendChild(c);
 ups.push(function(){im.alt=T().portrait.replace('{n}',m.en);rl.textContent=T().real+': '+m.real;nt.textContent=m.note[lang]});
});
var gg=$('#gameGrid');
S.games.forEach(function(g){
 var c=el('article','game rv');c.tabIndex=0;
 var fig=el('div','shot'),im=new Image();im.src=g.img;im.width=1280;im.height=720;im.loading='lazy';im.decoding='async';
 var st=el('span','badge'),cp=el('span','cap');fig.appendChild(im);fig.appendChild(st);fig.appendChild(cp);
 var b=el('div','gbody'),tags=el('ul','tags'),ti=el('h3','',g.title),wt=el('p','wt'),tl=el('p','tag'),ds=el('p','',null);
 b.appendChild(tags);b.appendChild(ti);b.appendChild(wt);b.appendChild(tl);b.appendChild(ds);c.appendChild(fig);c.appendChild(b);gg.appendChild(c);
 ups.push(function(){var t=T();im.alt=g.title+' — '+t.concept;st.textContent=t.up;cp.textContent=t.concept;wt.textContent=t.wt;tl.textContent=g.tagline[lang];ds.textContent=g.desc[lang];
  tags.textContent='';g.tags[lang].forEach(function(x){tags.appendChild(el('li','',x))})});
});
var cl=$('#contactList');
S.contact.forEach(function(x){
 var li=el('li','rv'),k=el('span','k'),v=x.url?el('a','v'):el('span','v soon');
 if(x.url){v.href=x.url;v.rel='noopener';if(/^https?:/.test(x.url))v.target='_blank'}
 li.appendChild(k);li.appendChild(v);cl.appendChild(li);
 ups.push(function(){k.textContent=x.k[lang];v.textContent=x.url?x.url.replace(/^(mailto:|https?:\/\/)/,''):T().soon});
});
function render(){
 var t=T();h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';h.dataset.theme=theme;
 $$('[data-i18n]').forEach(function(e){e.textContent=t[e.dataset.i18n]});
 ups.forEach(function(f){f()});
 var name=S.studio.name||t.brand,br=$('#brand');br.textContent='';
 if(S.studio.logo){var l=new Image();l.src=S.studio.logo;l.alt='';l.height=28;br.appendChild(l)}
 br.appendChild(d.createTextNode(name));$('#fBrand').textContent=name;
 $$('.lang-btn').forEach(function(b){b.textContent=t.lang;b.lang=lang==='ar'?'en':'ar'});
 $$('.theme-btn').forEach(function(b){b.textContent=theme==='dark'?t.toLight:t.toDark});
 $('#copy').textContent='© '+new Date().getFullYear()+' · '+name+' · '+t.rights;
 d.title=name;
}
$$('.lang-btn').forEach(function(b){b.onclick=function(){lang=lang==='ar'?'en':'ar';set('lang',lang);render()}});
$$('.theme-btn').forEach(function(b){b.onclick=function(){theme=theme==='dark'?'light':'dark';set('theme',theme);render()}});
var m=$('#menu'),nav=$('#nav');
function closeMenu(){nav.classList.remove('open');m.setAttribute('aria-expanded','false')}
m.onclick=function(){var o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(function(a){a.addEventListener('click',closeMenu)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
render();
/* Scroll reveal: team cards together on wide screens, one by one on mobile */
var wide=matchMedia('(min-width:760px)').matches;
function show(e){e.classList.add('in')}
if(!('IntersectionObserver' in window)){$$('.rv,.team-grid').forEach(show)}
else{
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});
 $$('.panel,h2,.big,.intro,.game,.contact li,.skills li').forEach(function(e){e.classList.add('rv')});
 $$('.rv').forEach(function(e){if(e.classList.contains('card')){if(!wide)io.observe(e)}else io.observe(e)});
 if(wide)io.observe(tg);
}
})();
