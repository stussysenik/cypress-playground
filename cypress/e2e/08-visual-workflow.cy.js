/// <reference types="cypress" />

// Full Workflow Demo
// ====================
// A complete user journey through the app.
// Watch the entire "movie" in the Cypress command log.

describe('Visual Workflow — Full User Journey', () => {
  it('completes a full app workflow with screenshots', () => {
    // Step 1: Visit the app
    cy.visit('/')
    cy.screenshot('01-landing-page')

    // Step 2: Login
    cy.get('#login-email').type('demo@example.com')
    cy.get('#login-password').type('password123')
    cy.get('#login-submit').click()
    cy.get('#user-info').should('be.visible')
    cy.screenshot('02-logged-in')

    // Step 3: Add some todos
    const todos = ['Write tests', 'Review PR', 'Deploy to staging']
    todos.forEach(todo => {
      cy.get('#todo-input').type(`${todo}{enter}`)
    })
    cy.get('[data-testid="todo-item"]').should('have.length', 3)
    cy.screenshot('03-todos-added')

    // Step 4: Complete a todo
    cy.get('[data-testid="todo-item"]').first()
      .find('input[type="checkbox"]').check()
    cy.get('[data-testid="todo-item"]').first()
      .should('have.class', 'completed')
    cy.screenshot('04-todo-completed')

    // Step 5: Search for content
    cy.get('#search-input').type('Cypress')
    cy.get('[data-testid="search-result"]').should('have.length.greaterThan', 0)
    cy.screenshot('05-search-results')

    // Step 6: Toggle dark mode
    cy.get('#dark-mode-toggle').click()
    cy.get('html').should('have.attr', 'data-theme', 'dark')
    cy.screenshot('06-dark-mode')

    // Step 7: Load API data
    cy.intercept('GET', '**/posts*', {
      statusCode: 200,
      body: [
        { id: 1, title: 'Building reliable test suites' },
        { id: 2, title: 'Cypress best practices' },
        { id: 3, title: 'From manual QA to automation' },
      ],
    }).as('posts')

    cy.get('#api-load').click()
    cy.wait('@posts')
    cy.get('[data-testid="api-post"]').should('have.length', 3)
    cy.screenshot('07-api-data-loaded')

    // Step 8: Trigger a toast
    cy.contains('button', 'Success').click()
    cy.get('[data-testid="toast"]').should('be.visible')
    cy.screenshot('08-toast-notification')

    // Step 9: Scroll to gallery
    cy.get('#gallery-section').scrollIntoView()
    cy.screenshot('09-gallery-section')

    // Final state
    cy.screenshot('10-final-state')
  })

  it('demonstrates the counter workflow', () => {
    cy.visit('/')

    // Start counter, take screenshots at intervals
    cy.get('#counter-start').click()
    cy.screenshot('counter-running')

    cy.wait(3100)
    cy.get('#counter-stop').click()
    cy.get('[data-testid="counter-value"]').invoke('text').then(val => {
      expect(Number(val)).to.be.greaterThan(0)
    })
    cy.screenshot('counter-stopped')

    cy.get('#counter-reset').click()
    cy.get('[data-testid="counter-value"]').should('have.text', '0')
    cy.screenshot('counter-reset')
  })
})
