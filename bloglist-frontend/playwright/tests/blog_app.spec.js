const { test, expect } = require('@playwright/test')

describe('Blog app', () => {
    beforeEach(async ({ page }) => {
        await page.goto('http://localhost:5173')
    })


    test('login form is visible', async ({ page }) => {

        const usernameInput = page.getByRole('textbox').first()

        await expect(usernameInput).toBeVisible()
    })
})