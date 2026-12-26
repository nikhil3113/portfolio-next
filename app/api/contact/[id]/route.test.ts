import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/lib/prisma", () => {
  const Contact = {
    where: vi.fn(),
    select: vi.fn(),
    first: vi.fn(),
    updateFirst: vi.fn(),
    deleteFirst: vi.fn(),
  };
  Contact.where.mockReturnValue(Contact);
  Contact.select.mockReturnValue(Contact);
  return { db: { orm: { Contact } } };
});

import { getServerSession } from "next-auth";
import { db } from "@/lib/prisma";
import { DELETE, PATCH } from "@/app/api/contact/[id]/route";

const sessionMock = vi.mocked(getServerSession);
const whereMock = vi.mocked(db.orm.Contact.where);
const firstMock = vi.mocked(db.orm.Contact.first);
const updateFirstMock = vi.mocked(db.orm.Contact.updateFirst);
const deleteFirstMock = vi.mocked(db.orm.Contact.deleteFirst);

const params = Promise.resolve({ id: "c1" });
const session = { user: { id: "u1" } };

function patch(body: unknown) {
  return new Request("http://localhost/api/contact/c1", {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

const deleteRequest = new Request("http://localhost/api/contact/c1", {
  method: "DELETE",
});

describe("PATCH /api/contact/[id]", () => {
  beforeEach(() => {
    sessionMock.mockReset();
    firstMock.mockReset();
    updateFirstMock.mockReset();
    deleteFirstMock.mockReset();
  });

  it("returns 401 without a session", async () => {
    sessionMock.mockResolvedValue(null);

    const response = await PATCH(patch({ isRead: true }), { params });

    expect(response.status).toBe(401);
    expect(firstMock).not.toHaveBeenCalled();
    expect(updateFirstMock).not.toHaveBeenCalled();
  });

  it("returns 400 when isRead is not a boolean", async () => {
    sessionMock.mockResolvedValue(session as never);

    const response = await PATCH(patch({ isRead: "yes" }), { params });

    expect(response.status).toBe(400);
    expect(updateFirstMock).not.toHaveBeenCalled();
  });

  it("returns 404 when the contact does not exist", async () => {
    sessionMock.mockResolvedValue(session as never);
    firstMock.mockResolvedValue(null);

    const response = await PATCH(patch({ isRead: true }), { params });

    expect(response.status).toBe(404);
    expect(updateFirstMock).not.toHaveBeenCalled();
  });

  it("updates the read state of an existing contact", async () => {
    sessionMock.mockResolvedValue(session as never);
    firstMock.mockResolvedValue({ id: "c1" } as never);
    updateFirstMock.mockResolvedValue({ id: "c1", isRead: true } as never);

    const response = await PATCH(patch({ isRead: true }), { params });

    expect(response.status).toBe(200);
    expect(whereMock).toHaveBeenCalledWith({ id: "c1" });
    expect(updateFirstMock).toHaveBeenCalledWith({ isRead: true });
  });
});

describe("DELETE /api/contact/[id]", () => {
  beforeEach(() => {
    sessionMock.mockReset();
    firstMock.mockReset();
    updateFirstMock.mockReset();
    deleteFirstMock.mockReset();
  });

  it("returns 401 without a session", async () => {
    sessionMock.mockResolvedValue(null);

    const response = await DELETE(deleteRequest, { params });

    expect(response.status).toBe(401);
    expect(deleteFirstMock).not.toHaveBeenCalled();
  });

  it("returns 404 when the contact does not exist", async () => {
    sessionMock.mockResolvedValue(session as never);
    firstMock.mockResolvedValue(null);

    const response = await DELETE(deleteRequest, { params });

    expect(response.status).toBe(404);
    expect(deleteFirstMock).not.toHaveBeenCalled();
  });

  it("deletes an existing contact", async () => {
    sessionMock.mockResolvedValue(session as never);
    firstMock.mockResolvedValue({ id: "c1" } as never);
    deleteFirstMock.mockResolvedValue({ id: "c1" } as never);

    const response = await DELETE(deleteRequest, { params });

    expect(response.status).toBe(200);
    expect(whereMock).toHaveBeenCalledWith({ id: "c1" });
    expect(deleteFirstMock).toHaveBeenCalledOnce();
  });
});
