import {test, expect} from '@playwright/test';
import {createMoon} from '../helpers/create-moon.js';
import {login} from '../helpers/login.js';
import {getPlanetId} from '../helpers/get-planet-id.js';
import {newMoons} from '../test-data/moon.js';


test.beforeEach(async ({request}) => {
    const response = await request.post('http://localhost:8080/reset');
    expect(response.ok()).toBeTruthy();
});

for(const {user, moonName} of newMoons){
    test(`${user.username} can create ${moonName}`, async ({page}) => {
        await login(page, user);
        const planetId = await getPlanetId(page, user.planet);
        const moonCell = page.getByRole('cell', {name: moonName, exact: true});
        await expect(moonCell).toBeHidden();
        await createMoon(page, moonName, planetId);
        await expect(moonCell).toBeVisible();
    });
}