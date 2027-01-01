import type {Page} from '@playwright/test';

export const getPlanetId = async (page: Page, planetName: string) => {
    const planetRow = page.getByRole('row').filter({
        has: page.getByRole('cell', {name: planetName, exact: true}),
    });
    return await planetRow.getByRole('cell').nth(1).innerText();
}