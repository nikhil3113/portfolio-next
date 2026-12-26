import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => {
  const Blog = {
    where: vi.fn(),
    select: vi.fn(),
    orderBy: vi.fn(),
    limit: vi.fn(),
    first: vi.fn(),
    all: vi.fn(),
  };
  Blog.where.mockReturnValue(Blog);
  Blog.select.mockReturnValue(Blog);
  Blog.orderBy.mockReturnValue(Blog);
  Blog.limit.mockReturnValue(Blog);
  return { db: { orm: { Blog } } };
});

import { db } from "@/lib/prisma";
import { getBlogBySlugForPreview } from "@/lib/action/blogs";

const whereMock = vi.mocked(db.orm.Blog.where);
const firstMock = vi.mocked(db.orm.Blog.first);

describe("getBlogBySlugForPreview", () => {
  beforeEach(() => {
    firstMock.mockReset();
  });

  it("fetches a draft without the published filter", async () => {
    firstMock.mockResolvedValue({
      id: "b1",
      slug: "draft",
      isPublished: false,
    } as never);

    await expect(getBlogBySlugForPreview("draft")).resolves.toMatchObject({
      id: "b1",
      slug: "draft",
      isPublished: false,
    });
    expect(whereMock).toHaveBeenCalledWith({ slug: "draft" });
    expect(firstMock).toHaveBeenCalledOnce();
  });

  it("returns null and logs a generic error when the query fails", async () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    firstMock.mockRejectedValue(new Error("database down"));

    await expect(getBlogBySlugForPreview("draft")).resolves.toBeNull();
    expect(consoleError).toHaveBeenCalledWith(
      "Error fetching blog preview:",
      expect.any(Error),
    );

    consoleError.mockRestore();
  });
});
