/// <reference types="cypress" />

// cypress-axe — Accessibility Auditing
// ======================================
// Automated a11y checks integrated into your test suite.
// Violations are reported clearly in the command log.

describe('Accessibility', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.injectAxe()
  })

  it('checks the whole page for a11y violations', () => {
    cy.checkA11y(null, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa'],
      },
    })
  })

  it('checks the counter section', () => {
    cy.checkA11y('#counter-section')
  })

  it('checks the todo section', () => {
    cy.checkA11y('#todo-section')
  })

  it('checks the login section', () => {
    cy.checkA11y('#login-section')
  })

  it('checks the search section', () => {
    cy.checkA11y('#search-section')
  })

  it('tests keyboard navigation through interactive elements', () => {
    // Focus the first interactive element and verify keyboard access
    cy.get('#counter-start').focus()
    cy.focused().should('have.id', 'counter-start')

    // Press Enter to activate the counter
    cy.focused().type('{enter}')
    cy.wait(1100)
    cy.get('[data-testid="counter-value"]').should('not.have.text', '0')
    cy.get('#counter-stop').click()

    // Navigate to todo input and add a todo via keyboard
    cy.get('#todo-input').focus()
    cy.focused().should('have.id', 'todo-input')
    cy.focused().type('Keyboard todo{enter}')
    cy.get('[data-testid="todo-item"]').should('have.length', 1)

    // Navigate to search input
    cy.get('#search-input').focus()
    cy.focused().should('have.id', 'search-input')
    cy.focused().type('CSS')
    cy.get('[data-testid="search-result"]').should('have.length.greaterThan', 0)
  })

  it('checks dark mode for a11y violations', () => {
    cy.get('#dark-mode-toggle').click()
    cy.get('html').should('have.attr', 'data-theme', 'dark')

    // Re-inject and check in dark mode
    cy.injectAxe()
    cy.checkA11y(null, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa'],
      },
    })
  })

  it('checks that all images have alt text', () => {
    cy.get('#gallery-section').scrollIntoView()
    cy.get('[data-testid="gallery-image"]').each(($img) => {
      cy.wrap($img).should('have.attr', 'alt').and('not.be.empty')
    })
  })

  it('checks that form inputs have labels', () => {
    cy.get('#login-email').should('have.attr', 'id')
    cy.get('label[for="login-email"]').should('exist')
    cy.get('#login-password').should('have.attr', 'id')
    cy.get('label[for="login-password"]').should('exist')
  })
})
