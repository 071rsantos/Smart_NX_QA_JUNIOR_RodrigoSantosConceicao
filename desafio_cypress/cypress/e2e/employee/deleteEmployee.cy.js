describe("Cenario: Excluir funcionarios", () => {

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario pelo ID, E clico em excluir, E clico em cancelar, Então o funcionario deve permanecer na lista", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.searchEmployeeById("existingEmployee", true)
        cy.get('.oxd-table-cell-actions > :nth-child(2)').click()
        cy.get('.orangehrm-modal-footer > .oxd-button--ghost').contains("No, Cancel").click()
        cy.searchEmployeeById("existingEmployee", true)
    }),

    it("Dado que o login foi feito com sucesso, E estou no modulo PIM, Quando pesquiso um funcionario pelo ID, E clico em excluir, Então o funcionario nãodeve existir na lista", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.searchEmployeeById("existingEmployeeT", true)
        cy.get('.oxd-table-cell-actions > :nth-child(2)').click()
        cy.get('.oxd-button--label-danger').click()
        cy.searchEmployeeById("existingEmployeeT", false)
    })
})