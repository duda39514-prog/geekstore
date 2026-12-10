const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById('btnCadastrar')
const btnCancelar = document.getElementById('btnCancelar')
const modal = document.getElementById('modalCadastro')
const form = document.getElementById('formGame')
const lista = document.getElementById('listarJogos')
const mensagemVazia = document.getElementById('mensagemVazia')

let idEditando = null

btnCadastrar.addEventListener('click', () => {
    modal.showModal()
})

btnCancelar.addEventListener('click', () => {
    modal.close()
})

modal.addEventListener("close", () => {
    idEditando = null
    form.reset()
})

// Lê os campos do formulário e monta o objeto
function lerFormulario() {
    const condicao = document.querySelector('input[name="condicao"]:checked')

    return {
        titulo: document.getElementById('titulo').value.trim(),
        categoria: document.getElementById('categoria').value,
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value.trim() || null,
        quantidade: document.getElementById('quantidade').value
            ? Number(document.getElementById('quantidade').value)
            : 0,
        data_lancamento: document.getElementById('data').value || null,
        condicao: condicao ? condicao.value : null,
        imagem: document.getElementById('imagem').value.trim(),
        preco: Number(document.getElementById('preco').value)
    }
}

async function carregarJogos() {
    try {
        const resposta = await fetch(`${API_URL}/listar`)
        const jogos = await resposta.json()

        lista.innerHTML = ""

        if (jogos.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        jogos.forEach(jogo => {
            criarCard(
                jogo.titulo,
                jogo.categoria,
                jogo.descricao,
                jogo.condicao,
                jogo.imagem_url,
                jogo.preco,
                jogo.quantidade,
                jogo.id
            )
        })

    } catch (erro) {
        console.error("Erro ao carregar jogos:", erro)
        alert("Não foi possível conectar ao servidor")
    }
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    if (idEditando) {
        await atualizarJogo(idEditando)
    } else {
        await cadastrarJogo()
    }
})

async function cadastrarJogo() {
    const novoJogo = lerFormulario()

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoJogo)
        })

        if (resposta.ok) {
            form.reset()
            modal.close()
            carregarJogos()
        } else {
            alert("Erro ao salvar jogo. Verificar database")
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarJogo(id) {
    const jogoAtualizado = lerFormulario()

    try {
        const resposta = await fetch(API_URL + '/atualizar/' + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(jogoAtualizado)
        })

        if (resposta.ok) {
            modal.close()
            carregarJogos()
        } else {
            const mensagem = await resposta.text()
            alert("Erro ao atualizar o jogo: " + mensagem)
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function deletarJogo(id) {
    if (!confirm("Tem certeza que quer excluir este jogo?")) return

    try {
        const resposta = await fetch(API_URL + "/deletar/" + id, {
            method: "DELETE"
        })

        if (resposta.ok) {
            carregarJogos()
        } else {
            const mensagem = await resposta.text()
            alert("Erro ao deletar jogo: " + mensagem)
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

function criarCard(titulo, categoria, descricao, condicao, imagem, preco, quantidade, id) {
    const card = document.createElement('article')
    card.classList.add('card-disco')

    const capa = document.createElement('div')
    capa.classList.add('capa')

    const imagemCapa = document.createElement('img')
    imagemCapa.src = imagem
    imagemCapa.alt = 'Capa de ' + titulo
    capa.appendChild(imagemCapa)

    const info = document.createElement('div')
    info.classList.add('info-disco')

    const nomeJogo = document.createElement('h3')
    nomeJogo.textContent = titulo

    const nomeCategoria = document.createElement('p')
    nomeCategoria.textContent = 'Categoria: ' + categoria

    const textoDescricao = document.createElement('p')
    textoDescricao.classList.add('descricao')
    textoDescricao.textContent = descricao

    const textoCondicao = document.createElement('p')
    textoCondicao.textContent = 'Condição: ' + (condicao || '—')

    const estoque = document.createElement('p')
    estoque.textContent = 'Estoque: ' + quantidade

    const valor = document.createElement('strong')
    valor.classList.add('preco')
    valor.textContent = preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })

    const acoesCard = document.createElement('div')
    acoesCard.classList.add('acoes-card')

    const btnEditar = document.createElement('button')
    btnEditar.type = 'button'
    btnEditar.classList.add('btn-editar')
    btnEditar.textContent = "Editar"

    btnEditar.addEventListener("click", () => {
        idEditando = id

        document.getElementById("titulo").value = titulo
        document.getElementById("categoria").value = categoria
        document.getElementById("descricao").value = descricao
        document.getElementById("imagem").value = imagem
        document.getElementById("preco").value = preco
        document.getElementById("quantidade").value = quantidade

        const radio = document.querySelector(`input[name="condicao"][value="${condicao}"]`)
        if (radio) radio.checked = true

        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"

    btnExcluir.addEventListener("click", () => {
        deletarJogo(id)
    })

    acoesCard.append(btnEditar, btnExcluir)

    info.append(nomeJogo, nomeCategoria, textoDescricao, textoCondicao, estoque, valor, acoesCard)

    card.append(capa, info)

    lista.append(card)
}

carregarJogos()
