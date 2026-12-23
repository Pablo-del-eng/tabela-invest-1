
const nome = document.getElementById("name");
const preco = document.getElementById("price");
const quantidade = document.getElementById("quantity");

const buy = document.getElementById("compras");
const sell = document.getElementById("vendas");

const historico = document.getElementById("historico");
const sugestoes = document.getElementById("sugestoes");

// Armazena todas as operações realizadas
const operacoes = [];

let tipoSelecionado = "";


// 1. BUSCAR ATIVOS JÁ CADASTRADOS

function buscarAtivos() {

    const ativos = [];

    operacoes.forEach(function(operacao) {

        if (!ativos.includes(operacao.ativo)) {
            ativos.push(operacao.ativo);
        }

    });

    return ativos;
}


// 2. CALCULAR QUANTIDADE ATUAL DO ATIVO

function quantidadeAtual(ativo) {

    let total = 0;

    operacoes.forEach(function(operacao) {

        if (operacao.ativo === ativo) {

            if (operacao.tipo === "COMPRA") {
                total += operacao.quantidade;
            }

            if (operacao.tipo === "VENDA") {
                total -= operacao.quantidade;
            }

        }

    });

    return total;
}


// 3. MOSTRAR SUGESTÕES ENQUANTO DIGITA

nome.addEventListener("input", function() {

    const digitado = nome.value.trim().toUpperCase();

    sugestoes.innerHTML = "";

    if (digitado === "") {
        return;
    }

    const ativos = buscarAtivos();

    const encontrados = ativos.filter(function(ativo) {

        return ativo.includes(digitado);

    });

    encontrados.forEach(function(ativo) {

        const opcao = document.createElement("div");

        opcao.classList.add("sugestao");

        opcao.textContent = ativo;

        opcao.addEventListener("click", function() {

            selecionarAtivo(ativo);

        });

        sugestoes.appendChild(opcao);

    });

});


// 4. SELECIONAR ATIVO E RECUPERAR INFORMAÇÕES

function selecionarAtivo(ativo) {

    nome.value = ativo;

    const ultimaOperacao = operacoes
        .filter(function(op) {
            return op.ativo === ativo;
        })
        .at(-1);

    preco.value = ultimaOperacao.preco;

    if (tipoSelecionado === "VENDA") {

        quantidade.value = quantidadeAtual(ativo);

    } else {

        quantidade.value = "";

    }

    sugestoes.innerHTML = "";

}


// 5. REGISTRAR COMPRA OU VENDA

function registrarOperacao(tipo) {

    const ativo = nome.value.trim().toUpperCase();
    const valor = Number(preco.value);
    const qtd = Number(quantidade.value);

    // Verificar campos vazios

    if (
        ativo === "" ||
        preco.value === "" ||
        quantidade.value === ""
    ) {

        alert("Preencha todos os campos!");

        return;

    }

    // Verificar valores inválidos

    if (valor <= 0 || qtd <= 0) {

        alert("Preço e quantidade devem ser maiores que zero!");

        return;

    }

    // Impedir venda de quantidade superior à disponível

    if (tipo === "VENDA" && qtd > quantidadeAtual(ativo)) {

        alert("Você não possui essa quantidade de cotas!");

        return;

    }

    // Criar objeto da operação

    const operacao = {

        tipo: tipo,
        ativo: ativo,
        preco: valor,
        quantidade: qtd

    };

    // Armazenar operação

    operacoes.push(operacao);


    // Criar nova linha no histórico

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${operacao.tipo}</td>
        <td>${operacao.ativo}</td>
        <td>R$ ${operacao.preco.toFixed(2)}</td>
        <td>${operacao.quantidade}</td>
    `;

    historico.appendChild(linha);


    // Limpar campos

    nome.value = "";
    preco.value = "";
    quantidade.value = "";

    sugestoes.innerHTML = "";

}


// 6. BOTÃO DE COMPRA

buy.addEventListener("click", function() {

    tipoSelecionado = "COMPRA";

    registrarOperacao("COMPRA");

});


// 7. BOTÃO DE VENDA

sell.addEventListener("click", function() {

    tipoSelecionado = "VENDA";

    registrarOperacao("VENDA");

});
