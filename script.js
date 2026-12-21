/* =========================================================
   pulamos juntos
   slider mobile-first, standalone, pronto para deploy
   (apenas a lógica de navegação; sem easter eggs do original)
   ========================================================= */

(function () {
  'use strict';

  /* ---------- elementos ---------- */
  const container = document.getElementById('slidesContainer');
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageCounter = document.getElementById('pageCounter');

  if (!container || !dotsWrap || !prevBtn || !nextBtn) return;

  /* ---------- conteúdo dos slides ---------- */
  const TITLE = 'pulamos juntos';

  const paragraphs = [
    { text: '', isTitle: true },
    { text: 'Vou deixar bem claro que tudo que eu escrevi agora não é só porque eu fiz minha primeira consulta na terapia.' },
    { text: 'depois daquela madrugada que voce tava em Natal e falando comigo pelo whatsapp ; fiquei sim, pra baixo, cheguei a duvidar da continuidade de algumas coisas, mas eu preciso de tempo pra organizar meus pensamentos, e organizei esses antes do momento com a psi.' },
    { text: 'olha, daniel, você é uma pessoa boa, de verdade, eu não precisei de tirar nenhuma carta pra saber que podia contar com você, nem ter certeza que você era uma pessoa confiável.' },
    { text: 'eu peço sinceras desculpas por ter duvidado disso em algum momento, eu também tenho meus gatilhos do passado e agi sem pensar, novamente, errando em comunicação. ninguém realmente merece ter sua privacidade invadida, nem ser desconfiado sem motivos. tem seu direito de ficar chateado, claro, não invalidei isso nenhuma vez.' },
    { text: `você tem me ajudado a enxergar muitas coisas, por exemplo quando pega no meu ombro e fala: "ei, não compra isso, a gente já tem." "não precisamos gastar com isso, podemos aproveitar diferente."` },
    { text: 'não tenho mais nenhuma fissura pelo dinheiro, agora compreendo, o dinheiro não tem alma, mas tudo que eu coloquei aqui foi porque eu escolhi, por que eu podia, porque não ia me atrapalhar. não tô em apuros por nada que eu fiz. eu sei que tudo vem no seu tempo.' },
    { text: 'tu deve imaginar que alguém que faz procedimentos estéticos, compra perfume quando quer, come onde quer, não tá passando por nenhum período escasso.' },
    { text: 'achei que tinha te deixado tranquilo, mas falhei nisso. e eu sinto muito.' },
    { text: 'eu realmente estava tentando te fazer enxergar que você era suficiente para mim\n\nmas falhei nisso' },
    { text: 'você nunca atrapalhou nenhum prazo de entrega meu, não deixei de fazer nenhuma reunião, não deixei de estudar, não deixei de me cuidar.' },
    { text: 'você precisa PARAR de querer se isolar quando as coisas ficam tempestuosas dentro de você, ENXERGUE que todas as vezes que eu comuniquei uma necessidade emocional minha, voce sentou pra querer entender, perguntou várias vezes se eu queria conversar, e eu falei sem querer falar, mas falei e todas as vezes fiquei aliviada depois disso, e se tinha necessidade de você melhorar alguma atitude sua, houve melhora...' },
    { text: 'então porque na SUA vez de pedir ajuda, você quer se afastar de mim?\n\nporque você há pouco tempo atrás me agradeceu por não se sentir mais sozinho, por sentir que não era mais só você por você mesmo, e agora quer voltar a ficar sozinho de novo?' },
    { text: 'não é nem um pouco justo você querer enfrentar tudo sozinho, na sua vez de se curar. somos um casal, não é?' },
    { text: 'Não tô aqui pra ser espectadora enquanto voce enfrenta a vida, sou sua companheira, e voce PRECISA deixar eu ocupar esse lugar.' },
    { text: 'mas você merece ter todo esse apoio que eu estou lhe dando.' },
    { text: 'não estou dizendo que vou te curar, muito menos que eu vou lidar com seus sentimentos por voce. to dizendo que eu to aqui e não comecei nada, eu só retribuo o que foi me dado nos ultimos meses, e não foi colocado na conta. foi feito sem nada em troca.' },
    { text: 'me levou pra sair sem poder, disse que eu estava bonita mesmo sem se achar bonito, deixou de ir pra lugares para estar comigo, disse não sem eu estar presente, pois sabia que poderia me magoar.' },
    { text: 'Obrigada por ter me dado um amor que eu achava que nunca iria conhecer… é sendo amados que aprendemos a amar' },
    { text: 'se todas as outras vezes foi assim que voce se sentiu, sinto muito, mas não é assim que as coisas funcionam, não comigo.' },
    { text: 'quando busco estar em um relacionamento com alguém, eu quero dar continuidade, busco construir coisas juntos, busco construir coisas que levam a um casamento de verdade.' },
    { text: 'o amor não é incondicional. e pra aquilo que você perguntou, eu quero ter um relacionamento onde eu possa me sentir ouvida e ouvir, onde eu possa me sentir entendida e querer entender, onde exista confiança em ambos os lados, onde tem vontade de resolver dificuldades juntos, onde a corda nunca vai arrebentar pro lado mais fraco, porque o lado mais forte vai cuidar do lado mais fraco, todas as vezes.' },
    { text: 'dessa vez, é você que está mal, e nem sempre tudo vai estar perfeito, mas sei que existe vontade pra permanecer na relação.' },
    { text: 'você não pode querer pular do barco para ele não afundar, enquanto se afoga e eu fico respirando. Caso a gente tiver que pular, damos as mãos e pulamos juntos.\n\na gente vai reconstruir o barco peça por peça que esteja quebrada!' },
    { text: 'eu não tenho a resposta pra todas as coisas, mas eu recebi alguns conselhos de Cigana. a verdade é que existem situações do passado, em ambos os lados, que afetam a relação. muitas coisas você já me ajudou, muitas coisas eu refleti comigo mesma, no meu espaço, e você nem sabe.' },
    { text: 'nesse momento, o que podemos fazer é pontuar o tempo, porque tudo vai se resolver. não do dia pra noite, não depois de eu recitar todas essas coisas que estavam presas na minha garganta, mas sim, no seu tempo.' },
    { text: 'achei que estavamos indo bem, até certo ponto, que era uma fase ruim, e que iríamos passar, mas voce bem sabe que eu tenho racicionio lento, e as vezes, dificuldade em aceitar as coisas como elas são.' },
    { text: 'Por ser uma pessoa trans, não estava acostumada a ouvir tantos sim, a ser prioridade na vida de alguém, com medo de perder isso, acabei perdendo eu mesma no processo' },
    { text: 'as vezes eu pegava coisas pequenas, bobas, que dava pra conversar e ajustar, e pensava que era inegociável, como uma resposta da qual não era comum, um hábito, um detalhe, na minha cabeça aquilo virava a prova que a relação não iria pra frente' },
    { text: 'hoje eu sei que meu inconsciente estava acostumado com a confusão e instabilidade, e procurava qualquer motivo pra evitar voltar pra lá' },
    { text: 'na situação que ocorreu, eu não consegui lidar com a paz que ainda não sabia receber.' },
    { text: 'a gente sempre pode voltar a ter aquela faísca.' },
    { text: 'existem guias e mentores nos protegendo, e protegendo nossa relação de qualquer interferencias, ou seja inveja ou energias negativas. por isso, precisa ter clareza entre nós, e respeito ao momento um do outro.' },
    { text: 'eu tô cansada de ter medo de ser abandonada por quem eu amo.' },
    { text: 'e eu não quero que a gente se separe por causa disso. não quero que uma dificuldade, por maior que seja, precise significar o fim de tudo.', isLast: true }
  ];

  const total = paragraphs.length;

  /* ---------- helpers ---------- */
  const isFileProtocol = window.location.protocol === 'file:';

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function setHash(index) {
    if (isFileProtocol) return;
    try {
      history.replaceState(null, null, '#pagina-' + (index + 1));
    } catch (_) {}
  }

  function readHash() {
    if (isFileProtocol) return 0;
    const m = window.location.hash.match(/^#pagina-(\d+)$/);
    return m ? clamp(parseInt(m[1], 10) - 1, 0, total - 1) : 0;
  }

  function saveLastPage(index) {
    try { localStorage.setItem('pulamosjuntos_last_page', String(index)); } catch (_) {}
  }

  function loadLastPage() {
    try {
      const saved = localStorage.getItem('pulamosjuntos_last_page');
      return saved !== null ? clamp(parseInt(saved, 10), 0, total - 1) : null;
    } catch (_) { return null; }
  }

  /* ---------- construção dos slides ---------- */
  function createSlides() {
    paragraphs.forEach((p, i) => {
      const slide = document.createElement('section');
      slide.className = 'slide' + (p.isLast ? ' last-slide' : '') + (p.isTitle ? ' title-slide' : '');
      slide.setAttribute('aria-label', 'página ' + (i + 1));
      slide.setAttribute('role', 'group');

      const content = document.createElement('div');
      content.className = 'slide-content';

      if (p.isTitle) {
        const mark = document.createElement('span');
        mark.className = 'mark';
        mark.textContent = '⛵';

        const title = document.createElement('h1');
        title.textContent = TITLE;

        const rule = document.createElement('div');
        rule.className = 'rule';

        content.appendChild(mark);
        content.appendChild(title);
        content.appendChild(rule);
      }

      if (p.isLast) {
        const rule = document.createElement('div');
        rule.className = 'rule';
        content.appendChild(rule);
      }

      if (p.text) {
        p.text.split('\n\n').forEach(block => {
          const para = document.createElement('p');
          para.textContent = block;
          content.appendChild(para);
        });
      }

      slide.appendChild(content);
      container.appendChild(slide);

      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.setAttribute('type', 'button');
      dot.setAttribute('aria-label', 'ir para página ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  /* ---------- navegação ---------- */
  let current = 0;

  function update() {
    if (!container) return;
    container.style.transform = `translateX(-${current * 100}%)`;

    const dots = document.querySelectorAll('.dot');
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-current', i === current ? 'true' : 'false');
    });

    if (prevBtn) prevBtn.classList.toggle('hidden', current === 0);
    if (nextBtn) nextBtn.classList.toggle('hidden', current === total - 1);
    if (pageCounter) pageCounter.textContent = (current + 1) + ' / ' + total;

    setHash(current);
    saveLastPage(current);
  }

  function goTo(i) {
    current = clamp(i, 0, total - 1);
    update();
  }

  function next() { if (current < total - 1) goTo(current + 1); }
  function prev() { if (current > 0) goTo(current - 1); }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  /* ---------- teclado ---------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      prev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total - 1);
    }
  });

  /* ---------- swipe / touch ---------- */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let isSwiping = false;

  container.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].screenX;
    touchStartY = e.touches[0].screenY;
    touchStartTime = Date.now();
    isSwiping = true;
  }, { passive: true });

  container.addEventListener('touchmove', e => {
    if (!isSwiping || e.touches.length !== 1) return;
    const dx = Math.abs(e.touches[0].screenX - touchStartX);
    const dy = Math.abs(e.touches[0].screenY - touchStartY);
    if (dx > dy && dx > 10) {
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });

  container.addEventListener('touchend', e => {
    if (!isSwiping) return;
    isSwiping = false;

    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    const elapsed = Date.now() - touchStartTime;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50 && elapsed < 500) {
      if (diffX > 0) next();
      else prev();
    }
  }, { passive: true });

  /* ---------- double-tap zoom prevention ---------- */
  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  /* ---------- inicialização ---------- */
  createSlides();
  current = readHash() ?? loadLastPage() ?? 0;
  update();

})();
