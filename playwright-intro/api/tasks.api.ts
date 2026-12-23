import { expect } from "@playwright/test";
import { test } from "./fixture";

test("GET devuelve una lista vacía al iniciar", async ({ request, endpoint }) => {
  const response = await request.get(endpoint);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(await response.json()).toEqual([]);
});

test("POST crea una tarea y GET permite recuperarla", async ({ request, endpoint }) => {
  const title = "Revisar el reporte";
  const response = await request.post(endpoint, { data: { title } });
  expect(response.status()).toBe(201);
  const task = await response.json();
  expect(task).toEqual({ id: expect.any(Number), title });

  const saved = await request.get(endpoint + "/" + task.id);
  expect(saved.status()).toBe(200);
  expect(await saved.json()).toEqual(task);
});

test("POST rechaza títulos en blanco sin guardar datos", async ({ request, endpoint }) => {
  const response = await request.post(endpoint, { data: { title: "  " } });
  expect(response.status()).toBe(422);
  expect(await response.json()).toEqual({ error: "title_required" });
  expect(await (await request.get(endpoint)).json()).toEqual([]);
});

test("GET informa que el recurso no existe", async ({ request, endpoint }) => {
  const response = await request.get(endpoint + "/999");
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: "not_found" });
});
