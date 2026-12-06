import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/kn', '/en', '/kn/find-schemes', '/en/schemes', '/kn/centers', '/en/assistant'];

test.describe('Accessibility (Axe WCAG 2.1 AA)', () => {
  for (const route of ROUTES) {
    test(`no critical accessibility violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();

      const critical = results.violations.filter((v) => v.impact === 'critical');
      expect(critical).toEqual([]);
    });
  }
});
