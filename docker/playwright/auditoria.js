// Carregado em toda página aberta pelo MCP do Playwright (initScript).
// Uso: browser_evaluate com () => window.auditarTela()
// Acha o que dá para medir. Não substitui olhar a tela nem percorrer com o teclado.
window.auditarTela = async () => {
    // O React monta depois do carregamento. Sem esperar, uma tela vazia sairia "sem problemas".
    const limite = Date.now() + 10_000;
    while (!document.body.innerText.trim() && Date.now() < limite) {
        await new Promise((seguir) => setTimeout(seguir, 100));
    }
    await document.fonts.ready;
    if (!document.body.innerText.trim()) {
        return { url: location.href, larguraDaTela: innerWidth, problemas: [{ regra: 'tela-vazia', onde: 'página', detalhe: 'nenhum texto depois de 10 s' }], naoMedido: ['todo o resto'] };
    }

    const problemas = [];
    const naoMedido = [];
    const visivel = (el) => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    const todos = (seletor) => [...document.querySelectorAll(seletor)].filter(visivel);
    const onde = (el) => {
        const id = el.id ? `#${el.id}` : '';
        const texto = (el.innerText || el.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
        return `${el.tagName.toLowerCase()}${id}${texto ? ` "${texto}"` : ''}`;
    };
    const anotar = (regra, el, detalhe) => problemas.push({ regra, onde: el ? onde(el) : 'página', detalhe });

    // Estrutura
    if (!document.documentElement.lang.toLowerCase().startsWith('pt')) {
        anotar('idioma', null, `lang="${document.documentElement.lang}"`);
    }
    if (!document.title.trim()) anotar('titulo', null, 'página sem <title>');
    const titulos = todos('h1,h2,h3,h4,h5,h6');
    const quantidadeH1 = titulos.filter((el) => el.tagName === 'H1').length;
    if (quantidadeH1 !== 1) anotar('titulo', null, `${quantidadeH1} elementos h1`);
    titulos.forEach((el, i) => {
        const anterior = titulos[i - 1];
        if (anterior && Number(el.tagName[1]) > Number(anterior.tagName[1]) + 1) {
            anotar('titulo', el, `pula de ${anterior.tagName} para ${el.tagName}`);
        }
    });
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))].forEach((id) => anotar('id-repetido', null, id));

    // Largura
    const largura = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > largura) {
        const culpados = todos('body *').filter((el) => el.getBoundingClientRect().right > largura + 1);
        anotar('rolagem-horizontal', culpados.at(-1) ?? null, `${document.documentElement.scrollWidth}px em ${largura}px`);
    }

    // Nome acessível: aproximação do cálculo do navegador
    const nome = (el) => (
        (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean)
            .map((id) => document.getElementById(id)?.textContent ?? '').join(' ')
        || el.getAttribute('aria-label')
        || [...(el.labels ?? [])].map((rotulo) => rotulo.textContent).join(' ')
        || el.textContent
        || [...el.querySelectorAll('img[alt], svg title')].map((x) => x.alt ?? x.textContent).join(' ')
        || el.title
        || ''
    ).trim().replace(/\s+/g, ' ');

    todos('input:not([type=hidden]), select, textarea').forEach((el) => {
        const rotulo = el.tagName === 'SELECT' || el.tagName === 'TEXTAREA'
            ? [...el.labels].map((x) => x.textContent).join('') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')
            : nome(el);
        const botao = ['submit', 'button', 'reset'].includes(el.type);
        if (!rotulo && !(botao && el.value)) anotar('campo-sem-rotulo', el, `name="${el.name}"`);
        if (el.type === 'number') anotar('type-number', el, 'dinheiro usa type="text" com inputmode="decimal"');
        if (!['checkbox', 'radio', 'range'].includes(el.type) && parseFloat(getComputedStyle(el).fontSize) < 16) {
            anotar('fonte-do-campo', el, 'menor que 16px: o iPhone dá zoom ao tocar');
        }
        if (el.getAttribute('aria-invalid') === 'true') {
            const descricoes = (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean);
            if (!descricoes.some((id) => document.getElementById(id)?.textContent.trim())) {
                anotar('erro-sem-ligacao', el, 'aria-invalid sem mensagem em aria-describedby');
            }
        }
    });
    const nomesDeBotao = new Map();
    todos('button, a[href], summary, [role=button]').forEach((el) => {
        const texto = nome(el);
        if (!texto) anotar('controle-sem-nome', el, el.outerHTML.slice(0, 80));
        else if (el.tagName !== 'A') nomesDeBotao.set(texto, (nomesDeBotao.get(texto) ?? 0) + 1);
    });
    nomesDeBotao.forEach((vezes, texto) => {
        if (vezes > 1) anotar('nome-repetido', null, `${vezes} botões "${texto}"`);
    });
    document.querySelectorAll('img:not([alt])').forEach((el) => anotar('imagem-sem-alt', el, el.src.slice(-60)));

    // Alvo de toque: WCAG 2.5.8. Link no meio de frase é exceção da norma.
    todos('button, a[href], summary, select, [role=button], input:not([type=hidden])').forEach((el) => {
        if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') return;
        const { width, height } = el.getBoundingClientRect();
        const caixa = [...(el.labels ?? [])].some((x) => x.getBoundingClientRect().height >= 24);
        if (width <= 1 && height <= 1) return; // sr-only: só aparece com o foco
        if ((width < 24 || height < 24) && !caixa) anotar('alvo-pequeno', el, `${Math.round(width)}x${Math.round(height)}px`);
    });

    // Contraste: o canvas converte qualquer cor do CSS, inclusive oklch, para sRGB
    const tela = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    const paraRgba = (cor) => {
        tela.clearRect(0, 0, 1, 1);
        tela.fillStyle = cor;
        tela.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = tela.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
    };
    const sobrepor = ([r, g, b, a], fundo) => [r, g, b].map((c, i) => c * a + fundo[i] * (1 - a));
    const luminancia = (rgb) => {
        const [r, g, b] = rgb.map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const fundoDe = (el) => {
        const camadas = [];
        for (let atual = el; atual; atual = atual.parentElement) {
            const estilo = getComputedStyle(atual);
            if (estilo.backgroundImage !== 'none' || Number(estilo.opacity) < 1) return null;
            const cor = paraRgba(estilo.backgroundColor);
            if (cor[3] > 0) camadas.push(cor);
            if (cor[3] === 1) break;
        }
        return camadas.reverse().reduce((fundo, cor) => sobrepor(cor, fundo), [255, 255, 255]);
    };
    todos('body *').forEach((el) => {
        const temTexto = [...el.childNodes].some((no) => no.nodeType === Node.TEXT_NODE && no.textContent.trim());
        if (!temTexto || el.closest(':disabled, [aria-disabled=true], svg')) return;
        const estilo = getComputedStyle(el);
        const fundo = fundoDe(el);
        if (!fundo) {
            naoMedido.push(`contraste de ${onde(el)}: imagem, degradê ou opacidade`);
            return;
        }
        const [claro, escuro] = [luminancia(sobrepor(paraRgba(estilo.color), fundo)), luminancia(fundo)].sort((a, b) => b - a);
        const razao = (claro + 0.05) / (escuro + 0.05);
        const tamanho = parseFloat(estilo.fontSize);
        const minimo = tamanho >= 24 || (tamanho >= 18.66 && Number(estilo.fontWeight) >= 700) ? 3 : 4.5;
        if (razao < minimo) anotar('contraste', el, `${(Math.floor(razao * 100) / 100).toFixed(2)}:1, mínimo ${minimo}:1`);
    });

    return { url: location.href, larguraDaTela: innerWidth, problemas, naoMedido };
};
