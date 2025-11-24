describe("Cenario: Pesquisar funcionarios", () => {

    beforeEach(() => {
        // Login e navegação para o módulo PIM antes de cada teste
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.search("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
    })

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario pelo nome, Então deve ser retornado o funcionario", () => {
        cy.searchEmployeeByName("existingEmployee", true)
    }),

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario pelo ID, Então deve ser retornado o funcionario", () => {
        cy.searchEmployeeById("existingEmployee", true)
    }),

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario inexistente pelo nome, Então deve ser retornado uma mensagem de aviso", () => {
        cy.searchEmployeeByName("unexistingEmployee", false)
    }),

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario inexistente pelo ID, Então deve ser retornado uma mesnagem de aviso", () => {
        cy.searchEmployeeById("unexistingEmployee", false)
    })

})
