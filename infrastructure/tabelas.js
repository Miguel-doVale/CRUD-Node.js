class Tabelas{
    init(conexao){
        this.conexao = conexao;
        this.criarTabelaAtendimentos();
    }

    criarTabelaAtendimentos(){
        const sql =
        `
        CREATE TABLE IF NOT EXISTS atendimentos (
        id INT NOT NULL AUTO_INCREMENT primary key,
        DATA DATE,
        servico VARCHAR(100),
        cliente VARCHAR(100),
        STATUS ENUM("pendente", "realizado", "cancelado") DEFAULT "pendente"
    );
        `
        this.conexao.query(sql, (error) =>{
            if(error){
                console.log("Eita deu erro na hora de criar a tabela atendimentos");
                console.log(error.message);
                return;
            }
            console.log("Show criou a tabela com sucesso...")
        })
    }
}

module.exports = new Tabelas();