const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const { conectarBanco, salvarBanco } = require('./banco');

const app = express();
const PORTA = 3000;

// Controle de segurança e políticas de permissão enviadas pelo servidor no cabeçalho HTTP

/*
app.use(helmet());

app.use((req, res, next) => {
    res.setHeader(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
    );

    next();
});
*/

app.use(cors());

/*
app.use(cors({
    origin: 'http://localhost:3000'
}));
*/

app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
}); 

// Métodos referentes a carros

// Listar todos os carros
app.get('/listarcarros', (req, res) => {
    const { db } = require('./banco');

    try {
        const resultado = db.exec(`
            SELECT idcarro, marca, modelo, ano, cor, placa, preco, status
            FROM Carros
            WHERE status = 'Disponível'
            ORDER BY idcarro DESC
        `);

        const carros = resultado.length > 0
            ? resultado[0].values.map(linha => ({
                idcarro: linha[0],
                marca: linha[1],
                modelo: linha[2],
                ano: linha[3],
                cor: linha[4],
                placa: linha[5],
                preco: linha[6],
                status: linha[7]
            }))
            : [];

        res.json(carros);

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar carros.' });
    }
});

// Cadastrar um carro
app.post('/cadastrarcarro', (req, res) => {
    const { db } = require('./banco');
    const { marca, modelo, ano, cor, placa, preco } = req.body;

    if (!marca || !modelo || !ano || !cor || !placa || preco === undefined) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do carro.'
        });
    }

    if (!Number.isInteger(Number(ano)) || Number(ano) < 1900 || Number(ano) > 2100) {
        return res.status(400).json({ erro: 'Ano inválido.' });
    }

    if (!Number.isFinite(Number(preco)) || Number(preco) <= 0) {
        return res.status(400).json({ erro: 'Preço inválido.' });
    }

    try {
        const comando = db.prepare(`
            INSERT INTO Carros (marca, modelo, ano, cor, placa, preco)
            VALUES (?, ?, ?, ?, ?, ?)
        `);

        comando.run([
            marca.trim(),
            modelo.trim(),
            Number(ano),
            cor.trim(),
            placa.trim().toUpperCase(),
            Number(preco)
        ]);

        comando.free();
        salvarBanco();

        res.status(201).json({
            mensagem: 'Carro cadastrado com sucesso.'
        });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível cadastrar o carro. Verifique se a placa já existe.'
        });
    }
});

// Atualizar um carro
app.put('/atualizarcarro/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;
    const { marca, modelo, ano, cor, placa, preco, status } = req.body;

    if (!marca || !modelo || !ano || !cor || !placa || preco === undefined) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do carro.'
        });
    }

    if (!Number.isInteger(Number(ano)) || Number(ano) < 1900 || Number(ano) > 2100) {
        return res.status(400).json({ erro: 'Ano inválido.' });
    }

    if (!Number.isFinite(Number(preco)) || Number(preco) <= 0) {
        return res.status(400).json({ erro: 'Preço inválido.' });
    }

    try {
        const comando = db.prepare(`
            UPDATE Carros
            SET marca = ?, modelo = ?, ano = ?, cor = ?,
                placa = ?, preco = ?, status = ?
            WHERE idcarro = ?
        `);

        comando.run([
            marca.trim(),
            modelo.trim(),
            Number(ano),
            cor.trim(),
            placa.trim().toUpperCase(),
            Number(preco),
            status || 'Disponível',
            Number(id)
        ]);

        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Carro não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Carro atualizado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível atualizar o carro. Verifique os dados e a placa.'
        });
    }
});

// Deletar um carro
app.delete('/deletarcarro/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;

    try {
        const comando = db.prepare(`
            DELETE FROM Carros
            WHERE idcarro = ?
        `);

        comando.run([Number(id)]);
        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Carro não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Carro deletado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível deletar o carro. Ele pode estar vinculado a uma venda.'
        });
    }
});

// Metodos referentes a clientes

