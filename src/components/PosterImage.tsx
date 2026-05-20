"use client";

type PosterImageProps = {
  title: string;
  imageUrl: string | null;
  aspect?: "16/9" | "2/3";
  className?: string;
};

function hashHue(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) % 360;
  }
  return h;
}

export function PosterImage({
  title,
  imageUrl,
  aspect = "16/9",
  className = "",
}: PosterImageProps) {
  const hue = hashHue(title || "movie");
  const fallback = `linear-gradient(135deg, hsl(${hue} 65% 28%) 0%, hsl(${(hue + 30) % 360} 55% 12%) 100%)`;

  return (
    <div
      role="img"
      aria-label={`${title} poster`}
      className={`relative overflow-hidden ${className}`}
      style={{
        aspectRatio: aspect,
        backgroundImage: imageUrl ? `url(${imageUrl})` : fallback,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!imageUrl ? (
        <div className="absolute inset-0 flex items-end p-3">
          <span className="line-clamp-3 text-[14px] font-bold leading-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
            {title}
          </span>
        </div>
      ) : null}
    </div>
  );
}
