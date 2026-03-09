/// <reference types="cypress" />

// cy.stub() & cy.spy() — Test Doubles
// ======================================
// Spy on function calls and stub behavior.
// Call counts and arguments are visible in the command log.

describe('Stubs & Spies', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('spies on console.log calls from the app', () => {
    cy.window().then((win) => {
      cy.spy(win.console, 'log').as('consoleLog')
    })

    // Add a todo — the app logs it
    cy.get('#todo-input').type('Spy on me{enter}')

    cy.get('@consoleLog').should('be.calledWithMatch', 'Todo added:', 'Spy on me')
  })

  it('stubs window.confirm for delete actions', () => {
    // Add a todo first
    cy.get('#todo-input').type('Delete me{enter}')
    cy.get('[data-testid="todo-item"]').should('have.length', 1)

    // Stub confirm to return true
    cy.window().then((win) => {
      cy.stub(win, 'confirm').as('confirmStub').returns(true)
    })

    cy.get('[data-testid="todo-item"]').first().find('.delete-btn').click({ force: true })

    cy.get('@confirmStub').should('be.calledOnce')
    cy.get('@confirmStub').should('be.calledWithMatch', 'Delete "Delete me"')

    // Todo should be removed
    cy.get('[data-testid="todo-item"]').should('have.length', 0)
  })

  it('stubs confirm to cancel deletion', () => {
    cy.get('#todo-input').type('Keep me{enter}')
    cy.get('[data-testid="todo-item"]').should('have.length', 1)

    // Stub confirm to return false (user cancels)
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(false)
    })

    cy.get('[data-testid="todo-item"]').first().find('.delete-btn').click({ force: true })

    // Todo should still be there
    cy.get('[data-testid="todo-item"]').should('have.length', 1)
  })

  it('spies on multiple console calls and checks call count', () => {
    cy.window().then((win) => {
      cy.spy(win.console, 'log').as('consoleLog')
    })

    // Trigger several actions that log
    cy.get('#todo-input').type('First{enter}')
    cy.get('#todo-input').type('Second{enter}')
    cy.get('#counter-start').click()
    cy.wait(1100)
    cy.get('#counter-stop').click()

    // Console should have been called multiple times
    cy.get('@consoleLog').its('callCount').should('be.greaterThan', 3)
  })

  it('stubs localStorage for session testing', () => {
    cy.window().then((win) => {
      cy.stub(win.localStorage, 'setItem').as('setItem')
      cy.stub(win.localStorage, 'getItem').as('getItem').returns(null)
    })

    // Toggle dark mode — should try to save theme
    cy.get('#dark-mode-toggle').click()

    cy.get('@setItem').should('be.calledWith', 'theme', 'dark')
  })
})
