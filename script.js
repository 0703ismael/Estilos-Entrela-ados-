const SENHA_ADMIN = "123456";

let servicos = [
    { id: 1, nome: "Box Braids", preco: "R$ 140,00", fotoUrl: "" },
    { id: 2, nome: "Knotless", preco: "R$ 170,00", fotoUrl: "" },
    { id: 3, nome: "Nagô", preco: "R$ 90,00", fotoUrl: "" },
    { id: 4, nome: "Fulani Braids", preco: "R$ 160,00", fotoUrl: "" }
];

let canais = {
    whatsapp: "5599999999999",
    gmail: "estilosentrelacados@gmail.com"
};

function renderizarServicos() {
    const grid = document.getElementById("lista-servicos");
    const select = document.getElementById("tipoTranca");
    const listaEdicao = document.getElementById("listaEdicao");

    grid.innerHTML = "";
    select.innerHTML = "";
    listaEdicao.innerHTML = "";

    servicos.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card-servico";
        const imagemHtml = item.fotoUrl
            ? `<img src="${item.fotoUrl}" alt="${item.nome}" class="foto-servico">`
            : "";

        card.innerHTML = `
            ${imagemHtml}
            <h3>${item.nome}</h3>
            <p class="preco-servico">${item.preco}</p>
            <button type="button" class="btn-selecionar" onclick="selecionarTranca('${item.nome.replace(/'/g, "\\'")}')">
                Solicitar este modelo
            </button>
        `;
        grid.appendChild(card);

        const option = document.createElement("option");
        option.value = `${item.nome} (${item.preco})`;
        option.textContent = `${item.nome} — ${item.preco}`;
        select.appendChild(option);

        const linhaAdmin = document.createElement("div");
        linhaAdmin.className = "item-edicao";
        linhaAdmin.innerHTML = `
            <div>
                <strong>${item.nome}</strong>
                <span>${item.preco}${item.fotoUrl ? " • Com foto" : ""}</span>
            </div>
            <button type="button" class="btn-remover" onclick="removerServico(${item.id})">Excluir</button>
        `;
        listaEdicao.appendChild(linhaAdmin);
    });

    const optionOutro = document.createElement("option");
    optionOutro.value = "Outro modelo (A combinar)";
    optionOutro.textContent = "Outro modelo — A combinar";
    select.appendChild(optionOutro);
}

function selecionarTranca(nomeTranca) {
    const select = document.getElementById("tipoTranca");
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value.startsWith(nomeTranca)) {
            select.selectedIndex = i;
            break;
        }
    }
    document.getElementById("formOrcamento").scrollIntoView({ behavior: "smooth" });
}

function abrirAdmin() {
    document.getElementById("modalAdmin").style.display = "flex";
}

function fecharAdmin() {
    document.getElementById("modalAdmin").style.display = "none";
}

function verificarSenha() {
    const senhaDigitada = document.getElementById("senhaAdmin").value.trim();
    if (senhaDigitada === SENHA_ADMIN) {
        document.getElementById("loginAdmin").style.display = "none";
        document.getElementById("areaGerenciamento").style.display = "block";
        document.getElementById("configWhatsapp").value = canais.whatsapp;
        document.getElementById("configGmail").value = canais.gmail;
        atualizarCaixaExportacao();
    } else {
        alert("Senha incorreta. Use 123456.");
    }
}

function salvarConfigCanais() {
    const novoWhats = document.getElementById("configWhatsapp").value.replace(/\D/g, "");
    const novoEmail = document.getElementById("configGmail").value.trim();

    if (novoWhats) canais.whatsapp = novoWhats;
    if (novoEmail) canais.gmail = novoEmail;

    atualizarCaixaExportacao();
    alert("Canais atualizados na prévia! Copie o código e salve no script.js do GitHub para publicar.");
}

function adicionarServico() {
    const nomeInput = document.getElementById("novoNome");
    const precoInput = document.getElementById("novoPreco");
    const fotoInput = document.getElementById("novaFotoUrl");

    const nome = nomeInput.value.trim();
    const preco = precoInput.value.trim();
    const fotoUrl = fotoInput.value.trim();

    if (!nome || !preco) {
        alert("Preencha o nome da trança e o valor.");
        return;
    }

    servicos.push({
        id: Date.now(),
        nome,
        preco,
        fotoUrl
    });

    renderizarServicos();
    atualizarCaixaExportacao();

    nomeInput.value = "";
    precoInput.value = "";
    fotoInput.value = "";
}

function removerServico(id) {
    servicos = servicos.filter((item) => item.id !== id);
    renderizarServicos();
    atualizarCaixaExportacao();
}

