import {test, expect} from '@playwright/test';
import {createPlanet} from '../helpers/create-planet.js';
import {login} from '../helpers/login.js';
import {newPlanet} from '../test-data/planet.js';

test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for(const {user, planetName} of newPlanet) {
    test(`${user.username} can create ${planetName}`, async ({page}) => {
        await login(page, user);
        await expect(page.getByRole('cell', {name: user.planet, exact: true})).toBeVisible();
        const planetCell = page.getByRole('cell', {name: planetName, exact: true});
        await expect(planetCell).toBeHidden();
        await createPlanet(page, planetName);
        await expect(planetCell).toBeVisible();
    });
}
