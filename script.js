const menuBtn = document.getElementById('menu-btn');
const navegacao = document.getElementById('navegacao');
const cabecalho = document.querySelector('.cabecalho');
const links = document.querySelectorAll('.navegacao__link:not(#btn-abrir-saiba-mais)');

const telaPrincipal = document.getElementById('tela-principal');
const telaSubmenu = document.getElementById('tela-submenu');
const btnAbrirSaibaMais = document.getElementById('btn-abrir-saiba-mais');
const btnVoltarMenu = document.getElementById('btn-voltar-menu');

function mostrarTelaPrincipal() {
  telaSubmenu.classList.remove('ativa');
  telaPrincipal.classList.add('ativa');
}

function mostrarSubmenu() {
  telaPrincipal.classList.remove('ativa');
  telaSubmenu.classList.add('ativa');
}

function alternarMenu() {
  const estaAberto = navegacao.classList.toggle('navegacao--aberta');
  menuBtn.classList.toggle('menu-btn--ativo');
  cabecalho.classList.toggle('cabecalho--menu-aberto');
  menuBtn.setAttribute('aria-expanded', estaAberto);

  document.body.style.overflow = estaAberto ? 'hidden' : '';

  // Quando fecha o menu no X, reseta para a tela principal depois da transição
  if (!estaAberto) {
    setTimeout(mostrarTelaPrincipal, 350);
  }
}

menuBtn.addEventListener('click', alternarMenu);
btnAbrirSaibaMais.addEventListener('click', mostrarSubmenu);
btnVoltarMenu.addEventListener('click', mostrarTelaPrincipal);

links.forEach(link => {
  link.addEventListener('click', () => {
    if (navegacao.classList.contains('navegacao--aberta')) {
      alternarMenu();
    }
  });
});
// ===================================================
// Validação visual dos campos do formulário
const camposFormulario = document.querySelectorAll('.campo-preenche');

camposFormulario.forEach(campo => {
    // Marca o campo como "tocado" assim que o usuário sai dele
    campo.addEventListener('blur', () => {
        campo.classList.add('tocado');
    });
});

// Se clicar em "Get in touch" sem preencher, marca todos para mostrar os erros
document.querySelector('.conteudo-formulario').addEventListener('submit', (e) => {
    camposFormulario.forEach(campo => campo.classList.add('tocado'));
});