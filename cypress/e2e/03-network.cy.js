/// <reference types="cypress" />

// cy.intercept() — Network Control
// ==================================
// Full control over HTTP requests: mock data, simulate errors,
// add delays. All visible in the Cypress command log.

describe('Network Interception', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('intercepts API calls and returns mock data', () => {
    const mockPosts = [
      { id: 1, title: 'Mocked: Cypress is awesome' },
      { id: 2, title: 'Mocked: Testing with confidence' },
      { id: 3, title: 'Mocked: No more flaky tests' },
    ]

    cy.intercept('GET', '**/posts*', {
      statusCode: 200,
      body: mockPosts,
    }).as('getPosts')

    cy.get('#api-load').click()
    cy.wait('@getPosts')

    cy.get('[data-testid="api-post"]').should('have.length', 3)
    cy.get('[data-testid="api-post"]').first()
      .should('contain.text', 'Cypress is awesome')
  })

  it('simulates a slow response with loading spinner', () => {
    cy.intercept('GET', '**/posts*', {
      statusCode: 200,
      body: [{ id: 1, title: 'Slow but steady' }],
      delay: 2000,
    }).as('slowPosts')

    cy.get('#api-load').click()

    // The spinner should be visible while waiting
    cy.get('#api-spinner').should('be.visible')

    // Wait for the response
    cy.wait('@slowPosts')

    // Spinner gone, data shown
    cy.get('#api-spinner').should('not.be.visible')
    cy.get('[data-testid="api-post"]').should('have.length', 1)
  })

  it('simulates a server error', () => {
    cy.intercept('GET', '**/posts*', {
      statusCode: 500,
      body: 'Internal Server Error',
    }).as('failedPosts')

    cy.get('#api-load').click()
    cy.wait('@failedPosts')

    // Error UI should be visible
    cy.get('#api-error')
      .should('be.visible')
      .and('contain.text', 'Failed to load')
  })

  it('intercepts and modifies the response on-the-fly', () => {
    cy.intercept('GET', '**/posts*', (req) => {
      req.continue((res) => {
        // Parse body if it's a string
        const posts = typeof res.body === 'string' ? JSON.parse(res.body) : res.body
        // Modify the response: only keep first 3 and uppercase titles
        res.send({
          statusCode: 200,
          body: posts.slice(0, 3).map(post => ({
            ...post,
            title: post.title.toUpperCase(),
          })),
        })
      })
    }).as('modifiedPosts')

    cy.get('#api-load').click()
    cy.wait('@modifiedPosts')

    cy.get('[data-testid="api-post"]').should('have.length', 3)
    // Titles should be uppercased
    cy.get('[data-testid="api-post"]').first().invoke('text').then(text => {
      expect(text.trim().replace(/^#\d+\s*/, '')).to.equal(
        text.trim().replace(/^#\d+\s*/, '').toUpperCase()
      )
    })
  })

  it('spies on network requests without modifying them', () => {
    cy.intercept('GET', '**/posts*').as('realPosts')

    cy.get('#api-load').click()
    cy.wait('@realPosts').then((interception) => {
      expect(interception.response.statusCode).to.equal(200)
      expect(interception.response.body).to.be.an('array')
      expect(interception.response.body.length).to.be.greaterThan(0)
    })
  })
})
