import { LojaVirtualPOM } from './pom/LojaVirtualPOM'

describe('Loja Virtual - Cadastro e Autenticação', () => {
  const pom = new LojaVirtualPOM()

  it('Cenário 1 - Cadastro bem-sucedido', () => {
    pom.ContaNova();
  });

  it('Cenário 2 - Logout da conta', () => {
    pom.logoutDaConta();
  });

  it('Cenário 3 - Tentativa de cadastro com dados inválidos', () => {
    pom.ContaNovaNomeIncorreto();
    pom.ContaNovaEmailIncorreto();
    pom.ContaNovaSenhaIncorreta();
  });

  it('Cenário 4 - Tentativa de cadastro com campos obrigatórios vazios', () => {
    pom.loginComCamposVazios();
  });
});
