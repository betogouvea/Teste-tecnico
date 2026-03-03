export class LoginPage {
  private readonly EMAIL: string = '#user'
  private readonly PASSWORD: string = '#password'
  private readonly BTN_OK: string = '.swal2-confirm'
  private readonly SUBMIT_LOGIN: string = '#btnLogin'
  private readonly CONFIRM_LOGIN: string = '.swal2-popup'
  private readonly LOGIN_FIELD: string = '.invalid_input'

  visit(): void {
    cy.visit('/login');
  };

  fillEmail(email: string): void {
    cy.get(this.EMAIL).type(email);
  };

  fillPassword(password: string): void {
    cy.get(this.PASSWORD).type(password);
  };

  clickLogin(): void {
    cy.get(this.SUBMIT_LOGIN).click();
  };

  confirmarMensagemLogin(): void {
    cy.get(this.CONFIRM_LOGIN).should('be.visible');
  };

  confirmarLogin(): void {
    cy.get(this.BTN_OK).click();
  };

  shouldBeOnLoginPage(): void {
    cy.url().should('include', '/login');
  };

  verificaMensagemEmail(): void {
    cy.get(this.SUBMIT_LOGIN).click();
    cy.get(this.LOGIN_FIELD).contains('E-mail inválido.');
  };
};
