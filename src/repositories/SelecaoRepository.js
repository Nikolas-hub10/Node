//promisse pra acessar o banco

import conexao from "../database/conexao.js"

const connection = mysql.createConnection({
    host: 'localhost',
    port: '3306',
    user: 'root',
    password: '',
    database: 'bd_copa'
});

class SelecaoRepository {

    // método pra centralizar as queries no banco
    executarQuery(sql, valores = '', mensagemErro = 'Erro ao realizar a operação') {
        return new Promise((resolve, reject) => {
            conexao.query(sql, valores, (erro, resultado) => {
                if (erro) return reject(mensagemErro)
                return resolve(resultado)
            })
        })
    }

    async findAll() {
        const sql = "SELECT * FROM dbselecao.bdcopa;"
        const resultado = await this.executarQuery(sql, 'Não foi possível listar')
        return resultado
    }

    async findById(id) {
        const sql = "SELECT * FROM dbselecao.bdcopa WHERE id=?;"
        const resultado = await this.executarQuery(sql, id, 'Não foi possível localizar')
        return resultado
    }

    async create(selecao) {
        const sql = "INSERT INTO dbselecao.bdcopa SET ?;"
        const resultado = await this.executarQuery(sql, selecao, 'Não foi possível cadastrar')
        return resultado
    }

    async update(selecao, id) {
        const sql = "UPDATE dbselecao.bdcopa SET ? WHERE id=?;"
        const resultado = await this.executarQuery(sql, [selecao, id], 'Não foi possível atualizar')
        return resultado
    }

    async delete(id) {
        const sql = "DELETE FROM dbselecao.bdcopa WHERE id=?;"
        const resultado = await this.executarQuery(sql, id, 'Não foi possível apagar')
        return resultado
    }
}

export default new SelecaoRepository()