Cypress.Commands.add('login', (email = 'user@example.com', password = 'password123') => {
  cy.session([email, password], () => {
    cy.visit('/')
    cy.get('#login-email').type(email)
    cy.get('#login-password').type(password)
    cy.get('#login-submit').click()
    cy.get('#user-info').should('be.visible')
  }, {
    validate() {
      cy.window().its('localStorage').invoke('getItem', 'session').should('exist')
    },
  })
})
