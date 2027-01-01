import {test, expect} from '@playwright/test';
import {login} from '../helpers/login.js';
import {users} from '../test-data/users.js';
import {deletePlanet} from '../helpers/delete-planet.js';

test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for (const user of [users.batman, users.superman]){
    test(`${user.username} can delete ${user.planet}`, async ({page}) => {
        await login(page, user);
        const planetCell = page.getByRole('cell', {name: user.planet, exact: true})
        await expect(planetCell).toBeVisible();
        await deletePlanet(page, user.planet);
        await expect(planetCell).toBeHidden();
    })
}

