import type {Page} from '@playwright/test';

export const deleteMoon = async (page: Page, moonName: string) => {
    await page.getByRole('combobox').selectOption('Moon');
    await page.getByPlaceholder('name for celestial body to be deleted').fill(moonName);
    await page.getByRole('button', {name: 'Delete'}).click();
}