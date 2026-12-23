import { defineConfig } from 'mobilewright';
import { env } from './src/config/env'

export default defineConfig({
    platform: 'android',
    bundleId: env.appId,
    installApps: env.appPath,
    deviceName: new RegExp(env.deviceName),
    testDir: './tests',
    timeout: 120_000,
    workers: 1,
    expect: { timeout: 15_000 },
    use: {
        actionTimeout: 15_000,
        screenshot: 'only-on-failure',
    }
})