'use strict';

function fraseEmpresa(tipo) {
  if (tipo === 'abrir') return 'Ainda vou abrir minha empresa';
  if (tipo === 'outro') return 'Tenho uma empresa de outro tipo';
  return `Tenho uma empresa do tipo ${tipo}`;
}

function frasePedido(servico) {
  return servico === 'nao-sei'
    ? 'gostaria de ajuda para escolher o serviço'
    : `gostaria de um orçamento para ${servico}`;
}

/** Monta o texto do pedido. Função pura: recebe os dados e devolve a mensagem. */
function montarMensagem({ nome, tipo, servico, mensagem = '' }) {
  return [`Olá! Meu nome é ${nome.trim()}.`, `${fraseEmpresa(tipo)} e ${frasePedido(servico)}.`, mensagem.trim()]
    .filter(Boolean)
    .join('\n');
}

function montarLink(dados) {
  return `https://wa.me/?text=${encodeURIComponent(montarMensagem(dados))}`;
}

function iniciarMenu() {
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');

  const definir = (aberto) => {
    botao.setAttribute('aria-expanded', String(aberto));
    menu.classList.toggle('menu--aberto', aberto);
  };
  const estaAberto = () => botao.getAttribute('aria-expanded') === 'true';

  botao.addEventListener('click', () => definir(!estaAberto()));
  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) definir(false);
  });
  document.addEventListener('pointerdown', (evento) => {
    if (estaAberto() && !evento.target.closest('.cabecalho')) definir(false);
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && estaAberto()) {
      definir(false);
      botao.focus();
    }
  });
}

