import request from "supertest";
import { testServer } from "tests/test-server";
import { describe, it, expect, beforeAll, afterAll } from "vitest";

beforeAll(() => {
  testServer.start();
});

afterAll(async () => {
  testServer.close();
});

describe("API E2E - server.ts", () => {
  it("should return 200 on GET /", async () => {
    const res = await request(testServer.app).get("/");
    expect(res.status).toBe(200);
  });
});
