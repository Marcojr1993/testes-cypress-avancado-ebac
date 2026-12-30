# Hub de Leitura - Cypress avancado

Exercicio do modulo 23 da EBAC: interceptacao HTTP, App Actions e testes de API no projeto Hub de Leitura.

Cenarios:

- Login pela API com App Action (`cy.login`), validando o nome do usuario na area logada
- Login com senha errada, validando o erro e que a area logada continua inacessivel
- Intercept retornando lista vazia no catalogo, validando a mensagem de nenhum livro encontrado
- Intercept retornando erro 500 no catalogo, validando a mensagem de erro na tela

## Como rodar

Pre-requisito: Node.js instalado.

1. Suba o Hub de Leitura em um terminal. Se ainda nao tiver o projeto:

```bash
git clone https://github.com/EBAC-QE/hub-de-leitura-integrado.git
cd hub-de-leitura-integrado
npm install
npm start
```

O Hub de Leitura roda em http://localhost:3000. Deixe esse terminal aberto.

2. Em outro terminal, entre na pasta deste projeto de testes e copie o arquivo de ambiente de exemplo:

```bash
copy cypress.env.example.json cypress.env.json
```

No arquivo `cypress.env.json`, coloque o email e a senha do usuario de teste do Hub de Leitura, o mesmo que esta no README do projeto do Hub. Esse arquivo fica fora do Git porque tem a senha.

3. Instale as dependencias:

```bash
npm install
```

4. Rode os testes:

```bash
npm test
```

Sao 4 testes em 2 arquivos, `login.cy.js` e `intercept.cy.js`.
