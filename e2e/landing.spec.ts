import { test, expect } from '@playwright/test'
import dotenv from 'dotenv'

dotenv.config({
	path: `.env.local`,
})

const baseURL = process.env.BASE_URL as string

test('Has title', async ({ page }) => {
	await page.goto(baseURL)

	await expect
		.soft(page.getByRole('heading', { name: 'Redesign your home with AI' }))
		.toBeVisible()
})

test('Redesign Room Button Visible ', async ({ page }) => {
	await page.goto(baseURL)

	await expect(
		page.getByRole('button', { name: 'Redesign Room' }),
	).toBeVisible()
})

test('Redesign Building Button Visible ', async ({ page }) => {
	await page.goto(baseURL)

	await expect(
		page.getByRole('button', { name: 'Redesign Building' }),
	).toBeVisible()
})

test('Bedroom images use the correct width on first load', async ({ page }) => {
	for (const [viewport, width] of [
		[768, 250],
		[1536, 400],
	]) {
		await page.setViewportSize({ width: viewport, height: 900 })
		await page.goto(baseURL)

		for (const name of ['Original bedroom', 'Predicted bedroom']) {
			await expect(page.getByRole('img', { name })).toHaveCSS(
				'width',
				`${width}px`,
			)
		}
	}
})
