/* =====================================================================
   FUNCIONAMENTO DO SITE — normalmente você não precisa mexer aqui.
   Para mudar programação, células e contatos, edite conteudo.js.
   ===================================================================== */

(function () {
  'use strict';

  const I = IGREJA;
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (txt) => String(txt ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const linkMapa = (endereco) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(endereco + ', ' + I.cidade);
  const linkRota = (endereco) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(endereco + ', ' + I.cidade);

  /* ---------------- ÍCONES ---------------- */
  const traco = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICONES = {
    coracao:   traco('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>'),
    familia:   traco('<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8.5" r="2.4"/><path d="M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M13.5 14.6c.9-.7 2.1-1.1 3.5-1.1 2.6 0 4.5 2.1 4.5 5"/>'),
    cruz:      traco('<path d="M12 2v20M6 8h12"/>'),
    taca:      traco('<path d="M7 3h10l-.6 5.2A4.4 4.4 0 0 1 12 12a4.4 4.4 0 0 1-4.4-3.8z"/><path d="M12 12v8M8 21h8"/>'),
    pino:      traco('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
    relogio:   traco('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    seta:      traco('<path d="M7 17L17 7M8 7h9v9"/>'),
    instagram: traco('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".6" fill="currentColor"/>'),
    whats:     traco('<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.3-1.8-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-1.8z"/>'),
  };

  /* ---------------- DADOS GERAIS E LINKS ---------------- */
  function ligarDados() {
    $$('[data-icone]').forEach((el) => { el.innerHTML = ICONES[el.dataset.icone] || ''; });
    $$('[data-info]').forEach((el) => { if (I[el.dataset.info] !== undefined) el.textContent = I[el.dataset.info]; });
    $$('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    $$('[data-insta]').forEach((a) => { a.href = 'https://www.instagram.com/' + I.instagram; });
    $$('[data-insta-texto]').forEach((el) => { el.textContent = '@' + I.instagram; });
    $$('[data-whats]').forEach((a) => {
      if (!I.whatsapp) return;
      a.hidden = false;
      a.href = 'https://wa.me/' + I.whatsapp + '?text=' + encodeURIComponent('Olá! Vim pelo site da CEIFA.');
    });

    $('#mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(I.endereco + ', ' + I.cidade) + '&output=embed';
    $('#comoChegar').href = linkRota(I.endereco);
    $('#proximoLocal').href = linkMapa(I.endereco);

    if (I.avisoEspecial && I.avisoEspecial.titulo) {
      $('#avisoTitulo').textContent = I.avisoEspecial.titulo;
      $('#avisoTexto').textContent = I.avisoEspecial.texto;
    } else {
      $('#aviso').hidden = true;
    }
  }

  /* ---------------- PASTORES ---------------- */
  function montarPastores() {
    $('#listaPastores').innerHTML = I.pastores.map((p) => `
      <figure class="pastor">
        <span class="pastor-foto"><img src="${esc(p.foto)}" alt="${esc(p.nome)}" width="370" height="370" loading="lazy" /></span>
        <figcaption><b>${esc(p.nome)}</b><small>${esc(p.cargo)}</small></figcaption>
      </figure>`).join('');
  }

  /* ---------------- PROGRAMAÇÃO ---------------- */
  const paraMinutos = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

  function montarAgenda() {
    const hoje = new Date().getDay();
    const porDia = {};
    I.programacao.forEach((e) => { (porDia[e.dia] = porDia[e.dia] || []).push(e); });

    $('#agenda').innerHTML = Object.keys(porDia).map(Number).sort((a, b) => a - b).map((dia) => {
      const itens = porDia[dia].slice().sort((a, b) => (a.hora || '99').localeCompare(b.hora || '99'));
      return `
        <li class="${dia === hoje ? 'hoje' : ''}">
          <span class="agenda-dia">${DIAS[dia]}${dia === hoje ? '<em>hoje</em>' : ''}</span>
          <span class="agenda-itens">
            ${itens.map((e) => `
              <span class="agenda-item">
                <b>${e.hora ? esc(e.hora) : '—'}</b>
                <span>${esc(e.nome)}${e.detalhe ? `<small>${esc(e.detalhe)}</small>` : ''}</span>
              </span>`).join('')}
          </span>
        </li>`;
    }).join('');
  }

  // Descobre o próximo encontro com horário marcado (ou o que está acontecendo agora)
  function proximoEncontro() {
    const agora = new Date();
    const minAgora = agora.getHours() * 60 + agora.getMinutes();
    const comHora = I.programacao.filter((e) => e.hora);

    for (let d = 0; d <= 7; d++) {
      const diaSemana = (agora.getDay() + d) % 7;
      const doDia = comHora.filter((e) => e.dia === diaSemana).sort((a, b) => a.hora.localeCompare(b.hora));
      for (const e of doDia) {
        const inicio = paraMinutos(e.hora);
        if (d === 0 && inicio + 90 <= minAgora) continue;     // já terminou (≈ 1h30 de duração)
        const data = new Date(agora);
        data.setDate(agora.getDate() + d);
        return { e, d, data, emAndamento: d === 0 && inicio <= minAgora, faltam: d * 1440 + inicio - minAgora };
      }
    }
    return null;
  }

  function mostrarProximo() {
    const p = proximoEncontro();
    if (!p) { $('.proximo').hidden = true; return; }

    const quando = p.d === 0 ? 'Hoje' : p.d === 1 ? 'Amanhã' : DIAS[p.e.dia];
    const ceia = p.e.dia === 0 && p.data.getDate() <= 7 && I.avisoEspecial && I.avisoEspecial.titulo;

    $('#proximoQuando').innerHTML = `${quando} <span>· ${esc(p.e.hora)}</span>`;
    $('#proximoNome').textContent = ceia ? I.avisoEspecial.titulo : p.e.nome;

    let falta;
    if (p.emAndamento) falta = '<span class="ao-vivo"></span>Acontecendo agora';
    else if (p.faltam < 60) falta = `Começa em ${p.faltam} min`;
    else if (p.faltam < 1440) falta = `Começa em ${Math.floor(p.faltam / 60)}h${String(p.faltam % 60).padStart(2, '0')}`;
    else falta = p.data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
    $('#proximoFalta').innerHTML = falta;
  }

  /* ---------------- CÉLULAS ---------------- */
  function montarCelulas() {
    const ordem = (dia) => { const i = DIAS.findIndex((d) => d.toLowerCase().startsWith(dia.toLowerCase().slice(0, 3))); return i < 0 ? 9 : i; };
    const lista = I.celulas.slice().sort((a, b) => ordem(a.dia) - ordem(b.dia) || a.hora.localeCompare(b.hora));
    const dias = [...new Set(lista.map((c) => c.dia))];

    $('#filtros').innerHTML = ['Todas', ...dias].map((d, i) =>
      `<button type="button" class="filtro" aria-pressed="${i === 0}" data-dia="${i === 0 ? '' : esc(d)}">${esc(d)}</button>`).join('');

    $('#listaCelulas').innerHTML = lista.map((c) => `
      <article class="celula" data-dia="${esc(c.dia)}">
        <div class="celula-topo">
          <h3>${esc(c.nome)}</h3>
          <span class="celula-quando">${esc(c.dia)} · ${esc(c.hora)}</span>
        </div>
        ${c.publico ? `<span class="celula-publico">${esc(c.publico)}</span>` : ''}
        <p class="celula-endereco">${ICONES.pino}<span>${esc(c.endereco)}${c.bairro ? `<br><small>${esc(c.bairro)}</small>` : ''}</span></p>
        <a class="celula-link" href="${linkRota(c.endereco)}" target="_blank" rel="noopener">Como chegar ${ICONES.seta}</a>
      </article>`).join('');

    $('#filtros').addEventListener('click', (ev) => {
      const btn = ev.target.closest('.filtro');
      if (!btn) return;
      $$('.filtro').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      $$('.celula').forEach((c) => { c.hidden = !!btn.dataset.dia && c.dataset.dia !== btn.dataset.dia; });
    });
  }

  /* ---------------- MENU, TOPO E ANIMAÇÕES ---------------- */
  function ligarMenu() {
    const btn = $('#menuBtn');
    const fechar = () => { document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const aberto = document.body.classList.toggle('menu-aberto');
      btn.setAttribute('aria-expanded', String(aberto));
    });
    $$('#menu a').forEach((a) => a.addEventListener('click', fechar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });

    const topo = $('#topo');
    const hero = $('#inicio');
    const aoRolar = () => {
      topo.classList.toggle('rolado', window.scrollY > 20);
      topo.classList.toggle('claro', window.scrollY > hero.offsetHeight - 80);
    };
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    const links = $$('#menu a');
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => vigia.observe(s));
  }

  function ligarAnimacoes() {
    const itens = $$('.revelar');
    if (semMovimento || !('IntersectionObserver' in window)) { itens.forEach((el) => el.classList.add('visivel')); return; }
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visivel'); vigia.unobserve(en.target); } });
    }, { threshold: 0.12 });
    itens.forEach((el) => vigia.observe(el));
  }

  /* ---------------- INICIAR ---------------- */
  ligarDados();
  montarPastores();
  montarAgenda();
  montarCelulas();
  mostrarProximo();
  setInterval(mostrarProximo, 60 * 1000);
  ligarMenu();
  ligarAnimacoes();
})();
