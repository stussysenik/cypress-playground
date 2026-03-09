/// <reference types="cypress" />

// DOM Snapshots & Time Travel
// ============================
// Run this spec in the Cypress GUI, then hover over each command
// in the sidebar to see the DOM at that exact moment in time.
// Pin a command to inspect the state — this is visual debugging
// without a single console.log.

describe('Time Travel Debugging', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('shows DOM state at each step when you hover commands', () => {
    // Each of these commands creates a snapshot you can inspect
    cy.get('#todo-input').type('Learn Cypress')
    cy.get('#todo-add').click()

    cy.get('#todo-input').type('Master time travel')
    cy.get('#todo-add').click()

    cy.get('#todo-input').type('Ship with confidence')
    cy.get('#todo-add').click()

    // Hover each command above to see the todo list grow
    cy.get('[data-testid="todo-item"]').should('have.length', 3)
  })

  it('captures state across multiple sections', () => {
    // Interact with the counter
    cy.get('#counter-start').click()
    cy.wait(2100)
    cy.get('#counter-stop').click()
    cy.get('[data-testid="counter-value"]').should('not.have.text', '0')

    // Add a todo
    cy.get('#todo-input').type('Multi-section test{enter}')
    cy.get('[data-testid="todo-item"]').should('have.length', 1)

    // Search for something
    cy.get('#search-input').type('React')
    cy.get('[data-testid="search-result"]').should('exist')

    // Toggle dark mode
    cy.get('#dark-mode-toggle').click()
    cy.get('html').should('have.attr', 'data-theme', 'dark')

    // Each command above is a freeze-frame you can revisit
  })

  it('lets you pin commands to compare before and after', () => {
    // Add a todo then complete it — pin the "check" command
    // to see the DOM change from active to completed
    cy.get('#todo-input').type('Pin this command{enter}')
    cy.get('[data-testid="todo-item"]').first()
      .find('input[type="checkbox"]').check()

    cy.get('[data-testid="todo-item"]').first()
      .should('have.class', 'completed')
  })
})
