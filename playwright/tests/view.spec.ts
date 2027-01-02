import {test, expect} from '@playwright/test';
import {login} from '../helpers/login.js';
import {viewers} from '../test-data/users.js';

test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for(const {user, otherUser} of viewers){
    test(`user ${user.username} only sees their own planet and moon`, async ({page}) => {
        await login(page, user);
        await expect(page.getByRole('cell', {name: user.planet, exact: true})).toBeVisible();
        await expect(page.getByRole('cell', {name: user.moon, exact: true})).toBeVisible();
        await expect(page.getByRole('cell', {name: otherUser.planet, exact: true})).toBeHidden();
        await expect(page.getByRole('cell', {name: otherUser.moon, exact: true})).toBeHidden();
    });
}

test('logged out user cannot see the home page', async ({page}) => {
    await page.goto('http://localhost:8080/planetarium');
    await expect(page).toHaveTitle('Planetarium Login');
});