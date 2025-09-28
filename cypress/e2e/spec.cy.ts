describe('check welcome page', () => {
  it('opens the app', () => {
    cy.visit('http://localhost:5173/')

    cy.url().should('include', '/#/series')
  });

  it('Welcom Page', function() {
    cy.visit(' http://localhost:5173/')
    cy.get('//*[@id="dialog::r2f::content"]/div[1]').should('have.text', 'Welcome to Racing Planner');
    cy.get('h2').should('have.text', 'My Cars');
  
  });
})