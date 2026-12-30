// Login pela API (App Action), sem passar pela tela de login.
// As credenciais vem das variaveis de ambiente, nunca ficam no codigo.
Cypress.Commands.add('login', (email, senha) => {
  const usuario = email || Cypress.env('email')
  const password = senha || Cypress.env('senha')

  cy.visit('/')

  cy.request({
    method: 'POST',
    url: '/api/login',
    body: { email: usuario, password: password },
    failOnStatusCode: false
  }).then((response) => {
    if (response.status === 200) {
      cy.window().then((win) => {
        win.localStorage.setItem('authToken', response.body.token)
        win.localStorage.setItem('userId', response.body.id)
        win.localStorage.setItem('userName', response.body.name)
        win.localStorage.setItem('isAdmin', response.body.isAdmin || false)
      })
    }
    return response
  })
})
