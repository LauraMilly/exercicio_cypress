describe('Agenda de Contatos - EBAC', () => {

  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Maria Silva')
    cy.get('input[placeholder="E-mail"]').type('maria@email.com')
    cy.get('input[placeholder="Telefone"]').type('81999999999')

    cy.contains('Adicionar').click()

    cy.contains('Maria Silva').should('exist')
    cy.contains('maria@email.com').should('exist')
    cy.contains('81999999999').should('exist')
  })

  it('Deve editar o contato Maria Silva', () => {
    cy.contains('Maria Silva')
      .closest('.contato')
      .find('button')
      .eq(1)
      .click()

    cy.get('input[placeholder="Nome"]')
      .clear()
      .type('Maria Silva Editada')

    cy.contains('Salvar').click()

    cy.contains('Maria Silva Editada').should('exist')
  })

  it('Deve excluir um contato', () => {
    cy.contains('Maria Silva').closest('.contato').find('button').eq(0).click()

    cy.contains('Maria Souza').should('not.exist')
  })

})
