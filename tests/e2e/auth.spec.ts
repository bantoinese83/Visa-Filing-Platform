import { test, expect } from '@playwright/test'

test.describe('Authentication Flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to sign in page', async ({ page }) => {
    await page.click('text=Sign In')
    await expect(page).toHaveURL('/sign-in')
    await expect(page.locator('h1')).toContainText('Sign In')
  })

  test('should navigate to sign up page', async ({ page }) => {
    await page.click('text=Sign Up')
    await expect(page).toHaveURL('/sign-up')
    await expect(page.locator('h1')).toContainText('Sign Up')
  })

  test('should display validation errors for invalid sign in', async ({ page }) => {
    await page.goto('/sign-in')
    
    // Try to submit empty form
    await page.click('button[type="submit"]')
    
    // Should show validation errors
    await expect(page.locator('text=Email is required')).toBeVisible()
    await expect(page.locator('text=Password is required')).toBeVisible()
  })

  test('should display validation errors for invalid sign up', async ({ page }) => {
    await page.goto('/sign-up')
    
    // Try to submit empty form
    await page.click('button[type="submit"]')
    
    // Should show validation errors
    await expect(page.locator('text=Name is required')).toBeVisible()
    await expect(page.locator('text=Email is required')).toBeVisible()
    await expect(page.locator('text=Password is required')).toBeVisible()
  })

  test('should validate email format', async ({ page }) => {
    await page.goto('/sign-up')
    
    // Enter invalid email
    await page.fill('input[name="email"]', 'invalid-email')
    await page.fill('input[name="name"]', 'Test User')
    await page.fill('input[name="password"]', 'Password123!')
    
    await page.click('button[type="submit"]')
    
    // Should show email validation error
    await expect(page.locator('text=Invalid email format')).toBeVisible()
  })

  test('should validate password strength', async ({ page }) => {
    await page.goto('/sign-up')
    
    // Enter weak password
    await page.fill('input[name="name"]', 'Test User')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'weak')
    
    await page.click('button[type="submit"]')
    
    // Should show password validation error
    await expect(page.locator('text=Password must be at least 8 characters')).toBeVisible()
  })

  test('should successfully sign up new user', async ({ page }) => {
    await page.goto('/sign-up')
    
    // Fill in valid form data
    await page.fill('input[name="name"]', 'Test User')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'Password123!')
    await page.selectOption('select[name="role"]', 'applicant')
    
    await page.click('button[type="submit"]')
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard')
  })

  test('should successfully sign in existing user', async ({ page }) => {
    await page.goto('/sign-in')
    
    // Fill in valid credentials
    await page.fill('input[name="email"]', 'b.antoine.se@gmail.com')
    await page.fill('input[name="password"]', '123456789')
    
    await page.click('button[type="submit"]')
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard')
  })

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/sign-in')
    
    // Fill in invalid credentials
    await page.fill('input[name="email"]', 'invalid@example.com')
    await page.fill('input[name="password"]', 'wrongpassword')
    
    await page.click('button[type="submit"]')
    
    // Should show error message
    await expect(page.locator('text=Invalid credentials')).toBeVisible()
  })

  test('should navigate between sign in and sign up pages', async ({ page }) => {
    await page.goto('/sign-in')
    
    // Click link to sign up
    await page.click('text=Don\'t have an account?')
    await expect(page).toHaveURL('/sign-up')
    
    // Click link back to sign in
    await page.click('text=Already have an account?')
    await expect(page).toHaveURL('/sign-in')
  })
}) 