// Listar todos os clientes
app.get('/listarclientes', (req, res) => {
    const { db } = require('./banco');

    try {
        const resultado = db.exec(`
            SELECT
                idcliente,
                nomecliente AS nome,
                cpfcliente AS cpf,
                telefonecliente AS telefone
            FROM Clientes
            ORDER BY idcliente DESC
        `);

        const clientes = resultado.length > 0
            ? resultado[0].values.map(linha => ({
                idcliente: linha[0],
                nome: linha[1],
                cpf: linha[2],
                telefone: linha[3]
            }))
            : [];

        res.json(clientes);

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar clientes.' });
    }
});

// Cadastrar um cliente
app.post('/cadastrarcliente', (req, res) => {
    const { db } = require('./banco');
    const { nome, cpf, telefone } = req.body;

    if (!nome || !cpf || !telefone) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do cliente.'
        });
    }

    try {
        const comando = db.prepare(`
            INSERT INTO Clientes (nomecliente, cpfcliente, telefonecliente)
            VALUES (?, ?, ?)
        `);

        comando.run([
            nome.trim(),
            cpf.trim(),
            telefone.trim()
        ]);

        comando.free();
        salvarBanco();

        res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso.'
        });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível cadastrar o cliente. Verifique se o CPF já existe.'
        });
    }
});

// Atualizar um cliente
app.put('/atualizarcliente/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;
    const { nome, cpf, telefone } = req.body;

    if (!nome || !cpf || !telefone) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do cliente.'
        });
    }

    try {
        const comando = db.prepare(`
            UPDATE Clientes
            SET nomecliente = ?, cpfcliente = ?, telefonecliente = ?
            WHERE idcliente = ?
        `);

        comando.run([
            nome.trim(),
            cpf.trim(),
            telefone.trim(),
            Number(id)
        ]);

        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Cliente atualizado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível atualizar o cliente. Verifique se o CPF já existe.'
        });
    }
});

// Deletar um cliente
app.delete('/deletarcliente/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;

    try {
        const comando = db.prepare(`
            DELETE FROM Clientes
            WHERE idcliente = ?
        `);

        comando.run([Number(id)]);
        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Cliente deletado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível deletar o cliente. Ele pode estar vinculado a uma venda.'
        });
    }
});

// Metodos referentes a vendedores

// Listar todos os vendedores
app.get('/listarvendedores', (req, res) => {
    const { db } = require('./banco');

    try {
        const resultado = db.exec(`
            SELECT
                idvendedor,
                nomevendedor AS nome,
                cpfvendedor AS cpf,
                telefonevendedor AS telefone
            FROM Vendedores
            ORDER BY idvendedor DESC
        `);

        const vendedores = resultado.length > 0
            ? resultado[0].values.map(linha => ({
                idvendedor: linha[0],
                nome: linha[1],
                cpf: linha[2],
                telefone: linha[3]
            }))
            : [];

        res.json(vendedores);

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar vendedores.' });
    }
});

// Cadastrar um vendedor
app.post('/cadastrarvendedor', (req, res) => {
    const { db } = require('./banco');
    const { nome, cpf, telefone } = req.body;

    if (!nome || !cpf || !telefone) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do vendedor.'
        });
    }

    try {
        const comando = db.prepare(`
            INSERT INTO Vendedores (nomevendedor, cpfvendedor, telefonevendedor)
            VALUES (?, ?, ?)
        `);

        comando.run([
            nome.trim(),
            cpf.trim(),
            telefone.trim()
        ]);

        comando.free();
        salvarBanco();

        res.status(201).json({
            mensagem: 'Vendedor cadastrado com sucesso.'
        });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível cadastrar o vendedor. Verifique se o CPF já existe.'
        });
    }
});

// Atualizar um vendedor
app.put('/atualizarvendedor/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;
    const { nome, cpf, telefone } = req.body;

    if (!nome || !cpf || !telefone) {
        return res.status(400).json({
            erro: 'Preencha todos os campos do vendedor.'
        });
    }

    try {
        const comando = db.prepare(`
            UPDATE Vendedores
            SET nomevendedor = ?, cpfvendedor = ?, telefonevendedor = ?
            WHERE idvendedor = ?
        `);

        comando.run([
            nome.trim(),
            cpf.trim(),
            telefone.trim(),
            Number(id)
        ]);

        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Vendedor não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Vendedor atualizado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível atualizar o vendedor. Verifique se o CPF já existe.'
        });
    }
});

