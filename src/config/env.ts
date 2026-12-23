import 'dotenv/config';
import path from 'node:path';

export const env = {
    appId : process.env.APP_ID || 'com.testarudo.testabank',
    deviceName: process.env.DEVICE_NAME || '.*',
    appPath : path.resolve(process.env.APP_PATH || './app/app.apk'),
    userBank: process.env.USER_BANK || 'demo',
    userPassword: process.env.USER_PASSWORD || '1234',
};