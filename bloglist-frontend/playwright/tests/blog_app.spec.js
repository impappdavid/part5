const { test, expect, beforeEach, describe } = require('@playwright/test')
const axios = require('axios')

describe('Blog app', () => {
  beforeEach(async ({ page }) => {
    await axios.post('http://localhost:3003/api/testing/reset')
    
    await axios.post('http://localhost:3003/api/users', {
      username: 'testuser',
      name: 'Test User',
      password: 'password123'
    })

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    const username = page.getByLabel('username')
    
    await expect(username).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByLabel('username').fill('testuser')
      await page.getByLabel('password').fill('password123')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByLabel('username').fill('testuser')
      await page.getByLabel('password').fill('wrong')
      await page.getByRole('button', { name: 'login' }).click()

      const errorDiv = page.locator('.error') 
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
      
      await expect(page.getByText('Test User logged in')).not.toBeVisible()
    })
  })
})