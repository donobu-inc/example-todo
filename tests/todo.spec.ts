import { test, expect } from '@playwright/test'

test.describe('Todo App', () => {
  test('basic functionality', async ({ page }) => {
    // Navigate to the app
    await page.goto('/')

    // Verify the page loads with the title "Todo List" visible
    await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible()

    // Verify there are 3 demo tasks displayed (1 of 3 completed initially)
    await expect(page.getByText('1 of 3 tasks completed')).toBeVisible()

    // Add a new task by typing "My new task" into the input field
    await page.getByPlaceholder('Add a new task...').fill('My new task')

    // Click the Add button to add the new task
    await page.getByRole('button', { name: 'Add' }).click()

    // Verify the new task "My new task" appears in the list
    await expect(page.getByText('My new task')).toBeVisible()

    // Verify task count updated to 4 total tasks
    await expect(page.getByText('1 of 4 tasks completed')).toBeVisible()

    // Click on an incomplete task to mark it as complete
    await page.getByText('Ask Cursor to create a new feature and test it').click()

    // Verify the task count shows 2 of 4 tasks completed
    await expect(page.getByText('2 of 4 tasks completed')).toBeVisible()
  })

  test('empty input does not add task', async ({ page }) => {
    await page.goto('/')

    // Try to add empty task
    await page.getByRole('button', { name: 'Add' }).click()

    // Should still show 3 tasks
    await expect(page.getByText('1 of 3 tasks completed')).toBeVisible()
  })

  test('can toggle task back to incomplete', async ({ page }) => {
    await page.goto('/')

    // The first task is already complete - click to uncomplete
    await page.getByText('Install Donobu MCP server').click()

    // Should now show 0 of 3 completed
    await expect(page.getByText('0 of 3 tasks completed')).toBeVisible()
  })
})
