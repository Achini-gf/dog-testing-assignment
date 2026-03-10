import { test, expect } from "@playwright/test";

test.describe("Dog image loading", () => {
  test("should retrieve dog image when page loads", async ({ page }) => {
    await page.goto("http://localhost:5173/"); // Go to the application

    const responsePromise = page.waitForResponse("**/api/dogs/random");

    await responsePromise;

    const image = page.locator("img"); // Locate image element-html tag

    const src = await image.getAttribute("src"); // Verify image has source value
    expect(src).toBeTruthy();

    expect(src).toMatch(/^https:\/\//); // Verify source starts with https
  });
});

test.describe("Dog image loading by button click", () => {
  test("should retrieve dog image when button is clicked", async ({ page }) => {
    await page.goto("http://localhost:5173/");

    const responsePromise = page.waitForResponse("**/api/dogs/random");

    await page.getByRole("button").click(); // Click the button that loads a new dog image

    await responsePromise;

    const image = page.locator("img"); // Locate the image-html element

    const src = await image.getAttribute("src"); //check src
    expect(src).toBeTruthy();

    expect(src).toMatch(/^https:\/\//);
  });
});

test.describe("Error handling", () => {
  test("should show error message when API request fails", async ({ page }) => {
    await page.route("**/api/dogs/random", async (route) => {
      await route.abort(); // Abort the API request to test failure
    });

    await page.goto("http://localhost:5173/");

    const errorElement = page.getByText(/error/i); // Locate element- word "error"

    await expect(errorElement).toBeVisible();
  });
});
