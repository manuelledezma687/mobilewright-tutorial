import { test, expect } from './fixtures';
import { env } from '../src/config/env';


test('Login de Usuario TestBank',  async({ screen, loginScreen }) => {
    await loginScreen.login(env.userBank,env.userPassword);
    await expect(screen.getByTestId('com.testarudo.testabank:id/tv_welcome')).toHaveText('Hola, Demo');
})