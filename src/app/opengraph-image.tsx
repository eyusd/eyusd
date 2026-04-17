import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "eyusd. — Music";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TRACK_TITLES = [
  "hymn",
  "passerby",
  "memento",
  "collapse",
  "satanic mass",
  "summertime sadness",
  "hallucinations",
  "crown",
  "glitter gun",
];

export default async function Image() {
  const montserrat = fetch(
    "https://github.com/JulietaUla/Montserrat/raw/master/fonts/ttf/Montserrat-ExtraBold.ttf"
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "Montserrat",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          eyusd.
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#a1a1aa",
            marginTop: 16,
          }}
        >
          Music
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 24px",
            marginTop: 48,
            fontSize: 20,
            color: "#71717a",
          }}
        >
          {TRACK_TITLES.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 80,
            fontSize: 18,
            color: "#52525b",
          }}
        >
          eyusd.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Montserrat",
          data: await montserrat,
          style: "normal",
          weight: 800,
        },
      ],
    }
  );
}
