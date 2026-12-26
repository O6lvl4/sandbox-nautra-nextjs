export default async ({ app, step, assert }) => {
  await step('the list has the seeds', () => app.getByText('SQLite に保存する').waitFor());
  await step('React runs in the page', () => app.getByText(/この画面を開いて[1-9]/).waitFor());
  await step('an item is added', async () => {
    await app.getByLabel('やること').fill('ブラウザで Next.js を動かす');
    await app.getByRole('button', { name: '追加' }).click();
    await app.locator('li', { hasText: 'ブラウザで Next.js を動かす' }).waitFor();
  });
  const item = app.locator('li', { hasText: 'ブラウザで Next.js を動かす' });
  await step('it is finished', async () => {
    await item.getByRole('button', { name: '完了にする' }).click();
    await item.getByRole('button', { name: '未完了に戻す' }).waitFor();
  });
  await step('it is deleted', async () => {
    await item.getByRole('button', { name: '削除' }).click();
    await item.waitFor({ state: 'detached' });
    assert.equal(await app.locator('li').count(), 3);
  });
};
