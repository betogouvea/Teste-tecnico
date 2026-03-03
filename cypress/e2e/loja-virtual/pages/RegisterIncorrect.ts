export class RegisterIncorrect {
  private readonly EMAIL: string = '#email';
  private readonly USUARIO: string = '#user';
  private readonly PASSWORD: string = '#password';
  private readonly BTN_REGISTRAR: string = '#btnRegister';
  private readonly ACCOUNT_FORM: string = '#createAccount';
  private readonly BTN_OK: string = 'button.swal2-confirm';
  private readonly MENSAGEM_ERRO: string = '#errorMessageFirstName';


  campoNomeInvalido(): void {
    cy.get(this.MENSAGEM_ERRO).contains('O campo nome deve ser prenchido');
  };

  campoEmailInvalido(): void {
    cy.get(this.MENSAGEM_ERRO).contains('O campo e-mail deve ser prenchido');
  };

  campoSenhaInvalido(): void {
    cy.get(this.MENSAGEM_ERRO).contains('O campo senha deve ter pelo menos 6 dígitos');
  };

  novoCadastro(): void {
    cy.get(this.ACCOUNT_FORM).click();
  };

  nomeUsuario(name: string): void {
    cy.get(this.USUARIO).click().type(name);
  };

  email(email: string): void {
    cy.get(this.EMAIL).click().type(email);
  };

  senha(senha: string): void {
    cy.get(this.PASSWORD).type(senha);
  };

  cadastrar(): void {
    cy.get(this.BTN_REGISTRAR).click();
  };

  confirmaButton(): void {
    cy.get(this.BTN_OK).click();

  };
};