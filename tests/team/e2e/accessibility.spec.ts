import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { test, expect } from './fixtures/roles';

const reportDir = path.join(process.cwd(), 'reports', 'axe', 'after');
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function writeAxeReport(name: string, results: unknown): Promise<void> {
  await mkdir(reportDir, { recursive: true });
  await writeFile(
    path.join(reportDir, name),
    JSON.stringify(results, null, 2),
    'utf8',
  );
}

test.describe('Accessibility: Axe WCAG 2.1 AA', () => {
  test('speaker proposal form has no Axe violations', async ({ speakerPage }) => {
    await speakerPage.goto('/sqe-conf/submit/');
    await expect(speakerPage.locator('form').filter({ has: speakerPage.locator('textarea#id_abstract') })).toBeVisible();

    const results = await new AxeBuilder({ page: speakerPage })
      .withTags(wcagTags)
      .analyze();
    await writeAxeReport('speaker-form.json', results);

    expect(results.violations).toEqual([]);
  });

  test('organiser submission detail has no Axe violations', async ({
    organiserPage,
  }) => {
    await organiserPage.goto('/orga/event/sqe-conf/submissions/AZQBYH/');
    await expect(organiserPage.locator('.submission-state-dropdown')).toBeVisible();

    const results = await new AxeBuilder({ page: organiserPage })
      .withTags(wcagTags)
      .analyze();
    await writeAxeReport('organiser-review.json', results);

    expect(results.violations).toEqual([]);
  });
});
