import type {Page} from '@playwright/test';

export const createPlanet = async (page: Page, planetName: string) => {
    await page.getByRole('combobox').selectOption('Planet');
    await page.getByPlaceholder('Enter Planet Name').fill(planetName);
    await page.getByRole('button', {name: 'Choose File'}).setInputFiles('../src/main/resources/Celestial-Images/planet-1.jpg');
    await page.getByRole('button', {name: 'Submit Planet'}).click();
}