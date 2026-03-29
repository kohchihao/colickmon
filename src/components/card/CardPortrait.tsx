interface CardPortraitProps {
  photoDataUrl: string | null;
}

export function CardPortrait({ photoDataUrl }: CardPortraitProps) {
  return (
    <div
      className="mx-2.5 shrink-0 rounded-md overflow-hidden bg-gray-200"
      style={{
        height: 170,
        border: "2px solid rgba(0,0,0,0.15)",
        boxShadow: "inset 0 1px 3px rgba(0,0,0,0.15)",
      }}
    >
      {photoDataUrl ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={photoDataUrl}
          alt="Card portrait"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-gray-400">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span className="text-[10px] font-medium">Upload photo</span>
        </div>
      )}
    </div>
  );
}
