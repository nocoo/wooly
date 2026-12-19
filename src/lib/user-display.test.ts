import { describe, expect, it } from "bun:test";
import { getDisplayName } from "./user-display";

describe("getDisplayName", () => {
  it("uses profile name and avatar when present", () => {
    expect(
      getDisplayName({
        email: "a@example.com",
        name: "Zheng Li",
        avatar: "https://cdn.example/a.jpg",
      }),
    ).toEqual({
      name: "Zheng Li",
      initial: "Z",
      email: "a@example.com",
      avatar: "https://cdn.example/a.jpg",
    });
  });

  it("keeps an empty email without rendering an empty avatar initial", () => {
    expect(getDisplayName({ email: "", name: "", avatar: "" })).toEqual({
      name: "",
      initial: "U",
      email: "",
      avatar: null,
    });
  });

  it("falls back to email local-part and User label", () => {
    expect(getDisplayName({ email: "alice@example.com", name: null, avatar: null })).toEqual({
      name: "alice",
      initial: "A",
      email: "alice@example.com",
      avatar: null,
    });
    expect(getDisplayName(null)).toEqual({
      name: "User",
      initial: "U",
      email: null,
      avatar: null,
    });
  });
});
