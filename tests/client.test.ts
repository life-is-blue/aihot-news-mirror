import { expect, test, spyOn } from "bun:test";
import { AihotClient } from "../src/client";

test("default client requests the current AIHOT origin", async () => {
  const request = spyOn(globalThis, "fetch").mockResolvedValue(Response.json({}));
  try {
    await new AihotClient().fetchJson("/api/v1/selected/snapshot");
    expect(request.mock.calls[0]?.[0]).toBe("https://aihot.news/api/v1/selected/snapshot");
  } finally {
    request.mockRestore();
  }
});
