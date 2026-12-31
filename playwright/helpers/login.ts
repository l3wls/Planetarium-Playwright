import type {User} from '../test-data/users.js';
import type {Page} from '@playwright/test';

export async function login(page: Page, user: User){
    await page.goto('http://localhost:8080');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', {name:'Login'}).click();
};