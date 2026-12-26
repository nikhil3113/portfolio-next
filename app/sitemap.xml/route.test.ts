import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://nikchavan.dev";
});

vi.mock("@/lib/prisma", () => {
  const Blog = {
    where: vi.fn(),
    select: vi.fn(),
    orderBy: vi.fn(),
    all: vi.fn(),
  };
  Blog.where.mockReturnValue(Blog);
  Blog.select.mockReturnValue(Blog);
  Blog.orderBy.mockReturnValue(Blog);
  return { db: { orm: { Blog } } };
});

import { db } from "@/lib/prisma";
import { GET } from "@/app/sitemap.xml/route";

const whereMock = vi.mocked(db.orm.Blog.where);
const selectMock = vi.mocked(db.orm.Blog.select);
const orderByMock = vi.mocked(db.orm.Blog.orderBy);
const allMock = vi.mocked(db.orm.Blog.all);

const publishedAt = new Date("2026-11-01T10:00:00.000Z");

describe("GET /sitemap.xml", () => {
  beforeEach(() => {
    allMock.mockReset();
  });

  afterAll(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
  });

  it("queries only published blogs", async () => {
    allMock.mockResolvedValue([{ slug: "hello", updatedAt: publishedAt }] as never);

    await GET();

    expect(whereMock).toHaveBeenCalledWith({ isPublished: true });
    expect(selectMock).toHaveBeenCalledWith("slug", "updatedAt");
    expect(orderByMock).toHaveBeenCalledWith({ updatedAt: -1 });
    expect(allMock).toHaveBeenCalledOnce();
  });

  it("lists the published post URL", async () => {
    allMock.mockResolvedValue([{ slug: "hello", updatedAt: publishedAt }] as never);

    const response = await GET();
    const xml = await response.text();

    expect(xml).toContain("<loc>https://nikchavan.dev/blogs/hello</loc>");
  });

  it("emits lastmod for blog entries", async () => {
    allMock.mockResolvedValue([{ slug: "hello", updatedAt: publishedAt }] as never);

    const response = await GET();
    const xml = await response.text();

    expect(xml).toContain("<lastmod>2026-11-01T10:00:00.000Z</lastmod>");
  });

  it("keeps the static sitemap when the database fails", async () => {
    allMock.mockRejectedValue(new Error("database down"));

    const response = await GET();
    const xml = await response.text();

    expect(response.status).toBe(200);
    expect(xml).toContain("<loc>https://nikchavan.dev/</loc>");
    expect(xml).toContain("<loc>https://nikchavan.dev/blogs</loc>");
    expect(xml).toContain("<loc>https://nikchavan.dev/projects</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("escapes ampersands in URLs", async () => {
    allMock.mockResolvedValue([{ slug: "a&b", updatedAt: publishedAt }] as never);

    const response = await GET();
    const xml = await response.text();

    expect(xml).toContain("a&amp;b");
    expect(xml).not.toContain("a&b");
  });
});
