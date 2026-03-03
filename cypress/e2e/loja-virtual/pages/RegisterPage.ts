export class RegisterPage {
  private readonly EMAIL: string = '#email'
  private readonly USUARIO: string = '#user'
  private readonly PASSWORD: string = '#password'
  private readonly BTN_REGISTRAR: string = '#btnRegister'
  private readonly BTN_OK: string = 'button.swal2-confirm'
  private readonly ACCOUNT_FORM: string = '#createAccount'
  private readonly CONFIRMAR_CADASTRO: string = '#swal2-title'
  private readonly CONFIRMAR_NOME: string = '#swal2-html-container'


  novoCadastro(): void {
    cy.get(this.ACCOUNT_FORM).click();
  };

  nomeUsuario(): void {
    cy.get(this.USUARIO).click().type('beto gouvea');
  };

  email(): void {
    cy.get(this.EMAIL).click().type('beto@teste.com');
  };

  senha(): void {
    cy.get(this.PASSWORD).type('123456');
  };

  cadastrar(): void {
    cy.get(this.BTN_REGISTRAR).click();
  };

  confirmaCadastro(): void {
    cy.get(this.CONFIRMAR_CADASTRO).contains('Cadastro realizado!');
  };

  confirmaNome(): void {
    cy.get(this.CONFIRMAR_NOME).contains('Bem-vindo beto gouvea');
  };

  confirmaButton(): void {
    cy.get(this.BTN_OK).click();

  };
};