/** Sublinha no menu a seção que está no meio da tela. */
function iniciarSecaoAtual() {
  const links = new Map([...document.querySelectorAll('.menu a:not(.botao)')].map((link) => [link.hash.slice(1), link]));
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => {
      const link = links.get(target.id);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-50% 0px' });
  links.forEach((_, id) => observador.observe(document.getElementById(id)));
}

function mostrarErro(campo, visivel) {
  document.getElementById(`erro-${campo.name}`).hidden = !visivel;
  campo.setAttribute('aria-invalid', String(visivel));
}

/** Mostra a mensagem enquanto ela é preenchida. Só a parte alterada muda. */
function atualizarPrevia({ nome, tipo, servico, mensagem }) {
  const texto = mensagem.value.trim();
  const partes = {
    nome: [nome.value.trim(), nome.value.trim() || '[seu nome]'],
    empresa: [tipo.value, fraseEmpresa(tipo.value || '[tipo]')],
    pedido: [servico.value, frasePedido(servico.value || '[serviço]')],
    mensagem: [texto, texto && `\n${texto}`],
  };

  Object.entries(partes).forEach(([parte, [preenchida, conteudo]]) => {
    const alvo = document.querySelector(`[data-parte="${parte}"]`);
    if (alvo.textContent === conteudo) return;
    alvo.textContent = conteudo;
    alvo.classList.toggle('preenchida', Boolean(preenchida));
    // Digitação não é animada: só as escolhas das listas.
    const escolha = parte === 'empresa' || parte === 'pedido';
    if (escolha && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      alvo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease' });
    }
  });
}

function iniciarFormulario() {
  const formulario = document.getElementById('formulario');
  const retorno = document.getElementById('retorno');
  const { nome, tipo, servico, mensagem } = formulario.elements;
  const obrigatorios = [nome, tipo, servico];

  const preencher = (campo, valor) => {
    if (!valor) return;
    campo.value = valor;
    mostrarErro(campo, false);
    atualizarPrevia(formulario.elements);
  };

  formulario.addEventListener('input', () => atualizarPrevia(formulario.elements));
  atualizarPrevia(formulario.elements); // o navegador pode restaurar campos ao voltar

  obrigatorios.forEach((campo) => {
    campo.addEventListener('input', () => {
      if (campo.value.trim()) mostrarErro(campo, false);
    });
  });

  const contador = document.getElementById('contador');
  mensagem.addEventListener('input', () => {
    const restam = mensagem.maxLength - mensagem.value.length;
    contador.textContent = restam <= 100 ? `Caracteres restantes: ${restam}` : '';
  });

  // Marca o que já veio escolhido, mas só quando o campo aparece na tela.
  const observador = new IntersectionObserver((entradas) => {
    entradas.filter((entrada) => entrada.isIntersecting).forEach(({ target }) => {
      observador.unobserve(target);
      target.classList.add('campo--marcado');
    });
  }, { threshold: 1, rootMargin: '-68px 0px 0px' });
  [tipo, servico].forEach((campo) => {
    campo.addEventListener('animationend', () => campo.parentElement.classList.remove('campo--marcado'));
  });

  /** Leva ao formulário com as escolhas prontas e o foco no que falta. */
  const irParaFormulario = (escolhas) => {
    escolhas.filter(([, valor]) => valor).forEach(([campo, valor]) => {
      preencher(campo, valor);
      observador.observe(campo.parentElement);
    });
    const secao = document.getElementById('orcamento');
    secao.scrollIntoView();
    // No toque, focar o campo abriria o teclado por cima do que acabou de ser preenchido.
    const toque = window.matchMedia('(pointer: coarse)').matches;
    const falta = obrigatorios.find((campo) => !campo.value.trim()) || mensagem;
    (toque ? secao : falta).focus({ preventScroll: true });
  };

  // Lista de serviços: leva ao formulário com o serviço já escolhido.
  document.querySelectorAll('[data-servico]').forEach((link) => {
    link.addEventListener('click', (evento) => {
      evento.preventDefault();
      irParaFormulario([[servico, link.dataset.servico]]);
    });
  });

  // "Comece seu orçamento": copia as escolhas e leva ao primeiro campo que falta.
  const inicio = document.getElementById('inicio');
  inicio.addEventListener('submit', (evento) => {
    evento.preventDefault();
    irParaFormulario([[tipo, inicio.elements.tipo.value], [servico, inicio.elements.servico.value]]);
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    retorno.textContent = '';

    const vazios = obrigatorios.filter((campo) => !campo.value.trim());
    obrigatorios.forEach((campo) => mostrarErro(campo, vazios.includes(campo)));
    if (vazios.length) {
      vazios[0].focus();
      return;
    }

    const link = montarLink({
      nome: nome.value,
      tipo: tipo.value,
      servico: servico.value,
      mensagem: mensagem.value,
    });
    window.open(link, '_blank', 'noopener');

    const alternativa = document.createElement('a');
    alternativa.href = link;
    alternativa.target = '_blank';
    alternativa.rel = 'noopener';
    alternativa.textContent = 'Toque aqui';
    retorno.append('O WhatsApp não abriu? ', alternativa, '.');
  });
}

/** A posição da rolagem escolhe o passo da guia (0 a 3). O CSS faz o resto. */
function iniciarGuia() {
  const guia = document.getElementById('diferenciais');
  const ultimo = guia.querySelectorAll('.guia__passo').length - 1;

  const atualizar = () => {
    const { top, height } = guia.getBoundingClientRect();
    const percurso = height - window.innerHeight;
    const avanco = percurso > 0 ? -top / percurso : 0;
    const passo = String(Math.max(0, Math.min(ultimo, Math.floor(avanco * (ultimo + 1)))));
    if (guia.dataset.passo !== passo) guia.dataset.passo = passo;
  };

  // Com letra ampliada ou tela baixa, a guia pode não caber: aí ela rola normalmente, sem cortar nada.
  const grade = guia.querySelector('.guia__grade');
  const ajustar = () => {
    const raiz = document.documentElement;
    raiz.classList.add('guia-presa');
    const espaco = window.innerHeight - document.querySelector('.cabecalho').offsetHeight;
    raiz.classList.toggle('guia-presa', grade.offsetHeight <= espaco);
    atualizar();
  };

  document.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', ajustar);
  requestAnimationFrame(ajustar); // depois do primeiro layout, sem forçar um extra
}

iniciarMenu();
iniciarSecaoAtual();
iniciarFormulario();
iniciarGuia();
