describe("Cenario: Pesquisar e acessar modulo PIM", () => (
  it("Dado que o login foi feito com sucesso, Quando pesquisar por PIM no menu lateral, Então deve ser retornado o valor da pesquisa com PIM", () => {
    cy.visit("/web/index.php/auth/login")
    cy.login("validUser")
    cy.share("PIM")
    cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM')
  }),

  it("Dado que o login foi feito com sucesso, Quando pesquisar algo DIFERENTE de PIM no menu lateral, Então deve ser retornado o valor da pesquisa", () => {
    cy.visit("/web/index.php/auth/login");
    cy.login("validUser")
    cy.share("ADMIN")
    cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'Admin')
  }),

  it("Dado que o login foi feito com sucesso, Quando pesquisar por algo DIFERENTE de PIM no menu lateral, E apago o valor da pesquisa, Então deve ser retornado todos os componentes do menu lateral", () => {
    cy.visit("/web/index.php/auth/login")
    cy.login("validUser")
    cy.share("ADMIN")
    cy.get(".oxd-input").clear()
    cy.listComponent("sidebar")
  }),

  it("Dado que o login foi feito com sucesso, Quando pesquisar por PIM no menu lateral, E clico em PIM, Então deve ser redirecionado para a tela de PIM", () => {
    cy.visit("/web/index.php/auth/login")
    cy.login("validUser")
    cy.share("PIM")
    cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
    cy.url().should("include", "/web/index.php/pim/viewEmployeeList")
  })

));
