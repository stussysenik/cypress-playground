/// <reference types="cypress" />

// Automatic Retry & Assertions
// ==============================
// Cypress automatically retries assertions until they pass
// (up to the default timeout). No sleep() or waitFor() needed.

describe('Auto-Waiting & Retry', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('waits for debounced search results to appear', () => {
    // Type triggers a 300ms debounce — Cypress waits automatically
    cy.get('#search-input').type('CSS')

    // This assertion retries until search results appear
    cy.get('[data-testid="search-result"]').should('have.length', 1)
    cy.get('[data-testid="search-result"]').first().should('contain.text', 'CSS')
    cy.get('#search-status').should('contain.text', '1 result')
  })

  it('waits for toast notifications to appear', () => {
    // Click a toast button — the toast animates in
    cy.contains('button', 'Success').click()

    // Cypress automatically waits for the toast to exist in the DOM
    cy.get('[data-testid="toast"]')
      .should('be.visible')
      .and('contain.text', 'Action completed successfully!')
  })

  it('retries assertions on dynamic content', () => {
    // Type a broad search term
    cy.get('#search-input').type('JavaScript')
    cy.get('[data-testid="search-result"]')
      .should('have.length.greaterThan', 0)

    // Clear and type a more specific term
    cy.get('#search-input').clear().type('Kubernetes')
    cy.get('[data-testid="search-result"]')
      .should('have.length', 1)
      .first()
      .should('contain.text', 'Kubernetes')
  })

  it('waits for login form state transitions', () => {
    cy.get('#login-email').type('user@example.com')
    cy.get('#login-password').type('password123')
    cy.get('#login-submit').click()

    // The login status message appears with a slight delay
    cy.get('#login-status')
      .should('be.visible')
      .and('contain.text', 'Login successful')

    // Then the user info panel replaces the form (after 500ms)
    cy.get('#user-info').should('be.visible')
    cy.get('#user-name').should('have.text', 'user')
  })

  it('waits for lazy-loaded gallery images', () => {
    // Scroll to the gallery section
    cy.get('#gallery-section').scrollIntoView()

    // Images load lazily — Cypress retries until they're loaded
    cy.get('[data-testid="gallery-image"].loaded', { timeout: 10000 })
      .should('have.length.greaterThan', 0)
  })
})
