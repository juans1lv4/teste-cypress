describe("testar siatema de saude", () => {
  it("Entrar no link cadastro", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
  });
  it("Preencher o formulario cadastrado (NOME)", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
    cy.get('[data-test="inputNome"]').type("Juan Silva");
  });
  it("Preencher o formulario cadastrado (CNPJ)", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
    cy.get('[data-test="inputCNPJ"]').type("20.182.807/0001-42");
  });
  it("Preencher o formulario cadastrado (EMAIL)", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
    cy.get('[data-test="inputEmail"]').type("juansilva.teste@gmail.com");
  });
  it("Preencher o formulario cadastrado (SENHA)", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
    cy.get('[data-test="inputSenha"]').type("12345678");
  });
  it("Preencher o formulario cadastrado (CONFIRMAR-SENHA)", () => {
    cy.visit("http://localhost:3000/");
    cy.get('[href="/cadastro"]').click();
    cy.get('[data-test="inputSenhaVerificada"]').type("12345678");
  });
});
