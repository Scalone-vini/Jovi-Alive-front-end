
var D = [
  {
    step:"Tela 1 / 8 · Splash",
    title:"Abertura — JOVI Alive",
    desc:"Deixe a splash aparecer, olhe para a banca por 2 segundos e comece a falar. Não toque ainda. O silêncio cria expectativa.",
    script:'"Imagina: você está com seus amigos, o momento perfeito acontece — e quando aperta o botão, já passou. A JOVI Alive foi feita pra isso nunca mais acontecer."'
  },
  {
    step:"Tela 2 / 8 · Onboarding (NOVO)",
    title:"Educando o usuário",
    desc:"Nova tela de onboarding que explica o ReplayLens em 3 slides. O usuário pode pular — isso respeita quem já conhece o app.",
    script:'"Sprint 2 traz um onboarding para que nenhum usuário fique perdido. 3 slides diretos, com botão de pular para quem já sabe o que quer."'
  },
  {
    step:"Tela 3 / 8 · Viewfinder",
    title:"Câmera em modo Alive",
    desc:"Aponte para o badge laranja 'ALIVE · 5s'. Explique que o buffer já está rodando silenciosamente — o usuário não precisa fazer nada.",
    script:'"Esse badge mostra que o ReplayLens está ativo. A câmera já está guardando os últimos 5 segundos em memória. O usuário vive o momento — a câmera trabalha por ele."'
  },
  {
    step:"Tela 4 / 8 · Frame Selector",
    title:"FrameAI — melhor frame pré-selecionado",
    desc:"Destaque o thumbnail com borda dourada. A IA analisou enquadramento, nitidez, expressão e iluminação em menos de 500ms.",
    script:'"Após o disparo, o FrameAI marcou o melhor frame com borda dourada. O usuário confirma com um toque — ou arrasta para escolher outro. Controle sempre com ele."'
  },
  {
    step:"Tela 5 / 8 · FrameAI Loading",
    title:"Processamento 100% on-device",
    desc:"Mostre o spinner e os 4 critérios de análise. Reforce: tudo roda no próprio dispositivo, sem internet, sem upload.",
    script:'"O FrameAI usa Google ML Kit e Camera2 API — processamento 100% no dispositivo. Sem internet, sem imagem enviada pra fora. Privacidade garantida por design."'
  },
  {
    step:"Tela 6 / 8 · Resultado",
    title:"A foto que jamais seria capturada",
    desc:"Tela de fechamento da captura. Mostre o badge FrameAI com pontuação. Diga a frase final com pausa e confiança.",
    script:'"E aqui está. Capturada 3 segundos antes do disparo, frame escolhido pela IA com 94 pontos. Isso é a JOVI Alive — a câmera que captura o que você sentiu."'
  },
  {
    step:"Tela 7 / 8 · Galeria (NOVA)",
    title:"Galeria de Momentos",
    desc:"Nova tela da Sprint 2. Grade visual com destaque para a última foto. Filtros por categoria e badge de pontuação FrameAI em cada imagem.",
    script:'"A galeria foi redesenhada na Sprint 2. Cada foto capturada com modo Alive tem seu score FrameAI visível — o usuário pode ver a qualidade de cada momento."'
  },
  {
    step:"Tela 8 / 8 · Perfil (NOVA)",
    title:"Perfil do usuário",
    desc:"Nova tela da Sprint 2. Estatísticas pessoais: total de momentos, score médio e quantas fotos usaram o modo Alive.",
    script:'"O perfil fecha a experiência: o usuário vê o impacto do JOVI Alive nos seus momentos. 142 fotos, score médio de 91.3 — dados reais, privados, 100% no dispositivo."'
  }
];

var screens = [
  document.getElementById('sc0'),
  document.getElementById('sc_onboard'),
  document.getElementById('sc1'),
  document.getElementById('sc2'),
  document.getElementById('sc3'),
  document.getElementById('sc4'),
  document.getElementById('sc_gallery'),
  document.getElementById('sc_profile')
];

var cur = 0;

function go(i){
  screens.forEach(function(s){ s.classList.remove('active'); });
  screens[i].classList.add('active');
  document.querySelectorAll('.dot').forEach(function(d,idx){
    d.classList.toggle('on', idx===i);
  });
  cur = i;
  var d = D[i];
  document.getElementById('ps').textContent  = d.step;
  document.getElementById('pt').textContent  = d.title;
  document.getElementById('pd').textContent  = d.desc;
  document.getElementById('psc').textContent = d.script;
}

function next(){ if(cur < screens.length-1) go(cur+1); }
function prev(){ if(cur > 0) go(cur-1); }

function selFrame(el){
  document.querySelectorAll('.fthumb').forEach(function(t){
    t.classList.remove('sel');
    var c = t.querySelector('.ck');
    if(c) c.remove();
  });
  el.classList.add('sel');
  var ck = document.createElement('div');
  ck.className='ck'; ck.textContent='✓';
  el.appendChild(ck);
}

function showPage(id){
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  document.querySelectorAll('.pnav-tab').forEach(function(t){ t.classList.remove('active'); });
  document.getElementById('page-'+id).classList.add('active');
  event.target.classList.add('active');
}

document.addEventListener('keydown', function(e){
  if(e.key==='ArrowRight') next();
  if(e.key==='ArrowLeft')  prev();
});

const screenIds = [
  'sc0',
  'sc_onboard',
  'sc1',
  'sc2',
  'sc3',
  'sc4',
  'sc_gallery',
  'sc_profile'
];

let current = 0;

function updateDots(index) {
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('on', i === index);
  });
}

function go(index) {
  if (index < 0 || index >= screenIds.length) return;

  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  const nextScreen = document.getElementById(screenIds[index]);
  if (nextScreen) {
    requestAnimationFrame(() => {
      nextScreen.classList.add('active');
    });
  }

  current = index;
  updateDots(index);

  if (typeof updatePanel === 'function') {
    try { updatePanel(index); } catch (e) {}
  }
}

function next() {
  go((current + 1) % screenIds.length);
}

function prev() {
  go((current - 1 + screenIds.length) % screenIds.length);
}

function showPage(pageName) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  const page = document.getElementById('page-' + pageName);
  if (page) page.classList.add('active');

  document.querySelectorAll('.pnav-tab').forEach(tab => {
    tab.classList.remove('active');
  });

  const activeTab = Array.from(document.querySelectorAll('.pnav-tab'))
    .find(tab => tab.getAttribute('onclick')?.includes("'" + pageName + "'"));

  if (activeTab) activeTab.classList.add('active');
}

function selFrame(el) {
  document.querySelectorAll('.fthumb').forEach(t => {
    t.classList.remove('sel');
    const ck = t.querySelector('.ck');
    if (ck) ck.remove();
  });

  el.classList.add('sel');
  const check = document.createElement('div');
  check.className = 'ck';
  check.textContent = '✓';
  el.appendChild(check);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
});

document.addEventListener('DOMContentLoaded', () => {
  go(0);
});
