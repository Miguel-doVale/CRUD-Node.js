const router = require('../routers/index');
const conexao = require("../infrastructure/conexao");
const tabelas = require("../infrastructure/tabelas");

module.exports = (app, express) => {
    router(app, express);
tabelas.init(conexao);
}