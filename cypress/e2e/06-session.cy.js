/// <reference types="cypress" />

// cy.session() — Auth Caching
// ==============================
// Login once, cache the session, reuse across tests.
// Watch the speed difference in the Cypress runner.

describe('Session Management', () => {
  it('logs in via the form (first time — full flow)', () => {
    cy.login('alice@example.com', 'password123')
    cy.visit('/')

    cy.get('#user-info').should('be.visible')
    cy.get('#user-name').should('have.text', 'alice')
    cy.get('#login-indicator').should('contain.text', 'alice')
  })

  it('restores the cached session instantly (second time — fast!)', () => {
    // This reuses the session from the previous test
    cy.login('alice@example.com', 'password123')
    cy.visit('/')

    // Session is restored — no need to fill the form again
    cy.get('#user-info').should('be.visible')
    cy.get('#user-name').should('have.text', 'alice')
  })

  it('can create a different session for a different user', () => {
    cy.login('bob@example.com', 'password123')
    cy.visit('/')

    cy.get('#user-info').should('be.visible')
    cy.get('#user-name').should('have.text', 'bob')
  })

  it('validates session with the check function', () => {
    cy.login('alice@example.com', 'password123')

    // The validate function checks localStorage
    cy.window().its('localStorage')
      .invoke('getItem', 'session')
      .should('exist')
      .then(JSON.parse)
      .should('deep.include', { email: 'alice@example.com' })
  })

  it('handles logout and re-login', () => {
    cy.login('alice@example.com', 'password123')
    cy.visit('/')

    // Logout
    cy.get('#logout-btn').click()
    cy.get('#login-form').should('be.visible')
    cy.get('#user-info').should('not.be.visible')

    // Login again with a fresh session
    cy.get('#login-email').type('alice@example.com')
    cy.get('#login-password').type('password123')
    cy.get('#login-submit').click()
    cy.get('#user-info').should('be.visible')
  })
})
