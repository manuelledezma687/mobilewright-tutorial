import { test as base } from '@mobilewright/test';
import { screenFixtures, type Screens } from '../src/screens';

export const test = base.extend<Screens>(screenFixtures);
export { expect } from '@mobilewright/test';