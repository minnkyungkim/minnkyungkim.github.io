const root=document.documentElement;
const theme=document.getElementById('themeToggle');
function syncTheme(){const dark=root.dataset.theme==='dark';theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.querySelector('.theme-glyph').textContent=dark?'☀':'☾';document.querySelector('meta[name="theme-color"]').content=dark?'#182d2b':'#f8f7f2';}
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('nm-theme',root.dataset.theme)}catch(e){}syncTheme()});syncTheme();
const menu=document.getElementById('menuToggle'), nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open')){closeMenu()}else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-18% 0px -60% 0px'}); ['research','projects','about'].forEach(id=>io.observe(document.getElementById(id)));}