// Deletar um vendedor
app.delete('/deletarvendedor/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;

    try {
        const comando = db.prepare(`
            DELETE FROM Vendedores
            WHERE idvendedor = ?
        `);

        comando.run([Number(id)]);
        comando.free();

        if (db.getRowsModified() === 0) {
            return res.status(404).json({ erro: 'Vendedor não encontrado.' });
        }

        salvarBanco();

        res.json({ mensagem: 'Vendedor deletado com sucesso.' });

    } catch (erro) {
        res.status(400).json({
            erro: 'Não foi possível deletar o vendedor. Ele pode estar vinculado a uma venda.'
        });
    }
});

// Metodos referentes a vendas

// Listar todas as vendas
app.get('/listarvendas', (req, res) => {
    const { db } = require('./banco');

    try {
        const resultado = db.exec(`
            SELECT
                Vendas.idvenda,
                Vendas.idcarro,
                Carros.marca,
                Carros.modelo,
                Vendas.idcliente,
                Clientes.nomecliente,
                Vendas.idvendedor,
                Vendedores.nomevendedor,
                Vendas.datavenda
            FROM Vendas
            INNER JOIN Carros ON Vendas.idcarro = Carros.idcarro
            INNER JOIN Clientes ON Vendas.idcliente = Clientes.idcliente
            INNER JOIN Vendedores ON Vendas.idvendedor = Vendedores.idvendedor
            ORDER BY Vendas.idvenda DESC
        `);

        const vendas = resultado.length > 0
            ? resultado[0].values.map(linha => ({
                idvenda: linha[0],
                idcarro: linha[1],
                marca: linha[2],
                modelo: linha[3],
                idcliente: linha[4],
                nomecliente: linha[5],
                idvendedor: linha[6],
                nomevendedor: linha[7],
                datavenda: linha[8]
            }))
            : [];

        res.json(vendas);

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar vendas.' });
    }
});

// Cadastrar uma venda
app.post('/cadastrarvenda', (req, res) => {
    const { db } = require('./banco');
    const { idcarro, idcliente, idvendedor } = req.body;

    if (!idcarro || !idcliente || !idvendedor) {
        return res.status(400).json({
            erro: 'Informe o carro, o cliente e o vendedor.'
        });
    }

    try {
        const carro = db.prepare(`
            SELECT status FROM Carros WHERE idcarro = ?
        `);

        carro.bind([Number(idcarro)]);

        const carroExiste = carro.step()
            ? carro.getAsObject()
            : null;

        carro.free();

        if (!carroExiste) {
            return res.status(404).json({ erro: 'Carro não encontrado.' });
        }

        if (carroExiste.status !== 'Disponível') {
            return res.status(400).json({
                erro: 'Este carro não está disponível para venda.'
            });
        }

        const verificarCliente = db.prepare(`
            SELECT idcliente FROM Clientes WHERE idcliente = ?
        `);

        verificarCliente.bind([Number(idcliente)]);
        const clienteExiste = verificarCliente.step();
        verificarCliente.free();

        if (!clienteExiste) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        const verificarVendedor = db.prepare(`
            SELECT idvendedor FROM Vendedores WHERE idvendedor = ?
        `);

        verificarVendedor.bind([Number(idvendedor)]);
        const vendedorExiste = verificarVendedor.step();
        verificarVendedor.free();

        if (!vendedorExiste) {
            return res.status(404).json({ erro: 'Vendedor não encontrado.' });
        }

        const dataVenda = new Date().toISOString();

        db.run(`
            INSERT INTO Vendas (idcarro, idcliente, idvendedor, datavenda)
            VALUES (?, ?, ?, ?)
        `, [
            Number(idcarro),
            Number(idcliente),
            Number(idvendedor),
            dataVenda
        ]);

        db.run(`
            UPDATE Carros
            SET status = 'Vendido'
            WHERE idcarro = ?
        `, [Number(idcarro)]);

        salvarBanco();

        res.status(201).json({
            mensagem: 'Venda cadastrada com sucesso.'
        });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao cadastrar venda.' });
    }
});

