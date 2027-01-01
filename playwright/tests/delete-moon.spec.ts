import {test, expect} from '@playwright/test';
import {login} from '../helpers/login.js';
import {users} from '../test-data/users.js';
import {deleteMoon} from '../helpers/delete-moon.js';

test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for(const user of [users.batman, users.superman]){
    test(`${user.username} can delete ${user.moon}`, async ({page}) => {
        await login(page, user);
        const moonCell = page.getByRole('cell', {name: user.moon, exact: true})
        await expect(moonCell).toBeVisible();
        await deleteMoon(page, user.moon);
        await expect(moonCell).toBeHidden();
    });
}