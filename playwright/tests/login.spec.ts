import {test, expect} from '@playwright/test';
import {users} from '../test-data/users.js';
import {login} from '../helpers/login.js';

test.beforeAll(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

test('login test', async ({page}) => {
    await login(page, users.batman);
    await expect(page).toHaveURL('http://localhost:8080/planetarium');
    await expect(page).toHaveTitle('Home');
});