// Atualizar uma venda
app.put('/atualizarvenda/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;
    const { idcarro, idcliente, idvendedor } = req.body;

    if (!idcarro || !idcliente || !idvendedor) {
        return res.status(400).json({
            erro: 'Informe o carro, o cliente e o vendedor.'
        });
    }

    try {
        const vendaAtual = db.prepare(`
            SELECT idcarro FROM Vendas WHERE idvenda = ?
        `);

        vendaAtual.bind([Number(id)]);

        const venda = vendaAtual.step()
            ? vendaAtual.getAsObject()
            : null;

        vendaAtual.free();

        if (!venda) {
            return res.status(404).json({ erro: 'Venda não encontrada.' });
        }

        const verificarCarro = db.prepare(`
            SELECT status FROM Carros WHERE idcarro = ?
        `);

        verificarCarro.bind([Number(idcarro)]);

        const carro = verificarCarro.step()
            ? verificarCarro.getAsObject()
            : null;

        verificarCarro.free();

        if (!carro) {
            return res.status(404).json({ erro: 'Carro não encontrado.' });
        }

        if (Number(idcarro) !== venda.idcarro && carro.status !== 'Disponível') {
            return res.status(400).json({
                erro: 'Este carro não está disponível.'
            });
        }

        const cliente = db.prepare(`
            SELECT idcliente FROM Clientes WHERE idcliente = ?
        `);

        cliente.bind([Number(idcliente)]);
        const clienteExiste = cliente.step();
        cliente.free();

        if (!clienteExiste) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        const vendedor = db.prepare(`
            SELECT idvendedor FROM Vendedores WHERE idvendedor = ?
        `);

        vendedor.bind([Number(idvendedor)]);
        const vendedorExiste = vendedor.step();
        vendedor.free();

        if (!vendedorExiste) {
            return res.status(404).json({ erro: 'Vendedor não encontrado.' });
        }

        db.run(`
            UPDATE Vendas
            SET idcarro = ?, idcliente = ?, idvendedor = ?
            WHERE idvenda = ?
        `, [
            Number(idcarro),
            Number(idcliente),
            Number(idvendedor),
            Number(id)
        ]);

        if (Number(idcarro) !== venda.idcarro) {
            db.run(`
                UPDATE Carros
                SET status = 'Disponível'
                WHERE idcarro = ?
            `, [venda.idcarro]);

            db.run(`
                UPDATE Carros
                SET status = 'Vendido'
                WHERE idcarro = ?
            `, [Number(idcarro)]);
        }

        salvarBanco();

        res.json({ mensagem: 'Venda atualizada com sucesso.' });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar venda.' });
    }
});

// Deletar uma venda
app.delete('/deletarvenda/:id', (req, res) => {
    const { db } = require('./banco');
    const { id } = req.params;

    try {
        const vendaAtual = db.prepare(`
            SELECT idcarro FROM Vendas WHERE idvenda = ?
        `);

        vendaAtual.bind([Number(id)]);

        const venda = vendaAtual.step()
            ? vendaAtual.getAsObject()
            : null;

        vendaAtual.free();

        if (!venda) {
            return res.status(404).json({ erro: 'Venda não encontrada.' });
        }

        db.run('DELETE FROM Vendas WHERE idvenda = ?', [Number(id)]);

        db.run(`
            UPDATE Carros
            SET status = 'Disponível'
            WHERE idcarro = ?
        `, [venda.idcarro]);

        salvarBanco();

        res.json({ mensagem: 'Venda deletada com sucesso.' });

    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao deletar venda.' });
    }
});

// Inicialização do servidor

async function iniciarServidor() {
    try {
        await conectarBanco();

        app.listen(PORTA, () => {
            console.log(`Servidor rodando em http://localhost:${PORTA} 🚗`);
        });

    } catch (erro) {
        console.error('Erro ao iniciar o servidor:', erro);
    }
}

iniciarServidor();