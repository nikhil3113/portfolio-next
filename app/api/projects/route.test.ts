import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/lib/prisma", () => {
  const Project = {
    where: vi.fn(),
    orderBy: vi.fn(),
    create: vi.fn(),
    all: vi.fn(),
  };
  Project.where.mockReturnValue(Project);
  Project.orderBy.mockReturnValue(Project);
  return { db: { orm: { Project } } };
});
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { getServerSession } from "next-auth";
import { db } from "@/lib/prisma";
import { GET, POST } from "@/app/api/projects/route";

const sessionMock = vi.mocked(getServerSession);
const whereMock = vi.mocked(db.orm.Project.where);
const orderByMock = vi.mocked(db.orm.Project.orderBy);
const createMock = vi.mocked(db.orm.Project.create);
const allMock = vi.mocked(db.orm.Project.all);

const validBody = {
  title: "Portfolio",
  description: "A portfolio site",
  tags: ["nextjs"],
  siteLink: "https://example.com",
  githubLink: "https://github.com/example/portfolio",
  imageUrl: "https://res.cloudinary.com/demo/image/upload/x.png",
};

function post(body: unknown) {
  return new Request("http://localhost/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/projects", () => {
  beforeEach(() => {
    sessionMock.mockReset();
    createMock.mockReset();
  });

  it("returns 401 without a session", async () => {
    sessionMock.mockResolvedValue(null);
    const response = await POST(post(validBody));
    expect(response.status).toBe(401);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("returns 400 when the title is missing", async () => {
    sessionMock.mockResolvedValue({ user: { id: "u1" } } as never);
    const response = await POST(post({ ...validBody, title: undefined }));
    expect(response.status).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("returns 400 when tags is an empty array", async () => {
    sessionMock.mockResolvedValue({ user: { id: "u1" } } as never);
    const response = await POST(post({ ...validBody, tags: [] }));
    expect(response.status).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("returns 400 for a javascript site link", async () => {
    sessionMock.mockResolvedValue({ user: { id: "u1" } } as never);
    const response = await POST(
      post({ ...validBody, siteLink: "javascript:alert(1)" }),
    );
    expect(response.status).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("returns 201 with a valid body", async () => {
    sessionMock.mockResolvedValue({ user: { id: "u1" } } as never);
    createMock.mockResolvedValue({ id: "p1" } as never);
    const response = await POST(post(validBody));
    expect(response.status).toBe(201);
    expect(createMock).toHaveBeenCalledOnce();
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Portfolio",
        tags: ["nextjs"],
        hidden: false,
      }),
    );
  });
});

describe("GET /api/projects", () => {
  beforeEach(() => {
    sessionMock.mockReset();
    allMock.mockReset();
  });

  it("filters hidden projects for anonymous callers", async () => {
    sessionMock.mockResolvedValue(null);
    const projects = [{ id: "p1", title: "Portfolio" }];
    allMock.mockResolvedValue(projects as never);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(projects);
    expect(whereMock).toHaveBeenCalledWith({ hidden: false });
    expect(orderByMock).toHaveBeenCalledWith({ createdAt: -1 });
    expect(allMock).toHaveBeenCalledOnce();
  });

  it("returns every project to an authenticated caller", async () => {
    sessionMock.mockResolvedValue({ user: { id: "u1" } } as never);
    const projects = [
      { id: "p1", title: "Portfolio" },
      { id: "p2", title: "Hidden", hidden: true },
    ];
    allMock.mockResolvedValue(projects as never);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(projects);
    expect(whereMock).not.toHaveBeenCalled();
    expect(orderByMock).toHaveBeenCalledWith({ createdAt: -1 });
    expect(allMock).toHaveBeenCalledOnce();
  });

  it("returns 500 when the query fails", async () => {
    sessionMock.mockResolvedValue(null);
    allMock.mockRejectedValue(new Error("database down"));

    const response = await GET();

    expect(response.status).toBe(500);
  });
});
