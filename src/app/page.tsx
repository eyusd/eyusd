import Image from "next/image";
import { TRACKS } from "@/lib/tracks";

const PLATFORM_LABELS: Record<string, string> = {
  spotify: "Spotify",
  "apple-music": "Apple Music",
  deezer: "Deezer",
  youtube: "YouTube",
  "youtube-music": "YouTube Music",
  tidal: "Tidal",
  "amazon-music": "Amazon Music",
  itunes: "iTunes",
  amazon: "Amazon",
};

function JsonLd() {
  const musicGroup = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: "eyusd.",
    url: "https://eyusd.com",
    sameAs: [
      "https://open.spotify.com/artist/4oLeXFyACqeem2VImYeBFe",
      "https://music.apple.com/us/artist/eyusd/1638694018",
      "https://www.youtube.com/@eyusd",
      "https://www.deezer.com/artist/164038637",
      "https://listen.tidal.com/artist/29592329",
    ],
    genre: "Electronic",
    track: TRACKS.map((t) => ({
      "@type": "MusicRecording",
      name: t.title,
      byArtist: { "@type": "MusicGroup", name: t.artist },
      url: Object.values(t.links)[0],
      image: `https://eyusd.com${t.image}`,
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "eyusd.",
    url: "https://eyusd.com",
    description:
      "Official website of eyusd. — stream all tracks on Spotify, Apple Music, YouTube, and more.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(musicGroup) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <div className="flex flex-col flex-1 items-center">
        <header className="w-full max-w-3xl px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            eyusd.
          </h1>
          <p className="mt-3 text-muted text-lg">Music</p>
        </header>

        <main className="w-full max-w-3xl px-6 pb-24">
          <ul className="flex flex-col divide-y divide-border">
            {TRACKS.map((track, i) => (
              <li key={track.title} className="group py-6 first:pt-0">
                <article className="flex gap-5 sm:gap-6">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-24">
                    <Image
                      src={track.image}
                      alt={`${track.title} — ${track.artist}`}
                      fill
                      sizes="(min-width: 640px) 96px, 80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      {...(i === 0 && { priority: true })}
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h2 className="text-lg font-extrabold leading-tight sm:text-xl">
                      {track.title}
                    </h2>
                    <p className="mt-0.5 text-sm font-extrabold text-muted">{track.artist}</p>

                    <nav
                      aria-label={`Listen to ${track.title}`}
                      className="mt-2 flex flex-wrap gap-x-3 gap-y-1"
                    >
                      {Object.entries(track.links).map(
                        ([platform, url]) =>
                          PLATFORM_LABELS[platform] && (
                            <a
                              key={platform}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-muted transition-colors hover:text-foreground"
                            >
                              {PLATFORM_LABELS[platform]}
                            </a>
                          )
                      )}
                    </nav>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </main>

        <footer className="w-full max-w-3xl px-6 pb-12">
          <div className="border-t border-border pt-6">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} eyusd.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
