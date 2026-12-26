import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/lib/prisma", () => {
  const Project = {
    where: vi.fn(),
    updateFirst: vi.fn(),
  };
  Project.where.mockReturnValue(Project);
  return { db: { orm: { Project } } };
});
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { getServerSession } from "next-auth";
import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { PUT } from "@/app/api/projects/[id]/route";

const sessionMock = vi.mocked(getServerSession);
const updateFirstMock = vi.mocked(db.orm.Project.updateFirst);
const revalidatePathMock = vi.mocked(revalidatePath);

const params = Promise.resolve({ id: "p1" });
const session = { user: { id: "u1" } };

const validBody = {
  title: "Portfolio",
  description: "A portfolio site",
  tags: ["nextjs"],
  siteLink: "https://example.com",
  githubLink: "https://github.com/example/portfolio",
  imageUrl: "https://res.cloudinary.com/demo/image/upload/x.png",
};

function put(body: unknown) {
  return new Request("http://localhost/api/projects/p1", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("PUT /api/projects/[id]", () => {
  beforeEach(() => {
    sessionMock.mockReset();
    updateFirstMock.mockReset();
    revalidatePathMock.mockReset();
  });

  it("returns 404 when the project does not exist", async () => {
    sessionMock.mockResolvedValue(session as never);
    updateFirstMock.mockResolvedValue(null);

    const response = await PUT(put(validBody), { params });

    expect(response.status).toBe(404);
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("updates an existing project", async () => {
    sessionMock.mockResolvedValue(session as never);
    updateFirstMock.mockResolvedValue({ id: "p1" } as never);

    const response = await PUT(put(validBody), { params });

    expect(response.status).toBe(200);
    expect(updateFirstMock).toHaveBeenCalledOnce();
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/");
  });
});
