Cypress.Commands.add("login", (userType) => {
  cy.fixture("users").then((users) => {
    const user = users[userType];

    cy.get(
      ":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input"
    ).clear().type(user.username);

    cy.get(
      ":nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input"
    ).clear().type(user.password);

    cy.get(".oxd-button").click();
  });
});

Cypress.Commands.add("search", (componentKey) => {
  cy.fixture("side_bar_components").then((components) => {
    const componentName = components.sidebar[componentKey];

    if (!componentName) {
      throw new Error(
        `Componente "${componentKey}" não encontrado no fixture side_bar_components.json`
      );
    }

    cy.get(".oxd-input").clear().type(componentName);
  });
});

Cypress.Commands.add("listComponent", (componentKey) => {
  cy.fixture("side_bar_components").then((components) => {
    const valoresEsperados = Object.values(components[componentKey]);
    cy.get(".oxd-main-menu-item").should("exist");
    valoresEsperados.forEach((nome) => {
      cy.get(".oxd-main-menu-item").should("contain.text", nome);
    });
  });
});


Cypress.Commands.add("addEmployee", (employeeType) => {
  cy.fixture("employees").then((employees) => {
    const employee = employees[employeeType];

    cy.get(".--name-grouped-field > :nth-child(1) > :nth-child(2) > .oxd-input")
      .clear()
      .type(employee.firstName);
    cy.get(":nth-child(3) > :nth-child(2) > .oxd-input")
      .clear()
      .type(employee.lastName);
    cy.get(".oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input")
      .clear()
      .type(employee.employeeId);
    cy.get(".oxd-button").contains("Save").click();
  });
});

Cypress.Commands.add("searchEmployeeById", (employeeType, shouldExist = true) => {
    cy.fixture("employees").then((employees) => {
      const employee = employees[employeeType];

      cy.get(":nth-child(2) > .oxd-input").clear().type(employee.employeeId);
      cy.get(".oxd-button").contains("Search").click();

      if (shouldExist) {
        cy.get(".oxd-table-card > .oxd-table-row")
          .contains(employee.firstName)
          .should("be.visible");
      } else {
        cy.get(".oxd-toast").contains("No Records Found").should("be.visible");
      }
    });
  }
);

Cypress.Commands.add("searchEmployeeByName", (employeeType, shouldExist = true) => {
  cy.fixture("employees").then((employees) => {
    const employee = employees[employeeType];

    cy.get(
      ":nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-autocomplete-wrapper > .oxd-autocomplete-text-input > input"
    ).clear().type(employee.firstName);
    cy.get(".oxd-button").contains("Search").click();

    if (shouldExist) {
      cy.get(".oxd-table-card > .oxd-table-row")
        .contains(employee.firstName)
        .should("be.visible");
    } else {
      cy.get(".oxd-toast").contains("No Records Found").should("be.visible");
    }
  });
});
