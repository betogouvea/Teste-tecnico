import { LoginPage } from '../pages/LoginPage'
import { MyAccountPage } from '../pages/MyAccountPage'
import { RegisterIncorrect } from '../pages/RegisterIncorrect';
import { RegisterPage } from '../pages/RegisterPage'

export class LojaVirtualPOM {
  loginPage = new LoginPage();
  myAccountPage = new MyAccountPage();
  RegisterPage = new RegisterPage();
  RegisterIncorrect = new RegisterIncorrect();

  loginBemSucedido() {
    this.loginPage.visit();
    this.loginPage.fillEmail('teste@teste.com');
    this.loginPage.fillPassword('123456');
    this.loginPage.clickLogin();
    this.loginPage.confirmarMensagemLogin();
    this.loginPage.confirmarLogin();
  };

  logoutDaConta() {
    this.loginPage.visit();
    this.loginPage.fillEmail('teste@teste.com');
    this.loginPage.fillPassword('123456');
    this.loginPage.clickLogin();
    this.loginPage.confirmarMensagemLogin();
    this.loginPage.confirmarLogin();
    this.myAccountPage.clickLogout();
  };
  ContaNova() {
    this.loginPage.visit();
    this.RegisterPage.novoCadastro();
    this.RegisterPage.nomeUsuario();
    this.RegisterPage.email();
    this.RegisterPage.senha();
    this.RegisterPage.cadastrar();
    this.RegisterPage.confirmaCadastro();
    this.RegisterPage.confirmaNome();
    this.RegisterPage.confirmaButton();

  };
  ContaNovaNomeIncorreto() {
    this.loginPage.visit();
    this.RegisterIncorrect.novoCadastro();
    this.RegisterIncorrect.email('beto#gmail.com');
    this.RegisterIncorrect.senha('123456');
    this.RegisterIncorrect.cadastrar();
    this.RegisterIncorrect.campoNomeInvalido();


  };
  ContaNovaSenhaIncorreta() {
    this.loginPage.visit();
    this.RegisterIncorrect.novoCadastro();
    this.RegisterIncorrect.nomeUsuario('beto');
    this.RegisterIncorrect.email('beto@beto.com');
    this.RegisterIncorrect.cadastrar();
    this.RegisterIncorrect.campoSenhaInvalido();


  };
  ContaNovaEmailIncorreto() {
    this.loginPage.visit();
    this.RegisterIncorrect.novoCadastro();
    this.RegisterIncorrect.nomeUsuario('beto');
    this.RegisterIncorrect.senha('12345678');
    this.RegisterIncorrect.cadastrar();
    this.RegisterIncorrect.campoEmailInvalido();


  };

  loginComCamposVazios() {
    this.loginPage.visit();
    this.loginPage.verificaMensagemEmail();
  };
};
