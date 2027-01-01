import {test, expect} from '@playwright/test';
import {users} from '../test-data/users.js';
import {login} from '../helpers/login.js';

test.beforeAll(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for(const user of [users.batman,users.superman]){
    test(`${user.username} can be logged in`, async ({page}) => {
        await login(page, user);
        await expect(page).toHaveURL('http://localhost:8080/planetarium');
        await expect(page).toHaveTitle('Home');
    });
}