import { expect, test } from "bun:test";
import { handleRequest } from "./index";

test("GET /products returns the product list", async () => {
  const response = handleRequest(new Request("http://localhost/products"));

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual([
    { id: 1, name: "Keyboard", price: 170000 },
    { id: 2, name: "Mouse", price: 75000 },
  ]);
});

test("unknown paths return the service message", async () => {
  const response = handleRequest(new Request("http://localhost/unknown"));

  expect(response.status).toBe(200);
  expect(await response.text()).toBe("Mini Product Service");
});
