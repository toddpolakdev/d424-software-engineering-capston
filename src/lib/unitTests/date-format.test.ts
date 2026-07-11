import { describe, expect, it } from "vitest";
import { formatAppDate, formatAppDateTime } from "../date-format";

describe("app date formatting", () => {
  it("formats timestamps in the app timezone", () => {
    expect(formatAppDateTime("2026-07-11T02:43:00.000Z")).toBe(
      "Jul 10, 2026, 9:43 PM CDT",
    );
  });

  it("formats dates in the app timezone", () => {
    expect(formatAppDate("2026-07-11T02:43:00.000Z")).toBe("Jul 10, 2026");
  });
});
