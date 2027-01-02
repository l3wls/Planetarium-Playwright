import {test, expect} from '@playwright/test';
import {registerUser} from '../helpers/register.js';
import {newUser} from '../test-data/users.js';
import {login} from '../helpers/login.js';

test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

test('user can register', async ({page}) => {
    await registerUser(page, newUser.username, newUser.password);
    await expect(page).toHaveTitle('Planetarium Login');
    await login(page, newUser);
    await expect(page).toHaveTitle('Home');
});
