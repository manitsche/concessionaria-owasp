const API = 'http://localhost:3000';

// ==================================================
// CARROS
// ==================================================

const listaCarros = document.getElementById('listaCarros');
const formularioCarro = document.getElementById('formularioCarro');
const resultadoCarros = document.getElementById('resultadoCarros');

const idCarro = document.getElementById('idCarro');
const marcaCarro = document.getElementById('marcaCarro');
const modeloCarro = document.getElementById('modeloCarro');
const anoCarro = document.getElementById('anoCarro');
const corCarro = document.getElementById('corCarro');
const placaCarro = document.getElementById('placaCarro');
const precoCarro = document.getElementById('precoCarro');

const novoCarro = document.getElementById('novoCarro');
const cancelarCarro = document.getElementById('cancelarCarro');

async function listarCarros() {
    try {
        const resposta = await fetch(`${API}/listarcarros`);
        const carros = await resposta.json();

        resultadoCarros.innerHTML = '';

        if (carros.length === 0) {
            resultadoCarros.innerHTML = '<p>Nenhum carro cadastrado.</p>';
            return;
        }

        carros.forEach(carro => {
            const item = document.createElement('div');
            item.className = 'carro_item';

            const informacoes = document.createElement('div');
            informacoes.textContent =
                `${carro.marca} ${carro.modelo} | ${carro.ano} | ${carro.cor} | Placa: ${carro.placa} | R$ ${Number(carro.preco).toFixed(2)} | ${carro.status}`;

            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button';
            botaoEditar.addEventListener('click', () => editarCarro(carro));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.addEventListener('click', () => deletarCarro(carro.idcarro));

            item.append(informacoes, botaoEditar, botaoExcluir);
            resultadoCarros.appendChild(item);
        });

    } catch (erro) {
        resultadoCarros.textContent = 'Erro ao carregar os carros.';
        console.error(erro);
    }
}

novoCarro.addEventListener('click', () => {
    formularioCarro.reset();
    idCarro.value = '';
    document.getElementById('enviarCarro').textContent = 'Cadastrar Carro';
    listaCarros.style.display = 'none';
    formularioCarro.style.display = 'block';
});

cancelarCarro.addEventListener('click', () => {
    formularioCarro.style.display = 'none';
    listaCarros.style.display = 'block';
});

formularioCarro.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const carro = {
        marca: marcaCarro.value,
        modelo: modeloCarro.value,
        ano: anoCarro.value,
        cor: corCarro.value,
        placa: placaCarro.value,
        preco: precoCarro.value
    };

    const id = idCarro.value;
    const url = id
        ? `${API}/atualizarcarro/${id}`
        : `${API}/cadastrarcarro`;

    const metodo = id ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(carro)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao salvar carro.');
            return;
        }

        alert(resultado.mensagem);
        formularioCarro.style.display = 'none';
        listaCarros.style.display = 'block';
        listarCarros();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
});

function editarCarro(carro) {
    idCarro.value = carro.idcarro;
    marcaCarro.value = carro.marca;
    modeloCarro.value = carro.modelo;
    anoCarro.value = carro.ano;
    corCarro.value = carro.cor;
    placaCarro.value = carro.placa;
    precoCarro.value = carro.preco;

    document.getElementById('enviarCarro').textContent = 'Atualizar Carro';
    listaCarros.style.display = 'none';
    formularioCarro.style.display = 'block';
}

