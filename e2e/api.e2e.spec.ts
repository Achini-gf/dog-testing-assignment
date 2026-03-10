import { test, expect } from "@playwright/test";

test("API test that API returns random dog image", async ({ request }) => {
  const response = await request.get("http://localhost:5001/api/dogs/random"); //valid endpoint, returns random dog image

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.success).toBe(true);
  expect(body.data).toBeDefined();
  expect(body.data.imageUrl).toBeDefined();
  expect(typeof body.data.imageUrl).toBe("string");
});
test("API returns 404 for invalid route", async ({ request }) => {
  const response = await request.get("http://localhost:5001/api/dogs/invalid"); //invalid endpoint, should return 404

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body.error).toBe("Route not found");
});
