import { expect, test } from '@nuxt/test-utils/playwright';

test('retrieves a new puzzle when the new puzzle button is pressed', async ({ page, goto }) => {
  await goto('/puzzles/normal/5x5', { waitUntil: 'hydration' });

  // Read puzzle ID
  const puzzleIdContainer = page.getByLabel('puzzle-id');
  const initialId = await puzzleIdContainer.textContent();

  // Click new puzzle button
  await page.getByRole('button', { name: 'New Puzzle', exact: true }).click();
  await page.waitForTimeout(1000);

  // Await puzzle ID change
  await expect(puzzleIdContainer).not.toHaveText(initialId);

  // Navigate to puzzle selection page
  await page.getByRole('link', { name: 'Back to Puzzle Selection', exact: true }).click();

  // Verify navigation to puzzle selection page
  await page.waitForURL(`**/play`);
  expect(new URL(page.url()).pathname).toBe('/play');

  // Navigate to puzzle by ID
  const id = initialId.substring(12);
  await page.getByRole('textbox', { name: 'Puzzle ID', exact: true }).fill(id);
  await page.getByRole('button', { name: 'Find Puzzle', exact: true }).click();

  // Verify navigation to puzzle page
  const expectedPath = `/puzzles/id/${id}`;
  await page.waitForURL(`**${expectedPath}`);
  expect(new URL(page.url()).pathname).toBe(expectedPath);

  // Click new puzzle button
  await page.getByRole('button', { name: 'New Puzzle', exact: true }).click();

  // Await ID change
  await expect(puzzleIdContainer).not.toContainText(id);
});
