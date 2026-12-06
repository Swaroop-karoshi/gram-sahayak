import { test, expect } from '@playwright/test';

test.describe('GramSahayak E2E Flows (Desktop & 360px Mobile)', () => {
  test('Homepage loads in Kannada and switches to English cleanly', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/kn');
    await expect(page.locator('h1')).toContainText('ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು');

    // Switch to English
    await page.getByRole('button', { name: /Switch to English/i }).first().click();
    await expect(page).toHaveURL(/\/en/);
    await expect(page.locator('h1')).toContainText('Discover Government Schemes');
    expect(errors).toEqual([]);
  });

  test('Guest Quick Finder → Results → Scheme Details → Document Checklist', async ({ page }) => {
    await page.goto('/en/find-schemes');
    await page.getByRole('button', { name: /Quick Check/i }).click();

    // Step 1: Occupation (Farmer is pre-selected or click Next)
    await page.getByRole('button', { name: 'Next' }).click();
    // Step 2: Finances
    await page.getByRole('button', { name: 'Next' }).click();
    // Step 3: Review & Submit
    await page.getByRole('button', { name: /Check Eligible Schemes/i }).click();

    await expect(page).toHaveURL(/\/en\/find-schemes\/results/);
    await expect(page.locator('h1')).toContainText('Your Scheme Assessment Results');
    await expect(page.getByText('PM-KISAN')).toBeVisible();

    // Open Combined Document Checklist
    await page.getByRole('link', { name: /Combined Document Checklist/i }).click();
    await expect(page).toHaveURL(/\/en\/dashboard\/documents/);
    await expect(page.getByText('Aadhaar Card')).toBeVisible();
  });

  test('Centers page renders list and filters by Taluk', async ({ page }) => {
    await page.goto('/en/centers');
    await expect(page.locator('h1')).toContainText('Nearby Application Centers');
    await page.getByLabel('Filter by Taluk').selectOption('Gokak');
    await expect(page.getByText('Gokak Taluk Office')).toBeVisible();
  });

  test('AI Assistant responds to starter question', async ({ page }) => {
    await page.goto('/en/assistant');
    await page.getByText('What documents are required for PM-KISAN?').click();
    await expect(page.getByText(/PM-KISAN/i).first()).toBeVisible();
  });

  test('Admin Rule Tester evaluates profile live', async ({ page }) => {
    await page.goto('/en/admin');
    await page.getByRole('button', { name: 'Rule Tester' }).click();
    await expect(page.getByText('Engine Decision:')).toBeVisible();
    await expect(page.getByText('potentially_eligible')).toBeVisible();
  });
});
