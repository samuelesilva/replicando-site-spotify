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