function gerarCodigoScriptCompleto() {
    return `const SENHA_ADMIN = "${SENHA_ADMIN}";

let servicos = ${JSON.stringify(servicos, null, 4)};

let canais = ${JSON.stringify(canais, null, 4)};

function renderizarServicos() {
    const grid = document.getElementById("lista-servicos");
    const select = document.getElementById("tipoTranca");
    const listaEdicao = document.getElementById("listaEdicao");

    grid.innerHTML = "";
    select.innerHTML = "";
    listaEdicao.innerHTML = "";

    servicos.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card-servico";
        const imagemHtml = item.fotoUrl
            ? \`<img src="\${item.fotoUrl}" alt="\${item.nome}" class="foto-servico">\`
            : "";

        card.innerHTML = \`
            \${imagemHtml}
            <h3>\${item.nome}</h3>
            <p class="preco-servico">\${item.preco}</p>
            <button type="button" class="btn-selecionar" onclick="selecionarTranca('\${item.nome.replace(/'/g, "\\\\'")}')">
                Solicitar este modelo
            </button>
        \`;
        grid.appendChild(card);

        const option = document.createElement("option");
        option.value = \`\${item.nome} (\${item.preco})\`;
        option.textContent = \`\${item.nome} — \${item.preco}\`;
        select.appendChild(option);

        const linhaAdmin = document.createElement("div");
        linhaAdmin.className = "item-edicao";
        linhaAdmin.innerHTML = \`
            <div>
                <strong>\${item.nome}</strong>
                <span>\${item.preco}\${item.fotoUrl ? " • Com foto" : ""}</span>
            </div>
            <button type="button" class="btn-remover" onclick="removerServico(\${item.id})">Excluir</button>
        \`;
        listaEdicao.appendChild(linhaAdmin);
    });

    const optionOutro = document.createElement("option");
    optionOutro.value = "Outro modelo (A combinar)";
    optionOutro.textContent = "Outro modelo — A combinar";
    select.appendChild(optionOutro);
}

function selecionarTranca(nomeTranca) {
    const select = document.getElementById("tipoTranca");
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value.startsWith(nomeTranca)) {
            select.selectedIndex = i;
            break;
        }
    }
    document.getElementById("formOrcamento").scrollIntoView({ behavior: "smooth" });
}

function abrirAdmin() {
    document.getElementById("modalAdmin").style.display = "flex";
}

function fecharAdmin() {
    document.getElementById("modalAdmin").style.display = "none";
}

function verificarSenha() {
    const senhaDigitada = document.getElementById("senhaAdmin").value.trim();
    if (senhaDigitada === SENHA_ADMIN) {
        document.getElementById("loginAdmin").style.display = "none";
        document.getElementById("areaGerenciamento").style.display = "block";
        document.getElementById("configWhatsapp").value = canais.whatsapp;
        document.getElementById("configGmail").value = canais.gmail;
        atualizarCaixaExportacao();
    } else {
        alert("Senha incorreta. Use 123456.");
    }
}

function salvarConfigCanais() {
    const novoWhats = document.getElementById("configWhatsapp").value.replace(/\\D/g, "");
    const novoEmail = document.getElementById("configGmail").value.trim();

    if (novoWhats) canais.whatsapp = novoWhats;
    if (novoEmail) canais.gmail = novoEmail;

    atualizarCaixaExportacao();
    alert("Canais atualizados na prévia! Copie o código e salve no script.js do GitHub para publicar.");
}

function adicionarServico() {
    const nomeInput = document.getElementById("novoNome");
    const precoInput = document.getElementById("novoPreco");
    const fotoInput = document.getElementById("novaFotoUrl");

    const nome = nomeInput.value.trim();
    const preco = precoInput.value.trim();
    const fotoUrl = fotoInput.value.trim();

    if (!nome || !preco) {
        alert("Preencha o nome da trança e o valor.");
        return;
    }

    servicos.push({
        id: Date.now(),
        nome,
        preco,
        fotoUrl
    });

    renderizarServicos();
    atualizarCaixaExportacao();

    nomeInput.value = "";
    precoInput.value = "";
    fotoInput.value = "";
}

function removerServico(id) {
    servicos = servicos.filter((item) => item.id !== id);
    renderizarServicos();
    atualizarCaixaExportacao();
}

function gerarCodigoScriptCompleto() {
    return document.getElementById("codigoExportado").value;
}

function atualizarCaixaExportacao() {
    const campo = document.getElementById("codigoExportado");
    if (!campo) return;
    campo.value = \`const SENHA_ADMIN = "\${SENHA_ADMIN}";\\n\\nlet servicos = \${JSON.stringify(servicos, null, 4)};\\n\\nlet canais = \${JSON.stringify(canais, null, 4)};\\n\\n// Cole acima do renderizarServicos() ou substitua os arrays servicos e canais no script.js\`;
}

function atualizarCanalVisual() {
    const escolhido = document.querySelector('input[name="canalContato"]:checked').value;
    const btn = document.getElementById("btnEnviarContato");
    const cards = document.querySelectorAll(".canal-card");

    cards.forEach((card) => {
        const input = card.querySelector('input[name="canalContato"]');
        card.classList.toggle("ativo", input.checked);
    });

    btn.textContent = escolhido === "gmail" ? "Enviar via Gmail" : "Enviar via WhatsApp";
}

function copiarScriptCompleto() {
    const campo = document.getElementById("codigoExportado");
    const textoPronto = \`const SENHA_ADMIN = "\${SENHA_ADMIN}";\\n\\nlet servicos = \${JSON.stringify(servicos, null, 4)};\\n\\nlet canais = \${JSON.stringify(canais, null, 4)};\`;
    campo.value = textoPronto;
    navigator.clipboard.writeText(textoPronto).then(() => {
        alert("Trecho atualizado copiado! Substitua o topo do seu script.js no GitHub e faça Commit para todos verem.");
    });
}

document.getElementById("formOrcamento").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const contatoCliente = document.getElementById("contatoCliente").value.trim();
    const tipoTranca = document.getElementById("tipoTranca").value;
    const mensagem = document.getElementById("mensagem").value.trim();
    const canal = document.querySelector('input[name="canalContato"]:checked').value;

    const textoResumo =
        \`Olá! Gostaria de solicitar um orçamento no Estilos Entrelaçados.\\n\` +
        \`Nome: \${nome}\\n\` +
        \`Contato do cliente: \${contatoCliente}\\n\` +
        \`Modelo/Valor: \${tipoTranca}\\n\` +
        \`Detalhes: \${mensagem || "Não informado"}\`;

    if (canal === "whatsapp") {
        const urlWhats = \`https://wa.me/\${canais.whatsapp}?text=\${encodeURIComponent(textoResumo)}\`;
        window.open(urlWhats, "_blank");
    } else {
        const assunto = encodeURIComponent(\`Orçamento de Tranças - \${nome}\`);
        const corpo = encodeURIComponent(textoResumo);
        const urlGmail = \`https://mail.google.com/mail/?view=cm&fs=1&to=\${encodeURIComponent(canais.gmail)}&su=\${assunto}&body=\${corpo}\`;
        window.open(urlGmail, "_blank");
    }
});

renderizarServicos();
atualizarCanalVisual();`;
}

