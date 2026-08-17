const blocoTexto = document.getElementById('blocoTexto');
const statusTexto = document.getElementById('status');
const btnIdioma = document.getElementById('btnIdioma');
const tituloTexto = document.getElementById('tituloTexto');

// Dicionário de traduções
const traducoes = {
    pt: {
        titulo: "Os Meus Rascunhos",
        placeholder: "Começa a escrever o teu resumo aqui...",
        gravado: "Gravado ✔️",
        gravando: "A gravar... ⏳",
        outroIdioma: "EN"
    },
    en: {
        titulo: "My Drafts",
        placeholder: "Start typing your summary here...",
        gravado: "Saved ✔️",
        gravando: "Saving... ⏳",
        outroIdioma: "PT"
    }
};

let idiomaAtual = 'pt';

// 1. Carregar texto guardado anteriormente
const textoGuardado = localStorage.getItem('meuResumo');
if (textoGuardado) {
    blocoTexto.value = textoGuardado;
}

// 2. Sistema de Gravação Automática Anti-Crash
blocoTexto.addEventListener('input', function() {
    localStorage.setItem('meuResumo', blocoTexto.value);
    
    statusTexto.textContent = traducoes[idiomaAtual].gravando;
    
    setTimeout(() => {
        statusTexto.textContent = traducoes[idiomaAtual].gravado;
    }, 400);
});

// 3. Botão de Trocar de Idioma
btnIdioma.addEventListener('click', function() {
    idiomaAtual = idiomaAtual === 'pt' ? 'en' : 'pt';
    
    // Atualiza os textos na interface
    btnIdioma.textContent = traducoes[idiomaAtual].outroIdioma;
    blocoTexto.placeholder = traducoes[idiomaAtual].placeholder;
    tituloTexto.textContent = traducoes[idiomaAtual].titulo;
});