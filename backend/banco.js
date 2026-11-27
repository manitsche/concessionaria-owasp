const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const caminhoBanco = path.join(__dirname, 'concessionaria.db');

let db;

async function conectarBanco() {
    const SQL = await initSqlJs();

    if (fs.existsSync(caminhoBanco)) {
        const arquivo = fs.readFileSync(caminhoBanco);
        db = new SQL.Database(arquivo);
    } else {
        db = new SQL.Database();
    }

    db.run(`
        CREATE TABLE IF NOT EXISTS Carros (
            idcarro INTEGER PRIMARY KEY AUTOINCREMENT,
            marca TEXT NOT NULL,
            modelo TEXT NOT NULL,
            ano INTEGER NOT NULL,
            cor TEXT NOT NULL,
            placa TEXT NOT NULL UNIQUE,
            preco REAL NOT NULL,
            status TEXT NOT NULL DEFAULT 'Disponível'
        );

        CREATE TABLE IF NOT EXISTS Clientes (
            idcliente INTEGER PRIMARY KEY AUTOINCREMENT,
            nomecliente TEXT NOT NULL,
            cpfcliente TEXT NOT NULL UNIQUE,
            telefonecliente TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS Vendedores (
            idvendedor INTEGER PRIMARY KEY AUTOINCREMENT,
            nomevendedor TEXT NOT NULL,
            cpfvendedor TEXT NOT NULL UNIQUE,
            telefonevendedor TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS Vendas (
            idvenda INTEGER PRIMARY KEY AUTOINCREMENT,
            idcarro INTEGER NOT NULL,
            idcliente INTEGER NOT NULL,
            idvendedor INTEGER NOT NULL,
            datavenda TEXT NOT NULL,
            FOREIGN KEY (idcarro) REFERENCES Carros(idcarro),
            FOREIGN KEY (idcliente) REFERENCES Clientes(idcliente),
            FOREIGN KEY (idvendedor) REFERENCES Vendedores(idvendedor)
        );
    `);

    salvarBanco();

    console.log('Banco de dados conectado e tabelas verificadas.');
}

function salvarBanco() {
    const dados = db.export();
    const buffer = Buffer.from(dados);
    fs.writeFileSync(caminhoBanco, buffer);
}

module.exports = {
    conectarBanco,
    salvarBanco,
    get db() {
        return db;
    }
};