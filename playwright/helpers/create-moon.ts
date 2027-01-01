import type {Page} from '@playwright/test';

export const createMoon = async (page: Page, moonName: string, planetID: string) => {
    await page.getByRole('combobox').selectOption('Moon');
    await page.getByPlaceholder('Enter Moon Name').fill(moonName);
    await page.getByPlaceholder('Enter Orbited Planet Id').fill(planetID);
    await page.getByRole('button', {name: 'Choose File'}).setInputFiles('../src/main/resources/Celestial-Images/moon-3.jpg');
    await page.getByRole('button', {name: 'Submit Moon'}).click();
}
