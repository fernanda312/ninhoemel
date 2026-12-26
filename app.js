
function carrinho(){try{return JSON.parse(localStorage.ninho_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.ninho_cart=JSON.stringify(c);atualizarCount();}
function atualizarCount(){let n=carrinho().reduce((a,i)=>a+i.qtd,0);document.querySelectorAll('#encCount').forEach(e=>e.textContent=n>0?' ('+n+')':'');let b=document.getElementById('loginBtn');if(b&&logado())b.textContent='A minha conta';}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';a.className='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');setTimeout(()=>a.classList.remove('show'),2600);}
function adicionar(id){let p=PRODUTOS.find(x=>x.id===id);let c=carrinho();let i=c.find(x=>x.id===id);if(i)i.qtd++;else c.push({id:id,nome:p.nome,preco:p.preco,qtd:1});guardar(c);aviso(p.nome+' adicionado à encomenda.');}
document.addEventListener('DOMContentLoaded',function(){
 atualizarCount();
 let menu=document.getElementById('menu');
 function abrirMenu(){if(!menu)return;menu.classList.add('open');document.body.style.overflow='hidden';document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','true'));}
 function fecharMenu(){if(!menu)return;menu.classList.remove('open');document.body.style.overflow='';document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'));}
 document.querySelectorAll('[data-menu]').forEach(b=>{b.setAttribute('aria-expanded','false');b.onclick=abrirMenu;});
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=fecharMenu);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')fecharMenu();});
 document.querySelectorAll('.menu-links a').forEach(a=>{
  a.addEventListener('mouseenter',()=>{let im=document.getElementById('menuImg');if(im&&a.dataset.img&&!im.src.endsWith(a.dataset.img)){im.style.opacity=0;setTimeout(()=>{im.src=a.dataset.img;im.style.opacity=1;},200);}});
  a.addEventListener('click',fecharMenu);});
 /* filtros: menu, navegacao e categorias filtram a loja de verdade */
 document.querySelectorAll('[data-f]').forEach(a=>a.addEventListener('click',()=>{
  if(window.aplicarFiltro)aplicarFiltro(a.dataset.f);
  else try{sessionStorage.ninho_filtro=a.dataset.f;}catch(e){}}));
 /* cabecalho ganha sombra ao descer */
 let hd=document.querySelector('header');
 addEventListener('scroll',()=>{if(hd)hd.classList.toggle('scrolled',scrollY>10);},{passive:true});
 /* revelacoes ao entrar no ecra */
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
});

/* ninho3: progresso, parallax suave sem zoom, troca de filtro animada */
document.addEventListener('DOMContentLoaded',function(){
 let bar=document.createElement('div');bar.id='progresso';document.body.appendChild(bar);
 let heroImg=document.querySelector('.hero img'),splitImg=document.querySelector('.split .ph img');
 function onScroll(){let h=document.documentElement;let max=h.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';
  if(heroImg&&scrollY<innerHeight)heroImg.style.translate='0 '+(scrollY*.18)+'px';
  if(splitImg){let r=splitImg.parentElement.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)splitImg.style.translate='0 '+((r.top-innerHeight/2)*-.04)+'px';}}
 addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();
 let orig=window.aplicarFiltro;
 if(orig){window.aplicarFiltro=function(f){let g=document.getElementById('grid');if(!g){orig(f);return;}g.classList.add('trocando');setTimeout(()=>{orig(f);g.classList.remove('trocando');},300);};}
});
