import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
})

test('ska kunna skapa en uppgift', async ({ page }) => {
    await page.getByPlaceholder('Uppgiftens titel...').fill('Testuppgift')
    await page.getByPlaceholder('Beskriv uppgiften...').fill('Testbeskrivning')

    await page.getByRole('button', { name: /Lägg till uppgift/ }).click()

    await expect(page.getByText('Testuppgift')).toBeVisible()
})

test('ska kunna slutföra en uppgift', async ({ page }) => {
    await page.getByPlaceholder('Uppgiftens titel...').fill('Plugga')
    await page.getByRole('button', { name: /Lägg till uppgift/ }).click()

    await page.getByRole('button', { name: '✓ Slutför' }).click()

    await expect(page.locator('span.status.completed')).toHaveText('Slutförd')
})

test('ska kunna ta bort en uppgift', async ({ page }) => {
    await page.getByPlaceholder('Uppgiftens titel...').fill('Handla')
    await page.getByRole('button', { name: /Lägg till uppgift/ }).click()

    await page.getByRole('button', { name: 'Ta bort' }).click()

    await expect(page.getByText('Handla')).not.toBeVisible()
})
