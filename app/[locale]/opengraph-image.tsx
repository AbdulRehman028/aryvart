import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { company, frenchCompany } from "@/content";
import { ribbonPath, ribbons } from "@/lib/ring";

export const alt = "Aryvart: AI, software and enterprise technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const local =
    (await params).locale === "fr" ? frenchCompany(company) : company;
  const font = await readFile(
    path.join(process.cwd(), "src/fonts/bricolage-grotesque-latin-700.ttf"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 70px",
        background: "#f1f3fb",
        color: "#15164f",
        fontFamily: "Bricolage",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
        <div style={{ fontSize: 46, color: "#0b56a4" }}>Aryvart</div>
        <div style={{ marginTop: 26, fontSize: 82, lineHeight: 1.05 }}>
          {`${local.headline} ${local.emphasis}`}
        </div>
      </div>
      <svg width="430" height="430" viewBox="0 0 200 200">
        {ribbons.map((item) => (
          <path
            key={item.id}
            d={ribbonPath(item.from, item.to)}
            fill={item.color}
          />
        ))}
      </svg>
    </div>,
    {
      ...size,
      fonts: [{ name: "Bricolage", data: font, weight: 700 as const }],
    },
  );
}
