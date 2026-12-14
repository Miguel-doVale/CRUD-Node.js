const mysql = require('mysql');
process.loadEnvFile(`${__dirname}/../.env`);

const conexao = mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'miguelv_admin',
    password: process.env.DB_PASSWORD,
    database: 'controle_atendimento'
})

module.exports = conexao;