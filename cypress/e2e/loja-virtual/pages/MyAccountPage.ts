export class MyAccountPage {
  private readonly MENU_SETTINGS: string = '#userLogged'
  private readonly LOGOUT_CONFIRM_BUTTON: string = 'button.swal2-confirm'
  private readonly LOGOUT_BUTTON: string = '#userLogged a[href="/my-account#!"]'

  clickLogout(): void {
    cy.get(this.MENU_SETTINGS).realHover();
    cy.get(this.LOGOUT_BUTTON).click({ force: true });
    cy.get(this.LOGOUT_CONFIRM_BUTTON).click();
  };

  menuUsuario(): void {
    cy.get(this.MENU_SETTINGS).click();
  };

  shouldShowMyAccountHeading(): void {
    cy.get(this.MENU_SETTINGS).should('contain', 'teste@teste.com');
  };

};
