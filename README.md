# concessionaria-owasp

## Visão Geral

Este projeto consiste no desenvolvimento de um sistema web para gerenciamento de uma concessionária de veículos, permitindo realizar operações de cadastro, consulta, atualização e exclusão de informações relacionadas a carros, clientes, vendedores e vendas.

A aplicação foi desenvolvida como parte de um projeto acadêmico com foco no estudo e na aplicação de boas práticas de segurança da informação, especialmente relacionadas à categoria **A02:2025 – Security Misconfiguration (Configuração de Segurança Incorreta)**, da OWASP Top 10:2025.

Além de oferecer funcionalidades básicas de gerenciamento, o projeto busca demonstrar como configurações inadequadas em uma aplicação web podem representar riscos à segurança e como algumas dessas configurações podem ser corrigidas.

## Objetivos

- Desenvolver um sistema web funcional para gerenciamento de uma concessionária.
- Implementar operações CRUD para carros, clientes, vendedores e vendas.
- Aplicar medidas de segurança no servidor e nas respostas HTTP.
- Identificar e corrigir configurações que possam deixar a aplicação vulnerável.
- Demonstrar, na prática, a importância da categoria A02:2025 da OWASP Top 10.

## Funcionalidades

- Cadastro, listagem, atualização e exclusão de carros.
- Cadastro, listagem, atualização e exclusão de clientes.
- Cadastro, listagem, atualização e exclusão de vendedores.
- Registro, consulta, atualização e exclusão de vendas.
- Controle da disponibilidade dos veículos.
- Consulta de carros disponíveis e carros vendidos.

## Tecnologias Utilizadas

**Backend**
- Node.js
- Express
- Helmet
- CORS
- dotenv
- sql.js

**Frontend**
- HTML
- CSS
- JavaScript

**Banco de Dados**
- SQLite, por meio da biblioteca sql.js.

## Segurança da Aplicação

O projeto utiliza algumas medidas para melhorar a segurança da aplicação, incluindo:

- **Helmet:** configuração de cabeçalhos HTTP de segurança para reduzir a exposição a determinados ataques.
- **Permissions-Policy:** restrição do acesso a recursos do navegador, como câmera, microfone, geolocalização e USB.
- **Validação de dados:** verificações nas informações recebidas pelas rotas da API.
- **Tratamento de erros:** utilização de mensagens genéricas nas respostas da API, evitando a exposição de detalhes internos do servidor.

Essas medidas fazem parte do estudo de mitigação de riscos relacionados à configuração incorreta de segurança (OWASP A02:2025).

## Considerações Finais

O desenvolvimento deste projeto proporciona uma experiência prática com o funcionamento de uma aplicação web e com a importância de aplicar configurações adequadas de segurança desde o desenvolvimento até a disponibilização do sistema.

A proposta é demonstrar que, além de implementar funcionalidades, é fundamental configurar corretamente os componentes da aplicação para reduzir riscos e evitar exposições desnecessárias.

## Comandos usados:

pelo PowerShell:

```
winget install OpenJS.NodeJS.LTS
```

Pelo CMD:

```
npm init -y
```
```
npm install
```
```
node servidor.js
```

Criar tunelamento para consultar o projeto no SecurityHeaders (abrir mais uma aba do CMD enquanto o servidor estiver rodando)

```
ssh -o ServerAliveInterval=30 -o ServerAliveCountMax=3 -R 80:localhost:3000 nokey@localhost.run
```

Verificar cabeçalho enviado pelo terminal

```
curl -I http://localhost:3000
```