async function deletarCarro(id) {
    if (!confirm('Deseja realmente excluir este carro?')) return;

    try {
        const resposta = await fetch(`${API}/deletarcarro/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao excluir carro.');
            return;
        }

        alert(resultado.mensagem);
        listarCarros();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
}

// ==================================================
// CLIENTES
// ==================================================

const listaClientes = document.getElementById('listaClientes');
const formularioCliente = document.getElementById('formularioCliente');
const resultadoClientes = document.getElementById('resultadoClientes');

const idCliente = document.getElementById('idCliente');
const nomeCliente = document.getElementById('nomeCliente');
const cpfCliente = document.getElementById('cpfCliente');
const telefoneCliente = document.getElementById('telefoneCliente');

const novoCliente = document.getElementById('novoCliente');
const cancelarCliente = document.getElementById('cancelarCliente');

async function listarClientes() {
    try {
        const resposta = await fetch(`${API}/listarclientes`);
        const clientes = await resposta.json();

        resultadoClientes.innerHTML = '';

        if (clientes.length === 0) {
            resultadoClientes.innerHTML = '<p>Nenhum cliente cadastrado.</p>';
            return;
        }

        clientes.forEach(cliente => {
            const item = document.createElement('div');
            item.className = 'carro_item';

            const informacoes = document.createElement('div');
            informacoes.textContent =
                `Nome: ${cliente.nome} | CPF: ${cliente.cpf} | Telefone: ${cliente.telefone}`;

            const botaoEditar = document.createElement('button');
            botaoEditar.type = 'button';
            botaoEditar.textContent = 'Editar';
            botaoEditar.addEventListener('click', () => editarCliente(cliente));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.type = 'button';
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.addEventListener('click', () => deletarCliente(cliente.idcliente));

            item.append(informacoes, botaoEditar, botaoExcluir);
            resultadoClientes.appendChild(item);
        });

    } catch (erro) {
        resultadoClientes.textContent = 'Erro ao carregar os clientes.';
        console.error(erro);
    }
}

novoCliente.addEventListener('click', () => {
    formularioCliente.reset();
    idCliente.value = '';
    document.getElementById('enviarCliente').textContent = 'Cadastrar Cliente';

    listaClientes.style.display = 'none';
    formularioCliente.style.display = 'block';
});

cancelarCliente.addEventListener('click', () => {
    formularioCliente.style.display = 'none';
    listaClientes.style.display = 'block';
});

formularioCliente.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const cliente = {
        nome: nomeCliente.value,
        cpf: cpfCliente.value,
        telefone: telefoneCliente.value
    };

    const id = idCliente.value;
    const url = id
        ? `${API}/atualizarcliente/${id}`
        : `${API}/cadastrarcliente`;

    const metodo = id ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cliente)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao salvar cliente.');
            return;
        }

        alert(resultado.mensagem);
        formularioCliente.style.display = 'none';
        listaClientes.style.display = 'block';
        listarClientes();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
});

function editarCliente(cliente) {
    idCliente.value = cliente.idcliente;
    nomeCliente.value = cliente.nome;
    cpfCliente.value = cliente.cpf;
    telefoneCliente.value = cliente.telefone;

    document.getElementById('enviarCliente').textContent = 'Atualizar Cliente';

    listaClientes.style.display = 'none';
    formularioCliente.style.display = 'block';
}

async function deletarCliente(id) {
    if (!confirm('Deseja realmente excluir este cliente?')) return;

    try {
        const resposta = await fetch(`${API}/deletarcliente/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao excluir cliente.');
            return;
        }

        alert(resultado.mensagem);
        listarClientes();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
}

// ==================================================
// VENDEDORES
// ==================================================

const listaVendedores = document.getElementById('listaVendedores');
const formularioVendedor = document.getElementById('formularioVendedor');
const resultadoVendedores = document.getElementById('resultadoVendedores');

const idVendedor = document.getElementById('idVendedor');
const nomeVendedor = document.getElementById('nomeVendedor');
const cpfVendedor = document.getElementById('cpfVendedor');
const telefoneVendedor = document.getElementById('telefoneVendedor');

const novoVendedor = document.getElementById('novoVendedor');
const cancelarVendedor = document.getElementById('cancelarVendedor');

async function listarVendedores() {
    try {
        const resposta = await fetch(`${API}/listarvendedores`);
        const vendedores = await resposta.json();

        resultadoVendedores.innerHTML = '';

        if (vendedores.length === 0) {
            resultadoVendedores.innerHTML = '<p>Nenhum vendedor cadastrado.</p>';
            return;
        }

        vendedores.forEach(vendedor => {
            const item = document.createElement('div');
            item.className = 'carro_item';

            const informacoes = document.createElement('div');
            informacoes.textContent =
                `Nome: ${vendedor.nome} | CPF: ${vendedor.cpf} | Telefone: ${vendedor.telefone}`;

            const botaoEditar = document.createElement('button');
            botaoEditar.type = 'button';
            botaoEditar.textContent = 'Editar';
            botaoEditar.addEventListener('click', () => editarVendedor(vendedor));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.type = 'button';
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.addEventListener('click', () => deletarVendedor(vendedor.idvendedor));

            item.append(informacoes, botaoEditar, botaoExcluir);
            resultadoVendedores.appendChild(item);
        });

    } catch (erro) {
        resultadoVendedores.textContent = 'Erro ao carregar os vendedores.';
        console.error(erro);
    }
}

novoVendedor.addEventListener('click', () => {
    formularioVendedor.reset();
    idVendedor.value = '';
    document.getElementById('enviarVendedor').textContent = 'Cadastrar Vendedor';

    listaVendedores.style.display = 'none';
    formularioVendedor.style.display = 'block';
});

cancelarVendedor.addEventListener('click', () => {
    formularioVendedor.style.display = 'none';
    listaVendedores.style.display = 'block';
});

formularioVendedor.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const vendedor = {
        nome: nomeVendedor.value,
        cpf: cpfVendedor.value,
        telefone: telefoneVendedor.value
    };

    const id = idVendedor.value;
    const url = id
        ? `${API}/atualizarvendedor/${id}`
        : `${API}/cadastrarvendedor`;

    const metodo = id ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(vendedor)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao salvar vendedor.');
            return;
        }

        alert(resultado.mensagem);
        formularioVendedor.style.display = 'none';
        listaVendedores.style.display = 'block';
        listarVendedores();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
});

