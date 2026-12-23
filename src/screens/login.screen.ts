import BaseScreen from "./base.screen";


export default class LoginScreen extends BaseScreen {

    private readonly userInput = () => this.screen.getByTestId('com.testarudo.testabank:id/et_user');
    private readonly passwordInput = () => this.screen.getByTestId('com.testarudo.testabank:id/et_password');
    private readonly loginButton = () => this.screen.getByTestId('com.testarudo.testabank:id/btn_login');

    async login( user: string, password: string) {
        await this.userInput().fill(user);
        await this.passwordInput().fill(password);
        await this.loginButton().tap();
    }
}