import type {Page} from '@playwright/test';

export const deletePlanet = async (page: Page, planetName: string) => {
    await page.getByRole('combobox').selectOption('Planet');
    await page.getByPlaceholder('name for celestial body to be deleted').fill(planetName);
    await page.getByRole('button', {name: 'Delete'}).click();
}