function editarVendedor(vendedor) {
    idVendedor.value = vendedor.idvendedor;
    nomeVendedor.value = vendedor.nome;
    cpfVendedor.value = vendedor.cpf;
    telefoneVendedor.value = vendedor.telefone;

    document.getElementById('enviarVendedor').textContent = 'Atualizar Vendedor';

    listaVendedores.style.display = 'none';
    formularioVendedor.style.display = 'block';
}

async function deletarVendedor(id) {
    if (!confirm('Deseja realmente excluir este vendedor?')) return;

    try {
        const resposta = await fetch(`${API}/deletarvendedor/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao excluir vendedor.');
            return;
        }

        alert(resultado.mensagem);
        listarVendedores();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
}

// ==================================================
// VENDAS - CARREGAR CAIXAS DE SELEÇÃO
// ==================================================

const carroVenda = document.getElementById('carroVenda');
const clienteVenda = document.getElementById('clienteVenda');
const vendedorVenda = document.getElementById('vendedorVenda');

async function carregarOpcoesVenda() {
    try {
        const [resCarros, resClientes, resVendedores] = await Promise.all([
            fetch(`${API}/listarcarros`),
            fetch(`${API}/listarclientes`),
            fetch(`${API}/listarvendedores`)
        ]);

        if (!resCarros.ok || !resClientes.ok || !resVendedores.ok) {
            throw new Error('Erro ao buscar dados para a venda.');
        }

        const carros = await resCarros.json();
        const clientes = await resClientes.json();
        const vendedores = await resVendedores.json();

        carroVenda.innerHTML = '<option value="">-- Selecione --</option>';
        clienteVenda.innerHTML = '<option value="">-- Selecione --</option>';
        vendedorVenda.innerHTML = '<option value="">-- Selecione --</option>';

        carros
            .filter(carro => carro.status === 'Disponível')
            .forEach(carro => {
                const opcao = document.createElement('option');
                opcao.value = carro.idcarro;
                opcao.textContent = `${carro.marca} ${carro.modelo} - ${carro.placa}`;
                carroVenda.appendChild(opcao);
            });

        clientes.forEach(cliente => {
            const opcao = document.createElement('option');
            opcao.value = cliente.idcliente;
            opcao.textContent = cliente.nome;
            clienteVenda.appendChild(opcao);
        });

        vendedores.forEach(vendedor => {
            const opcao = document.createElement('option');
            opcao.value = vendedor.idvendedor;
            opcao.textContent = vendedor.nome;
            vendedorVenda.appendChild(opcao);
        });

    } catch (erro) {
        console.error(erro);
        alert('Erro ao carregar as opções para realizar a venda.');
    }
}

// ==================================================
// VENDAS - REALIZAR VENDA
// ==================================================

const formularioVenda = document.getElementById('formularioVenda');
const resultadoVendas = document.getElementById('resultadoVendas');

formularioVenda.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const venda = {
        idcarro: carroVenda.value,
        idcliente: clienteVenda.value,
        idvendedor: vendedorVenda.value
    };

    try {
        const resposta = await fetch(`${API}/cadastrarvenda`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(venda)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(resultado.erro || 'Erro ao realizar venda.');
            return;
        }

        alert(resultado.mensagem || 'Venda realizada com sucesso!');

        formularioVenda.reset();

        await carregarOpcoesVenda();
        await listarCarros();

    } catch (erro) {
        alert('Não foi possível conectar ao servidor.');
        console.error(erro);
    }
});

// ==================================================
// LISTAGENS - CARROS VENDIDOS E DISPONÍVEIS
// ==================================================

const categoriaProduto = document.getElementById('categoriaProduto');
const btnSelecionarListagem = document.getElementById('btnSelecionarListagem');
const resultadoListagem = document.getElementById('resultadoListagem');

btnSelecionarListagem.addEventListener('click', async () => {
    const categoria = categoriaProduto.value;

    resultadoListagem.innerHTML = '';

    if (!categoria) {
        resultadoListagem.textContent = 'Selecione um tipo de listagem.';
        return;
    }

    try {
        let resposta;
        let carros;

        if (categoria === 'carros_disponiveis') {
            resposta = await fetch(`${API}/listarcarros`);

            if (!resposta.ok) {
                throw new Error('Erro ao buscar carros disponíveis.');
            }

            carros = await resposta.json();

        } else if (categoria === 'carros_vendidos') {
            resposta = await fetch(`${API}/listarvendas`);

            if (!resposta.ok) {
                throw new Error('Erro ao buscar carros vendidos.');
            }

            carros = await resposta.json();
        }

        if (carros.length === 0) {
            resultadoListagem.textContent =
                categoria === 'carros_vendidos'
                    ? 'Nenhum carro vendido encontrado.'
                    : 'Nenhum carro disponível encontrado.';

            return;
        }

        carros.forEach(carro => {
            const item = document.createElement('div');
            item.className = 'carro_item';

            const informacoes = document.createElement('div');

            if (categoria === 'carros_vendidos') {
                informacoes.textContent =
                    `${carro.marca} ${carro.modelo} | Cliente: ${carro.cliente} | Vendedor: ${carro.vendedor} | Data da venda: ${carro.datavenda}`;
            } else {
                informacoes.textContent =
                    `${carro.marca} ${carro.modelo} | ${carro.ano} | ${carro.cor} | Placa: ${carro.placa} | R$ ${Number(carro.preco).toFixed(2)} | ${carro.status}`;
            }

            item.appendChild(informacoes);
            resultadoListagem.appendChild(item);
        });

    } catch (erro) {
        resultadoListagem.textContent = 'Erro ao carregar a listagem.';
        console.error(erro);
    }
});

// ==================================================
// CONTROLE DAS ABAS
// ==================================================

const abas = document.querySelectorAll('.tabs_wrap ul li');
const secoes = document.querySelectorAll('.form_section');

abas.forEach(aba => {
    aba.addEventListener('click', () => {
        abas.forEach(item => item.classList.remove('active'));
        secoes.forEach(secao => secao.classList.remove('active'));

        aba.classList.add('active');

        const nomeAba = aba.getAttribute('data-tabs');
        const secaoAtiva = document.querySelector(`.form_section.${nomeAba}`);

        if (secaoAtiva) {
            secaoAtiva.classList.add('active');
        }

        if (nomeAba === 'carros') listarCarros();
        if (nomeAba === 'clientes') listarClientes();
        if (nomeAba === 'vendedores') listarVendedores();
        if (nomeAba === 'vendas') carregarOpcoesVenda();
    });
});

// Carregar carros ao abrir a página
listarCarros();