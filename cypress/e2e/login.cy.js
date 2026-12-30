/// <reference types="cypress" />

describe('Login via App Action - Hub de Leitura', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
  })

  it('deve logar pela API e mostrar o nome do usuario na tela', () => {
    cy.login().then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.email).to.equal(Cypress.env('email'))
      expect(response.body.token).to.match(/^Bearer .+/)

      cy.visit('/user.html')
      cy.contains(response.body.name).should('be.visible')
      cy.contains('Editar Perfil').should('be.visible')
      cy.contains('ENTRAR').should('not.exist')
    })
  })

  it('nao deve logar com senha errada e a area logada continua inacessivel', () => {
    cy.login(Cypress.env('email'), 'senha-errada').then((response) => {
      expect(response.status).to.equal(401)
      expect(response.body.message).to.equal('Email ou senha incorretos.')
      expect(response.body.token).to.equal(undefined)
    })

    cy.visit('/user.html')
    cy.url().should('include', '/login.html')
    cy.get('#login-form').should('be.visible')
  })
})
