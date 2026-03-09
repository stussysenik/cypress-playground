/// <reference types="cypress" />

// cy.clock() & cy.tick() — Time Manipulation
// =============================================
// Freeze and advance time to test timers, intervals,
// debounce, and auto-dismiss without real waiting.

describe('Clock & Time Control', () => {
  it('controls the animated counter precisely', () => {
    cy.clock()
    cy.visit('/')

    cy.get('#counter-start').click()

    // Advance exactly 5 seconds — counter should show 5
    cy.tick(5000)
    cy.get('[data-testid="counter-value"]').should('have.text', '5')

    // Advance 3 more seconds — counter should show 8
    cy.tick(3000)
    cy.get('[data-testid="counter-value"]').should('have.text', '8')

    // Stop and verify it stays
    cy.get('#counter-stop').click()
    cy.tick(5000)
    cy.get('[data-testid="counter-value"]').should('have.text', '8')
  })

  it('tests search debounce without waiting', () => {
    cy.clock()
    cy.visit('/')

    cy.get('#search-input').type('React')

    // Before debounce fires (300ms), no results yet
    cy.tick(100)
    cy.get('#search-status').should('contain.text', 'Searching...')

    // After debounce fires
    cy.tick(200)
    cy.get('[data-testid="search-result"]').should('have.length.greaterThan', 0)
    cy.get('#search-status').should('not.contain.text', 'Searching...')
  })

  it('tests toast auto-dismiss timing', () => {
    cy.clock()
    cy.visit('/')

    cy.contains('button', 'Success').click()
    cy.get('[data-testid="toast"]').should('have.length', 1)

    // Toast should still be visible before 3s
    cy.tick(2900)
    cy.get('[data-testid="toast"]').should('have.length', 1)

    // After 3s the dismiss starts (300ms animation)
    cy.tick(400)
    cy.get('[data-testid="toast"]').should('have.length', 0)
  })

  it('tests login redirect delay', () => {
    cy.clock()
    cy.visit('/')

    cy.get('#login-email').type('user@example.com')
    cy.get('#login-password').type('password123')
    cy.get('#login-submit').click()

    // Status message appears immediately
    cy.get('#login-status').should('contain.text', 'Login successful')

    // But user info only appears after 500ms
    cy.get('#user-info').should('not.be.visible')
    cy.tick(500)
    cy.get('#user-info').should('be.visible')
  })
})
