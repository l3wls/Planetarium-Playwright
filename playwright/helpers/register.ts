import type {Page} from '@playwright/test';

export const registerUser = async (page: Page, username: string, password: string) => {
    await page.goto('http://localhost:8080/register');
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', {name: 'Create'}).click();
    
}