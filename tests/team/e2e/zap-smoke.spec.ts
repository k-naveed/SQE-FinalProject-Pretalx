import { test, expect } from './fixtures/roles';

test.describe('ZAP passive smoke flows', () => {
  test('public speaker submission page loads', async ({ speakerPage }) => {
    const response = await speakerPage.goto('/sqe-conf/submit/');

    expect(response?.status()).toBe(200);
    await expect(speakerPage.locator('form').filter({ has: speakerPage.locator('textarea#id_abstract') })).toBeVisible();
  });

  test('organiser submission list loads', async ({ organiserPage }) => {
    const response = await organiserPage.goto('/orga/event/sqe-conf/submissions/');

    expect(response?.status()).toBe(200);
    await expect(organiserPage.locator('body')).toContainText('Sessions');
  });

  test('assigned reviewer review form loads', async ({ reviewerPage }) => {
    const response = await reviewerPage.goto(
      '/orga/event/sqe-conf/submissions/AZQBYH/reviews/'
    );

    expect(response?.status()).toBe(200);
    await reviewerPage.locator('#edit-review').click();
    await expect(reviewerPage.locator('textarea[name="text"]:visible').first()).toBeVisible();
  });
});
