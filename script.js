const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCancelar = document.getElementById("btnCancelar")
const modal = document.getElementById("modalCadastro")
const form = document.getElementById("formGame")
const lista = document.getElementById("listarJogos")
const mensagemVazia = document.getElementById("mensagemVazia")

let idEditando = null

btnCadastrar.addEventListener("click", () => {
    idEditando = null
    form.reset()
    modal.showModal()
})

btnCancelar.addEventListener("click", () => {
    modal.close()
})

modal.addEventListener("close", () => {
    idEditando = null
    form.reset()
})

async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        if (!resposta.ok) {
            throw new Error("Falha ao buscar jogos")
        }
        const produtos = await resposta.json()
        lista.innerHTML = ""

        if (produtos.length === 0) {
            mensagemVazia.hidden = false
            return
        }

        mensagemVazia.hidden = true
        produtos.forEach(jogo => {
            criarCard(jogo)
        })
    } catch (erro) {
        console.error("Erro ao carregar jogos: ", erro)
        alert("Não foi possível conectar ao servidor")
    }
}

form.addEventListener("submit", async (evento) => {
    evento.preventDefault()

    if (idEditando !== null) {
        await atualizarProduto(idEditando)
    } else {
        await cadastrarProduto()
    }
})

function obterDadosFormulario() {
    const condicaoSelecionada = document.querySelector('input[name="condicao"]:checked')

    return {
        nome: document.getElementById("titulo").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem").value.trim(),
        data_lancamento: document.getElementById("data").value.trim(),
        condicao: condicaoSelecionada ? condicaoSelecionada.value : "",
        destaque: false
    }
}

async function cadastrarProduto() {
    const novoJogo = obterDadosFormulario()

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoJogo)
        })

        if (resposta.ok) {
            form.reset()
            modal.close()
            carregarProdutos()
        } else {
            alert("Erro ao salvar jogo. Verifique o banco de dados.")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarProduto(id) {
    const jogoAtualizado = obterDadosFormulario()

    try {
        const resposta = await fetch(API_URL + `/atualizar/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jogoAtualizado)
        })

        if (resposta.ok) {
            modal.close()
            carregarProdutos()
        } else {
            alert("Erro ao atualizar jogo. Verifique o banco de dados.")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function deletarProduto(id) {
    try {
        const resposta = await fetch(API_URL + `/deletar/${id}`, {
            method: "DELETE"
        })

        if (resposta.ok) {
            carregarProdutos()
        } else {
            alert("Erro ao excluir jogo.")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

function criarCard(produto) {
    const {
        id,
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        data_cadastro
    } = produto

    const card = document.createElement("article")
    card.classList.add("card-disco")

    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem_url
    imagemCapa.alt = nome
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-disco")

    const titulo = document.createElement("h3")
    titulo.textContent = nome
    titulo.classList.add("titulo")

    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "Categoria: " + categoria

    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "Marca: " + marca

    const valor = document.createElement("strong")
    valor.textContent = Number(preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
    valor.classList.add("valor")

    const descricaoProduto = document.createElement("p")
    descricaoProduto.textContent = "Descrição: " + descricao

    const dataLancamento = document.createElement("p")
    dataLancamento.textContent = "Data de Lançamento: " + String(data_lancamento).slice(0, 10)

    const condicaoProduto = document.createElement("p")
    condicaoProduto.textContent = "Condição: " + condicao

    const quantidadeProduto = document.createElement("p")
    quantidadeProduto.textContent = "Quantidade disponível: " + quantidade

    const datacadastro = document.createElement("p")
    datacadastro.textContent = "Data de Cadastro: " + (data_cadastro ? String(data_cadastro).slice(0, 10) : "")

    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"
    btnEditar.addEventListener("click", () => {
        idEditando = id
        document.getElementById("titulo").value = nome
        document.getElementById("categoria").value = categoria
        document.getElementById("marca").value = marca
        document.getElementById("imagem").value = imagem_url
        document.getElementById("preco").value = preco
        document.getElementById("quantidade").value = quantidade
        document.getElementById("descricao").value = descricao
        document.getElementById("data").value = String(data_lancamento).slice(0, 10)

        const radioCondicao = document.querySelector(`input[name="condicao"][value="${condicao}"]`)
        if (radioCondicao) {
            radioCondicao.checked = true
        }

        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"
    btnExcluir.addEventListener("click", () => deletarProduto(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(
        titulo,
        nomeCategoria,
        nomeMarca,
        descricaoProduto,
        dataLancamento,
        condicaoProduto,
        quantidadeProduto,
        datacadastro,
        valor
    )
    card.append(capa, info, acoesCard)
    lista.append(card)
}

carregarProdutos()
