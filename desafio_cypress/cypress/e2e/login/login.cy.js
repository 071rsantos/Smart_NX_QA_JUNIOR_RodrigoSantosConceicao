describe('Cenario: Realizar Login', () => {

  it("Dado que acesso a tela de login, Quando logar com credenciais válidas, Então deve ser redirecionado para a tela de dashboard",  () => {
    cy.visit('/web/index.php/auth/login')
    cy.login('validUser')
    cy.url().should('include', '/dashboard')
  })

  it("Dado que acesso a tela de login, Quando logar sem preencher os campos, Então deve exibir uma mensagem de erro", () => {
    cy.visit('/web/index.php/auth/login')
    cy.get('.oxd-button').click()
    cy.get(':nth-child(2) > .oxd-input-group > .oxd-text')
      .should('be.visible')
      .and('contain', 'Required')
  })

  it("Dado que acesso a tela de login, Quando logar com credenciais inválidas, Então deve exibir uma mensagem de erro", () => {
    cy.visit('/web/index.php/auth/login')
    cy.login('invalidUser')
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials')
  })

})