function atualizarCaixaExportacao() {
    const campo = document.getElementById("codigoExportado");
    if (!campo) return;
    campo.value = `const SENHA_ADMIN = "${SENHA_ADMIN}";\n\nlet servicos = ${JSON.stringify(servicos, null, 4)};\n\nlet canais = ${JSON.stringify(canais, null, 4)};`;
}

function atualizarCanalVisual() {
    const escolhido = document.querySelector('input[name="canalContato"]:checked').value;
    const btn = document.getElementById("btnEnviarContato");
    const cards = document.querySelectorAll(".canal-card");

    cards.forEach((card) => {
        const input = card.querySelector('input[name="canalContato"]');
        card.classList.toggle("ativo", input.checked);
    });

    btn.textContent = escolhido === "gmail" ? "Enviar via Gmail" : "Enviar via WhatsApp";
}

function copiarScriptCompleto() {
    const campo = document.getElementById("codigoExportado");
    const textoPronto = `const SENHA_ADMIN = "${SENHA_ADMIN}";\n\nlet servicos = ${JSON.stringify(servicos, null, 4)};\n\nlet canais = ${JSON.stringify(canais, null, 4)};`;
    campo.value = textoPronto;
    navigator.clipboard.writeText(textoPronto).then(() => {
        alert("Trecho atualizado copiado! Substitua as 3 primeiras declarações do seu script.js no GitHub e faça Commit para todos verem.");
    });
}

document.getElementById("formOrcamento").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const contatoCliente = document.getElementById("contatoCliente").value.trim();
    const tipoTranca = document.getElementById("tipoTranca").value;
    const mensagem = document.getElementById("mensagem").value.trim();
    const canal = document.querySelector('input[name="canalContato"]:checked').value;

    const textoResumo =
        `Olá! Gostaria de solicitar um orçamento no Estilos Entrelaçados.\n` +
        `Nome: ${nome}\n` +
        `Contato do cliente: ${contatoCliente}\n` +
        `Modelo/Valor: ${tipoTranca}\n` +
        `Detalhes: ${mensagem || "Não informado"}`;

    if (canal === "whatsapp") {
        const urlWhats = `https://wa.me/${canais.whatsapp}?text=${encodeURIComponent(textoResumo)}`;
        window.open(urlWhats, "_blank");
    } else {
        const assunto = encodeURIComponent(`Orçamento de Tranças - ${nome}`);
        const corpo = encodeURIComponent(textoResumo);
        const urlGmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(canais.gmail)}&su=${assunto}&body=${corpo}`;
        window.open(urlGmail, "_blank");
    }
});

renderizarServicos();
atualizarCanalVisual();
