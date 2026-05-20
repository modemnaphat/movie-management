import { beforeEach, describe, expect, it, vi } from "vitest";

const mockFindMany = vi.fn();
const mockFindUnique = vi.fn();
const mockCreate = vi.fn();
const mockUpdate = vi.fn();
const mockDelete = vi.fn();
const mockGetServerSession = vi.fn();

vi.mock("next-auth", () => ({
  getServerSession: mockGetServerSession,
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    movie: {
      findMany: mockFindMany,
      findUnique: mockFindUnique,
      create: mockCreate,
      update: mockUpdate,
      delete: mockDelete,
    },
  },
}));

const managerSession = {
  user: {
    id: "user-1",
    name: "Maya Manager",
    email: "manager@example.com",
    role: "MANAGER",
  },
};

const teamleaderSession = {
  user: {
    id: "user-2",
    name: "Tara Teamleader",
    email: "teamleader@example.com",
    role: "TEAMLEADER",
  },
};

const floorstaffSession = {
  user: {
    id: "user-3",
    name: "Finn Floorstaff",
    email: "floorstaff@example.com",
    role: "FLOORSTAFF",
  },
};

const movie = {
  id: "movie-1",
  title: "Alien",
  yearReleased: 1979,
  rating: "M",
  imageUrl: null,
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  updatedAt: new Date("2024-01-01T00:00:00.000Z"),
};

describe("movie API handlers", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("rejects unauthenticated list requests", async () => {
    mockGetServerSession.mockResolvedValue(null);
    const { GET } = await import("@/app/api/movies/route");

    const response = await GET();

    expect(response.status).toBe(401);
  });

  it("lists movies for authenticated users", async () => {
    mockGetServerSession.mockResolvedValue(teamleaderSession);
    mockFindMany.mockResolvedValue([movie]);
    const { GET } = await import("@/app/api/movies/route");

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.movies).toHaveLength(1);
  });

  it("creates movies for authenticated users", async () => {
    mockGetServerSession.mockResolvedValue(teamleaderSession);
    mockCreate.mockResolvedValue(movie);
    const { POST } = await import("@/app/api/movies/route");

    const response = await POST(
      new Request("http://localhost/api/movies", {
        method: "POST",
        body: JSON.stringify({
          title: "Alien",
          yearReleased: 1979,
          rating: "M",
        }),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body.movie.title).toBe("Alien");
  });

  it("updates existing movies for authenticated users", async () => {
    mockGetServerSession.mockResolvedValue(teamleaderSession);
    mockFindUnique.mockResolvedValue(movie);
    mockUpdate.mockResolvedValue({ ...movie, title: "Aliens" });
    const { PUT } = await import("@/app/api/movies/[id]/route");

    const response = await PUT(
      new Request("http://localhost/api/movies/movie-1", {
        method: "PUT",
        body: JSON.stringify({
          title: "Aliens",
          yearReleased: 1986,
          rating: "M",
        }),
      }),
      { params: Promise.resolve({ id: "movie-1" }) },
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.movie.title).toBe("Aliens");
  });

  it("allows managers to delete movies", async () => {
    mockGetServerSession.mockResolvedValue(managerSession);
    mockFindUnique.mockResolvedValue(movie);
    mockDelete.mockResolvedValue(movie);
    const { DELETE } = await import("@/app/api/movies/[id]/route");

    const response = await DELETE(new Request("http://localhost/api/movies/movie-1"), {
      params: Promise.resolve({ id: "movie-1" }),
    });

    expect(response.status).toBe(200);
    expect(mockDelete).toHaveBeenCalledWith({ where: { id: "movie-1" } });
  });

  it("forbids teamleaders from deleting movies", async () => {
    mockGetServerSession.mockResolvedValue(teamleaderSession);
    const { DELETE } = await import("@/app/api/movies/[id]/route");

    const response = await DELETE(new Request("http://localhost/api/movies/movie-1"), {
      params: Promise.resolve({ id: "movie-1" }),
    });

    expect(response.status).toBe(403);
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("forbids floorstaff from deleting movies", async () => {
    mockGetServerSession.mockResolvedValue(floorstaffSession);
    const { DELETE } = await import("@/app/api/movies/[id]/route");

    const response = await DELETE(new Request("http://localhost/api/movies/movie-1"), {
      params: Promise.resolve({ id: "movie-1" }),
    });

    expect(response.status).toBe(403);
    expect(mockDelete).not.toHaveBeenCalled();
  });
});
