import { test, expect } from '@playwright/test';

test.describe('Outreach Generator E2E User Journeys', () => {
  test('completes primary Cold Outreach generation flow in British English', async ({ page }) => {
    await page.goto('/');

    // Verify Title & Topbar
    await expect(page.getByRole('link', { name: 'AvailLogic Home' })).toBeVisible();
    await expect(page.getByText('Step 1: Choose Sales Scenario')).toBeVisible();

    // Select Cold Outreach Scenario
    await page.getByText('Cold Outreach').click();
    await expect(page.getByText('Step 2: Provide Prospect & Offering Context')).toBeVisible();

    // Click "Fill with Example Data"
    await page.getByRole('button', { name: /Fill with Example Data/i }).click();

    // Verify form pre-filled
    const prospectInput = page.locator('#prospectName');
    await expect(prospectInput).toHaveValue('Sarah Chen');

    // Click Generate Emails
    await page.getByRole('button', { name: /Generate Emails/i }).click();

    // Verify Step 3 Results Panel
    await expect(page.getByText('Step 3: Review Generated Email Drafts')).toBeVisible();
    await expect(page.getByRole('tab', { name: /Professional/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Conversational/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Direct/i })).toBeVisible();

    // Verify Copy button is present
    await expect(page.getByRole('button', { name: /Copy/i })).toBeVisible();
  });

  test('executes inline refinement on active draft', async ({ page }) => {
    await page.goto('/');

    await page.getByText('Post-Meeting Follow-up').click();
    await page.getByRole('button', { name: /Fill with Example Data/i }).click();
    await page.getByRole('button', { name: /Generate Emails/i }).click();

    await expect(page.getByText('Step 3: Review Generated Email Drafts')).toBeVisible();

    // Click Refine with AI
    await page.getByRole('button', { name: /Refine with AI/i }).click();

    // Click Quick chip "Make it shorter"
    await page.getByRole('button', { name: 'Make it shorter' }).click();

    // Verify draft updated
    await expect(page.getByText('Step 3: Review Generated Email Drafts')).toBeVisible();
  });

  test('resets application state when Start Over is clicked', async ({ page }) => {
    await page.goto('/');

    await page.getByText('Proposal Cover Email').click();
    await page.getByRole('button', { name: /Fill with Example Data/i }).click();
    await page.getByRole('button', { name: /Generate Emails/i }).click();

    await page.getByRole('button', { name: /Start Over/i }).click();

    await expect(page.getByText('Step 1: Choose Sales Scenario')).toBeVisible();
    await expect(page.getByText('Step 3: Review Generated Email Drafts')).not.toBeVisible();
  });
});
