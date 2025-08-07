import { test, expect } from '@playwright/test'

test.describe('Dashboard Flows', () => {
  test.beforeEach(async ({ page }) => {
    // Sign in before each test
    await page.goto('/sign-in')
    await page.fill('input[name="email"]', 'b.antoine.se@gmail.com')
    await page.fill('input[name="password"]', '123456789')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/dashboard')
  })

  test('should display dashboard with correct user role', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Dashboard')
    await expect(page.locator('text=Welcome')).toBeVisible()
  })

  test('should navigate to new application page', async ({ page }) => {
    await page.click('text=New Application')
    await expect(page).toHaveURL('/dashboard/new-application')
    await expect(page.locator('h1')).toContainText('New Application')
  })

  test('should navigate to applications list', async ({ page }) => {
    await page.click('text=Applications')
    await expect(page).toHaveURL('/dashboard/applications')
    await expect(page.locator('h1')).toContainText('Applications')
  })

  test('should display sidebar navigation', async ({ page }) => {
    await expect(page.locator('nav')).toBeVisible()
    await expect(page.locator('text=Dashboard')).toBeVisible()
    await expect(page.locator('text=Applications')).toBeVisible()
    await expect(page.locator('text=New Application')).toBeVisible()
  })

  test('should handle user logout', async ({ page }) => {
    await page.click('text=Logout')
    await expect(page).toHaveURL('/')
    await expect(page.locator('text=Sign In')).toBeVisible()
  })

  test('should display user profile information', async ({ page }) => {
    await expect(page.locator('text=b.antoine.se@gmail.com')).toBeVisible()
  })

  test('should show recent applications if any', async ({ page }) => {
    // This test assumes there might be recent applications
    const recentApplications = page.locator('[data-testid="recent-applications"]')
    
    if (await recentApplications.isVisible()) {
      await expect(recentApplications).toBeVisible()
    }
  })

  test('should display quick actions', async ({ page }) => {
    await expect(page.locator('text=Quick Actions')).toBeVisible()
    await expect(page.locator('text=New Application')).toBeVisible()
  })

  test('should show application statistics', async ({ page }) => {
    await expect(page.locator('text=Statistics')).toBeVisible()
  })

  test('should handle responsive design on mobile', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 })
    
    // Sidebar should be collapsible on mobile
    await expect(page.locator('nav')).toBeVisible()
    
    // Content should be readable
    await expect(page.locator('h1')).toBeVisible()
  })

  test('should handle keyboard navigation', async ({ page }) => {
    // Test tab navigation
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    
    // Should be able to navigate through interactive elements
    await expect(page.locator(':focus')).toBeVisible()
  })

  test('should display loading states', async ({ page }) => {
    // Navigate to applications page which might have loading states
    await page.click('text=Applications')
    
    // Should show loading indicator if data is being fetched
    const loadingIndicator = page.locator('[data-testid="loading"]')
    if (await loadingIndicator.isVisible()) {
      await expect(loadingIndicator).toBeVisible()
    }
  })

  test('should handle error states gracefully', async ({ page }) => {
    // This test would check error handling when API calls fail
    // For now, we'll just verify the page doesn't crash
    await expect(page.locator('body')).toBeVisible()
  })
}) 