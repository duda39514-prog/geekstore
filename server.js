const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_discoteca",
})

db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar o mysql:", erro)
    } else {
        console.log("Conectado ao BD com sucesso!")
    }
})

// Listar jogos
const mostrarJogos = (req, res) => {
    const sql = `SELECT id, titulo, categoria, descricao, marca, quantidade,
                        data_lancamento, condicao, imagem_url, preco
                 FROM jogos`

    db.query(sql, (erro, resultados) => {
        if (erro) return res.status(500).send("Erro ao consultar o BD")
        res.send(resultados)
    })
}

// Cadastrar jogo
const novoJogo = (req, res) => {
    const { titulo, categoria, descricao, marca, quantidade, data_lancamento, condicao, imagem, preco } = req.body

    if (!titulo || !categoria || !descricao || !condicao || !imagem || !preco) {
        return res.status(400).send("Erro: Preencha todos os campos obrigatórios")
    }

    const sql = `INSERT INTO jogos
                 (titulo, categoria, descricao, marca, quantidade, data_lancamento, condicao, imagem_url, preco)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`

    const valores = [
        titulo, categoria, descricao, marca || null,
        quantidade || 0, data_lancamento || null, condicao, imagem, preco
    ]

    db.query(sql, valores, (erro) => {
        if (erro) {
            console.error(erro)
            return res.status(500).send("Erro ao inserir jogo")
        }
        res.send("Jogo cadastrado com sucesso")
    })
}

// Atualizar jogo
const atualizarJogo = (req, res) => {
    const { id } = req.params
    const { titulo, categoria, descricao, marca, quantidade, data_lancamento, condicao, imagem, preco } = req.body

    if (!titulo || !categoria || !descricao || !condicao || !imagem || !preco) {
        return res.status(400).send("Erro: Preencha todos os campos obrigatórios")
    }

    const sql = `UPDATE jogos SET
                 titulo = ?, categoria = ?, descricao = ?, marca = ?, quantidade = ?,
                 data_lancamento = ?, condicao = ?, imagem_url = ?, preco = ?
                 WHERE id = ?`

    const valores = [
        titulo, categoria, descricao, marca || null,
        quantidade || 0, data_lancamento || null, condicao, imagem, preco, id
    ]

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            console.error(erro)
            return res.status(500).send("Erro ao atualizar jogo")
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Jogo não encontrado")
        }
        res.send("Jogo atualizado com sucesso")
    })
}

// Deletar jogo
const deletarJogo = (req, res) => {
    const { id } = req.params
    const sql = "DELETE FROM jogos WHERE id = ?"

    db.query(sql, [id], (erro, resultado) => {
        if (erro) return res.status(500).send("Erro ao deletar jogo")
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Jogo não encontrado")
        }
        res.send("Jogo deletado com sucesso")
    })
}

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const porta = 3000

app.get("/listar", mostrarJogos)
app.post("/cadastrar", novoJogo)
app.put("/atualizar/:id", atualizarJogo)
app.delete("/deletar/:id", deletarJogo)

app.listen(porta, () => {
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})
