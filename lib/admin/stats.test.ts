import { beforeEach, describe, expect, it, vi } from "vitest";

type TestPlan = {
  collection: string;
  stages: string[];
};

vi.mock("@/lib/prisma", () => {
  const Blog = {
    orderBy: vi.fn(),
    limit: vi.fn(),
    select: vi.fn(),
    all: vi.fn(),
  };
  Blog.orderBy.mockReturnValue(Blog);
  Blog.limit.mockReturnValue(Blog);
  Blog.select.mockReturnValue(Blog);

  const from = vi.fn((collection: string) => {
    const plan: TestPlan = { collection, stages: [] };
    const builder = {
      match: vi.fn(() => {
        plan.stages.push("match");
        return builder;
      }),
      group: vi.fn(() => {
        plan.stages.push("group");
        return builder;
      }),
      count: vi.fn((field: string) => {
        plan.stages.push(`count:${field}`);
        return builder;
      }),
      build: vi.fn(() => plan),
    };
    return builder;
  });

  return {
    db: {
      orm: { Blog },
      query: { from },
      runtime: vi.fn(),
    },
  };
});

import { db } from "@/lib/prisma";
import { getAdminCounts, getDashboardStats } from "@/lib/admin/stats";

const orderByMock = vi.mocked(db.orm.Blog.orderBy);
const limitMock = vi.mocked(db.orm.Blog.limit);
const selectMock = vi.mocked(db.orm.Blog.select);
const allMock = vi.mocked(db.orm.Blog.all);
const runtimeMock = vi.mocked(db.runtime);

const runtimeQuery = vi.fn();

function planKey(plan: TestPlan) {
  return `${plan.collection}:${plan.stages.join(",")}`;
}

describe("getAdminCounts", () => {
  beforeEach(() => {
    runtimeQuery.mockReset();
    runtimeMock.mockResolvedValue({ query: runtimeQuery } as never);
  });

  it("returns both counts", async () => {
    runtimeQuery.mockImplementation(async (plan: TestPlan) => {
      if (plan.collection === "Project") return [{ total: 4 }];
      if (plan.collection === "Blog") return [{ total: 7 }];
      return [];
    });

    await expect(getAdminCounts()).resolves.toEqual({
      totalProjects: 4,
      totalBlogs: 7,
    });
    expect(runtimeQuery).toHaveBeenCalledTimes(2);
    expect(
      runtimeQuery.mock.calls.map(([plan]) => planKey(plan as TestPlan)),
    ).toEqual(["Project:count:total", "Blog:count:total"]);
  });
});

describe("getDashboardStats", () => {
  beforeEach(() => {
    runtimeQuery.mockReset();
    runtimeMock.mockResolvedValue({ query: runtimeQuery } as never);
    allMock.mockReset();
  });

  it("returns content stats and the top posts", async () => {
    runtimeQuery.mockImplementation(async (plan: TestPlan) => {
      switch (planKey(plan)) {
        case "Project:count:total":
          return [{ total: 10 }];
        case "Project:match,count:total":
          return [{ total: 3 }];
        case "Blog:count:total":
          return [{ total: 8 }];
        case "Blog:match,count:total":
          return [{ total: 6 }];
        case "Blog:group":
          return [{ _id: null, total: 42 }];
        default:
          return [];
      }
    });
    allMock.mockResolvedValue([
      { id: "b1", h1: "Top", slug: "top", views: 20, isPublished: true },
      {
        id: "b2",
        h1: "Draft post",
        slug: "draft-post",
        views: 10,
        isPublished: false,
      },
    ] as never);

    const stats = await getDashboardStats();

    expect(stats.hiddenProjects).toBe(3);
    expect(stats.draftBlogs).toBe(2);
    expect(stats.totalViews).toBe(42);
    expect(stats.topBlogs).toHaveLength(2);
    expect(stats.topBlogs[0]).toEqual({
      id: "b1",
      h1: "Top",
      slug: "top",
      views: 20,
      isPublished: true,
    });
    expect(stats.topBlogs[1]).toEqual({
      id: "b2",
      h1: "Draft post",
      slug: "draft-post",
      views: 10,
      isPublished: false,
    });
  });

  it("queries hidden projects, published blogs, and the top five posts", async () => {
    runtimeQuery.mockImplementation(async (plan: TestPlan) => {
      switch (planKey(plan)) {
        case "Project:count:total":
        case "Project:match,count:total":
        case "Blog:count:total":
        case "Blog:match,count:total":
          return [{ total: 0 }];
        case "Blog:group":
          return [{ _id: null, total: 0 }];
        default:
          return [];
      }
    });
    allMock.mockResolvedValue([] as never);

    await getDashboardStats();

    expect(
      runtimeQuery.mock.calls.map(([plan]) => planKey(plan as TestPlan)),
    ).toEqual([
      "Project:count:total",
      "Project:match,count:total",
      "Blog:count:total",
      "Blog:match,count:total",
      "Blog:group",
    ]);
    expect(orderByMock).toHaveBeenCalledWith({ views: -1 });
    expect(limitMock).toHaveBeenCalledWith(5);
    expect(selectMock).toHaveBeenCalledWith(
      "id",
      "h1",
      "slug",
      "views",
      "isPublished",
    );
    expect(allMock).toHaveBeenCalledOnce();
  });

  it("treats a null view sum as zero", async () => {
    runtimeQuery.mockImplementation(async (plan: TestPlan) =>
      plan.stages.includes("group")
        ? [{ _id: null, total: null }]
        : [{ total: 0 }],
    );
    allMock.mockResolvedValue([] as never);

    const stats = await getDashboardStats();

    expect(stats.totalViews).toBe(0);
  });
});
