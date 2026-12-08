const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const DashboardPage = require('../pages/DashboardPage');

test.describe('Dashboard module', () => {

test.beforeEach(async ({ page }) => {

const login = new LoginPage(page);

await login.login(

process.env.ORANGEHRM_USERNAME,

process.env.ORANGEHRM_PASSWORD

 );

 });

test('dashboard is displayed after login', async ({ page }) => {

const dashboard = new DashboardPage(page);

await expect(dashboard.dashboardHeading).toBeVisible();

await expect(page).toHaveURL(/dashboard/);

 });

test('profile menu is visible', async ({ page }) => {

const dashboard = new DashboardPage(page);

await expect(dashboard.profileMenu).toBeVisible();

 });

});