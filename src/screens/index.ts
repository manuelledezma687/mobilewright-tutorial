import { Screen } from "mobilewright";
import LoginScreen from "./login.screen";

export type Screens = {
    loginScreen: LoginScreen;
};

export const screenFixtures = {
    loginScreen: async ({ screen }: { screen: Screen }, use: (s: LoginScreen) => Promise<void>) => {
        await use(new LoginScreen(screen));
    },
};