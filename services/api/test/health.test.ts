import { describe, it, expect } from "vitest";
import request from "supertest";
import { createServer } from "../src/index";

describe("health endpoint", () => {
  it("returns ok", async () => {
    const app = createServer();
    const res = await request(app).get("/health").expect(200);
    expect(res.body.status).toBe("ok");
  });
});

