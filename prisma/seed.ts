import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { createClient } from "@supabase/supabase-js";
import WebSocket from "ws";
import { PrismaClient } from "../src/generated/prisma/client";

const WebSocketTransport = WebSocket as unknown as typeof globalThis.WebSocket;

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  }),
});

const users = [
  {
    name: "Maya Manager",
    email: "manager@example.com",
    password: "Password123!",
    role: "MANAGER" as const,
  },
  {
    name: "Tara Teamleader",
    email: "teamleader@example.com",
    password: "Password123!",
    role: "TEAMLEADER" as const,
  },
  {
    name: "Finn Floorstaff",
    email: "floorstaff@example.com",
    password: "Password123!",
    role: "FLOORSTAFF" as const,
  },
];

const movies = [
  {
    title: "Spirited Away",
    yearReleased: 2001,
    rating: "PG" as const,
    palette: ["#164e63", "#fbbf24"],
  },
  {
    title: "The Matrix",
    yearReleased: 1999,
    rating: "M" as const,
    palette: ["#052e16", "#22c55e"],
  },
  {
    title: "Mad Max: Fury Road",
    yearReleased: 2015,
    rating: "MA" as const,
    palette: ["#7c2d12", "#f97316"],
  },
  {
    title: "Arrival",
    yearReleased: 2016,
    rating: "M" as const,
    palette: ["#312e81", "#a5b4fc"],
  },
  {
    title: "Paddington 2",
    yearReleased: 2017,
    rating: "G" as const,
    palette: ["#1d4ed8", "#ef4444"],
  },
  {
    title: "Parasite",
    yearReleased: 2019,
    rating: "MA" as const,
    palette: ["#18181b", "#eab308"],
  },
  {
    title: "Dune",
    yearReleased: 2021,
    rating: "M" as const,
    palette: ["#713f12", "#facc15"],
  },
  {
    title: "Everything Everywhere All at Once",
    yearReleased: 2022,
    rating: "MA" as const,
    palette: ["#581c87", "#2dd4bf"],
  },
  {
    title: "Godzilla Minus One",
    yearReleased: 2023,
    rating: "M" as const,
    palette: ["#111827", "#60a5fa"],
  },
  {
    title: "The Boy and the Heron",
    yearReleased: 2023,
    rating: "PG" as const,
    palette: ["#0f766e", "#fde68a"],
  },
];

function getSupabaseStorageClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running seed.",
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    realtime: {
      transport: WebSocketTransport,
    },
  });
}

async function ensurePublicBucket(
  supabase: ReturnType<typeof getSupabaseStorageClient>,
  bucket: string,
) {
  const { data: existingBucket } = await supabase.storage.getBucket(bucket);

  if (existingBucket) {
    return;
  }

  const { error } = await supabase.storage.createBucket(bucket, {
    public: true,
  });

  if (error && !error.message.toLowerCase().includes("already exists")) {
    throw new Error(error.message);
  }
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function splitTitle(title: string) {
  const words = title.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;

    if (nextLine.length > 18 && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = nextLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines.slice(0, 4);
}

function createPosterSvg(movie: (typeof movies)[number]) {
  const [backgroundColor, accentColor] = movie.palette;
  const titleLines = splitTitle(movie.title);
  const titleSvg = titleLines
    .map(
      (line, index) =>
        `<text x="96" y="${300 + index * 64}" font-size="58" font-weight="800" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="posterGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${backgroundColor}"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="accentGlow" cx="70%" cy="25%" r="55%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${accentColor}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#posterGradient)"/>
  <rect width="1280" height="720" fill="url(#accentGlow)"/>
  <circle cx="1020" cy="168" r="180" fill="${accentColor}" opacity="0.85"/>
  <circle cx="1110" cy="515" r="120" fill="#ffffff" opacity="0.08"/>
  <rect x="56" y="56" width="1168" height="608" rx="30" fill="none" stroke="${accentColor}" stroke-width="8"/>
  <text x="96" y="142" font-size="28" font-weight="700" fill="${accentColor}" letter-spacing="5">MOVIE MANAGEMENT</text>
  ${titleSvg}
  <text x="96" y="585" font-size="34" font-weight="700" fill="#ffffff">${movie.yearReleased}</text>
  <rect x="220" y="546" width="112" height="58" rx="12" fill="${accentColor}"/>
  <text x="276" y="584" text-anchor="middle" font-size="28" font-weight="900" fill="#111827">${movie.rating}</text>
</svg>`;
}

async function uploadSeedPoster(movie: (typeof movies)[number]) {
  const supabase = getSupabaseStorageClient();
  const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "movie-posters";
  const filePath = `seed-posters/${slugify(movie.title)}-${movie.yearReleased}.svg`;
  const svg = createPosterSvg(movie);

  await ensurePublicBucket(supabase, bucket);

  const { error } = await supabase.storage
    .from(bucket)
    .upload(filePath, new Blob([svg], { type: "image/svg+xml" }), {
      contentType: "image/svg+xml",
      upsert: true,
    });

  if (error) {
    throw new Error(`Unable to upload ${movie.title} poster: ${error.message}`);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return data.publicUrl;
}

async function main() {
  for (const user of users) {
    const passwordHash = await bcrypt.hash(user.password, 12);

    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        passwordHash,
        role: user.role,
      },
      create: {
        name: user.name,
        email: user.email,
        passwordHash,
        role: user.role,
      },
    });
  }

  for (const movie of movies) {
    const imageUrl = await uploadSeedPoster(movie);
    const existingMovie = await prisma.movie.findFirst({
      where: {
        title: movie.title,
        yearReleased: movie.yearReleased,
      },
    });

    const movieData = {
      title: movie.title,
      yearReleased: movie.yearReleased,
      rating: movie.rating,
      imageUrl,
    };

    if (!existingMovie) {
      await prisma.movie.create({ data: movieData });
    } else {
      await prisma.movie.update({
        where: { id: existingMovie.id },
        data: movieData,
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
