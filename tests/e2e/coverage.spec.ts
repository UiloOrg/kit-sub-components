import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：props 合并与事件串联', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#lab-title')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#lab-title', kind: 'focus' });

  await page.locator('#run-props').click();
  await expect(page.locator('#result-props')).toHaveText('true|own|2|true|true|true');

  await page.locator('#run-events').click();
  await expect(page.locator('#result-events')).toHaveText('own:opened,sub:opened|opened');

  await page.locator('#event-trigger').click();
  await expect(page.locator('#result-order')).toHaveText('own:click,sub:click');
  await page.locator('#result-order').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '02-result', { selector: '#result-order', kind: 'after' });

  expect(errors).toEqual([]);
});
