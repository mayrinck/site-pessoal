// ALGORITMO ALEATÓRIO DE RECOMENDAÇÕES
const elementos = [
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/craftapps-adobe"><div class="card"><img src="../media/images/blog/artcraft.jpg" alt="CraftApps: Clonaram a ADOBE e deixaram tudo DE GRAÇA!" width="1170" height="724"><span class="title">CraftApps: Clonaram a ADOBE e deixaram tudo DE GRAÇA!</span><p class="date">escrito em 17/12/2026</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/whiteboarding-no-penpot"><div class="card"><img src="../media/images/blog/UWK.webp" alt="Whiteboard no Penpot"><span class="title">Como fazer Whiteboarding no Penpot</span><p class="date">escrito em 15/06/2024</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/alternativas-gratuitas-pacote-adobe"><div class="card"><img src="../media/images/blog/adobe-alternativas.webp" alt="Alternativas para Adobe CC"><span class="title">Alternativas gratuitas para os programas da Adobe!</span><p class="date">escrito em 01/08/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/ocio-criativo"><div class="card"><img src="../media/images/blog/optimized/ocio-criativo-card.webp" alt="Piscina à beira-mar ao pôr do sol" width="960" height="640"><span class="title">O Ócio Criativo: o segredo dos Designers mais produtivos</span><p class="date">escrito em 08/04/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/design-no-linux"><div class="card"><img src="../media/images/blog/design-linux.webp" alt="Design no Linux"><span class="title">Dá para ser designer usando Linux?</span><p class="date">escrito em 16/09/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/figma-vs-penpot"><div class="card"><img src="../media/images/blog/optimized/figma-vs-penpot-card.webp" alt="Figma vs Penpot"><span class="title">Figma vs Penpot: Uma comparação honesta</span><p class="date">escrito em 15/11/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/o-que-e-progressive-web-app"><div class="card"><img src="../media/images/blog/optimized/pwa-card.webp" alt="PWA Progressive Web App"><span class="title">Progressive Web Apps (PWA): Guia Completo sobre o que são, as vantagens e como construir</span><p class="date">escrito em 05/05/2026</p><p class="snippet">Ler artigo</p></div></a>',
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/penpot-review\"><div class=\"card\"><img src=\"../media/images/blog/optimized/penpot-card.webp\" alt=\"Capa: Penpot - Uma mudança no jogo de ferramentas de UI e UX?\"><span class=\"title\">Penpot - Uma mudança no jogo de ferramentas de UI e UX?</span><p class=\"date\">escrito em 01/02/2023</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/reflexao-pirataria-design\"><div class=\"card\"><img src=\"../media/images/blog/pirataria-software-capa.jpg\" alt=\"Pessoa diante de computadores\"><span class=\"title\">Por que você ainda pirateia softwares?</span><p class=\"date\">escrito em 02/06/2021</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/microsoft-android-futuro\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-microsoft-android-futuro.jpg\" alt=\"Capa: Como a Microsoft pode adotar o Android no Futuro?\"><span class=\"title\">Como a Microsoft pode adotar o Android no Futuro?</span><p class=\"date\">escrito em 28/05/2020</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/microsoft-edge-baseado-chromium\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-microsoft-edge-baseado-chromium.png\" alt=\"Capa: Microsoft Edge agora será baseado no Chromium... Minhas Perspectivas.\"><span class=\"title\">Microsoft Edge agora será baseado no Chromium... Minhas Perspectivas.</span><p class=\"date\">escrito em 11/04/2019</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/artigos-11-e-13-direitos-autorais\"><div class=\"card\"><img src=\"../media/images/blog/optimized/direitos-autorais-card.webp\" alt=\"Capa do artigo sobre regulação da internet europeia\"><span class=\"title\">Regulação da internet européia: A preocupação com os artigos 11 e 13 faz sentido?</span><p class=\"date\">escrito em 04/12/2018</p><p class=\"snippet\">Ler artigo</p></div></a>",
];

// Embaralha os elementos (algoritmo Fisher-Yates)
function embaralharArray(arr) {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// Seleciona 4 elementos aleatórios
const artigoAtual = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '').split('/').pop();
const candidatos = elementos.filter(html => {
    const documento = new DOMParser().parseFromString(html, 'text/html');
    const link = documento.querySelector('a');
    if (!link) return false;
    const slug = new URL(link.getAttribute('href'), window.location.href).pathname.replace(/\/+$/, '').replace(/\.html$/, '').split('/').pop();
    return slug !== artigoAtual;
});
const selecionados = embaralharArray(candidatos).slice(0, 4);

// Insere no #blog-wrapper
const container = document.getElementById('blog-wrapper');
selecionados.forEach(html => {
    const div = document.createElement('div');
    div.innerHTML = html;
    const imagem = div.querySelector("img");
    if (imagem) {
        imagem.loading = "lazy";
        imagem.decoding = "async";
    }
    container.appendChild(div.firstElementChild);
});
