// ALGORITMO ALEATÓRIO DE RECOMENDAÇÕES
const elementos = [
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/whiteboarding-no-penpot"><div class="card"><img src="../media/images/blog/UWK.webp" alt="Whiteboard no Penpot"><span class="title">Como fazer Whiteboarding no Penpot</span><p class="date">escrito em 15/06/2024</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/alternativas-gratuitas-pacote-adobe"><div class="card"><img src="../media/images/blog/adobe-alternativas.webp" alt="Alternativas para Adobe CC"><span class="title">Alternativas gratuitas para os programas da Adobe!</span><p class="date">escrito em 08/04/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/ocio-criativo"><div class="card"><img src="../media/images/blog/ocio.webp" alt="Ócio, para criativos"><span class="title">Ócio Criativo: Você está realmente descansando?</span><p class="date">escrito em 08/04/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/design-no-linux"><div class="card"><img src="../media/images/blog/design-linux.webp" alt="Design no Linux"><span class="title">Dá para ser designer usando Linux?</span><p class="date">escrito em 16/09/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/figma-vs-penpot"><div class="card"><img src="../media/images/blog/figma-vs-penpot.webp" alt="Figma vs Penpot"><span class="title">Figma vs Penpot: Uma comparação honesta</span><p class="date">escrito em 15/11/2025</p><p class="snippet">Ler artigo</p></div></a>',
    '<a class="entry" title="Clique para ler o artigo completo" href="../artigos/o-que-e-progressive-web-app"><div class="card"><img src="../media/images/blog/pwa-thumb.webp" alt="PWA Progressive Web App"><span class="title">Progressive Web Apps (PWA): Guia Completo sobre o que são, as vantagens e como construir</span><p class="date">escrito em 05/05/2026</p><p class="snippet">Ler artigo</p></div></a>',
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/penpot-mudanca-ferramentas-ui-ux\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-penpot-mudanca-ferramentas-ui-ux.png\" alt=\"Capa: Penpot - Uma mudança no jogo de ferramentas de UI e UX?\"><span class=\"title\">Penpot - Uma mudança no jogo de ferramentas de UI e UX?</span><p class=\"date\">escrito em 01/02/2023</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/reflexao-pirataria-design\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-reflexao-pirataria-design.png\" alt=\"Capa: Uma breve reflexão sobre a pirataria no Design\"><span class=\"title\">Uma breve reflexão sobre a pirataria no Design</span><p class=\"date\">escrito em 02/06/2021</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/microsoft-android-futuro\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-microsoft-android-futuro.jpg\" alt=\"Capa: Como a Microsoft pode adotar o Android no Futuro?\"><span class=\"title\">Como a Microsoft pode adotar o Android no Futuro?</span><p class=\"date\">escrito em 28/05/2020</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/microsoft-edge-baseado-chromium\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-microsoft-edge-baseado-chromium.png\" alt=\"Capa: Microsoft Edge agora será baseado no Chromium... Minhas Perspectivas.\"><span class=\"title\">Microsoft Edge agora será baseado no Chromium... Minhas Perspectivas.</span><p class=\"date\">escrito em 11/04/2019</p><p class=\"snippet\">Ler artigo</p></div></a>",
    "<a class=\"entry\" title=\"Clique para ler o artigo completo\" href=\"../artigos/artigos-11-e-13-direitos-autorais\"><div class=\"card\"><img src=\"../media/images/blog/linkedin-artigos-11-e-13-direitos-autorais.jpg\" alt=\"Capa: Artigos 11 e 13: Por que é tão preocupante?\"><span class=\"title\">Artigos 11 e 13: Por que é tão preocupante?</span><p class=\"date\">escrito em 04/12/2018</p><p class=\"snippet\">Ler artigo</p></div></a>",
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
const selecionados = embaralharArray(elementos).slice(0, 4);

// Insere no #blog-wrapper
const container = document.getElementById('blog-wrapper');
selecionados.forEach(html => {
    const div = document.createElement('div');
    div.innerHTML = html;
    container.appendChild(div.firstElementChild);
});