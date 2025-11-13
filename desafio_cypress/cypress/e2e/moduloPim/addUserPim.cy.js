describe("Cenario: Açoes no modulo PIM", () => {
    it("Dado que o login foi feito com sucesso, E navego para pagina de PIM, Então deve existir um botão '+Add'", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.get(".oxd-button").contains("Add").should("be.visible")
    })

    it("Dado que o login foi feito com sucesso, E navego para pagina de PIM, Quando clico no botão '+Add', Então deve ser redirecionado para a tela de cadastro de Funcionario", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.get(".oxd-button").contains("Add").click()
        cy.url().should("include", "/web/index.php/pim/addEmployee")
    }),

    it("Dado que o login foi feito com sucesso, E navego para pagina de PIM, Quando clico no botão '+Add', E adiciono um funcionario sem preencher os campos, Então deve aparecer mensagens de erros", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.get(".oxd-button").contains("Add").click()
        cy.get('.oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input').clear()
        cy.get(".oxd-button").contains("Save").click()
        cy.get('.--name-grouped-field > :nth-child(1) > .oxd-text').contains("Required").should("be.visible")
        cy.get('.--name-grouped-field > :nth-child(3) > .oxd-text').contains("Required").should("be.visible")
    }),

    it("Dado que o login foi feito com sucesso, E navego para pagina de PIM, Quando clico no botão '+Add', E adiciono um funcionario com employee id repetido, Então deve aparecer uma mensagem de erro", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.get(".oxd-button").contains("Add").click()
        cy.addEmployee('existingEmployee')       
        cy.get('.oxd-input-group > .oxd-text').contains("Employee Id already exists").should("be.visible")
    })

    it("Dado que o login foi feito com sucesso, E navego para pagina de PIM, Quando clico no botão '+Add', E adiciono um funcionario novo sem dados de login, Então deve adicionado", () => {
        cy.visit("/web/index.php/auth/login")
        cy.login("validUser")
        cy.share("PIM")
        cy.get('ul.oxd-main-menu').find('li').should('have.length', 1).should('have.text', 'PIM').click()
        cy.get(".oxd-button").contains("Add").click()
        cy.addEmployee('newEmployee')       
        cy.url().should("include", "/web/index.php/pim/viewPersonalDetails")
        cy.get(':nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').should('be.visible').and('have.value', 7079)
    })

})