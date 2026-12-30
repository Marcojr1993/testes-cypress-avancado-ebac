/// <reference types="cypress" />

// Interceptacao HTTP na lista de livros do catalogo.
// A tela do catalogo busca os livros em GET /api/books?page=1&limit=12
// e mostra o resultado em #results-count e #book-list.
describe('Intercept - Hub de Leitura', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
  })

  it('deve mostrar o estado vazio quando a API retorna lista vazia', () => {
    // Mesmo formato que a API real retorna quando nao acha nenhum livro
    cy.intercept('GET', '**/api/books?page=*', {
      statusCode: 200,
      body: {
        books: [],
        pagination: {
          total: 0,
          limit: 12,
          offset: 0,
          currentPage: 1,
          totalPages: 0,
          hasNext: false,
          hasPrev: false,
          showing: 0
        }
      }
    }).as('listaVazia')

    cy.visit('/catalog.html')
    cy.wait('@listaVazia').its('response.statusCode').should('eq', 200)

    // Estado vazio de verdade: mensagem certa e nenhum card de livro
    cy.get('#results-count').should('contain', 'Nenhum livro encontrado')
    cy.get('#book-list .card').should('have.length', 0)
  })

  it('deve mostrar mensagem de erro quando a API retorna 500', () => {
    cy.intercept('GET', '**/api/books?page=*', {
      statusCode: 500,
      body: { message: 'Erro ao buscar livros.' }
    }).as('erroServidor')

    cy.visit('/catalog.html')
    cy.wait('@erroServidor').its('response.statusCode').should('eq', 500)

    // A tela precisa avisar o erro com o texto certo, nao ficar carregando
    cy.contains('Erro ao carregar livros. Tente novamente.').should('be.visible')
    cy.get('#book-list .card').should('have.length', 0)
  })
})
