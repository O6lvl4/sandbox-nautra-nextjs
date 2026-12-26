// What the application itself says at a path in each language.
export const speaks = { path: '', en: 'To do', ja: 'やること', zh: '待办事项' };

export default async ({ app, step, assert }) => {
  await step('the list has the seeds', () => app.getByText('Add this with a Server Action').waitFor());
  await step('React runs in the page', () => app.getByText(/open: [1-9]/).waitFor());
  await step('an item is added', async () => {
    await app.getByLabel('What to do').fill('Run Next.js in a tab');
    await app.getByRole('button', { name: 'Add', exact: true }).click();
    await app.locator('li', { hasText: 'Run Next.js in a tab' }).waitFor();
  });
  const item = app.locator('li', { hasText: 'Run Next.js in a tab' });
  await step('it is finished', async () => {
    await item.getByRole('button', { name: 'Mark as done' }).click();
    await item.getByRole('button', { name: 'Mark as not done' }).waitFor();
  });
  await step('it is deleted', async () => {
    await item.getByRole('button', { name: 'Delete' }).click();
    await item.waitFor({ state: 'detached' });
    assert.equal(await app.locator('li').count(), 3);
  });
};
