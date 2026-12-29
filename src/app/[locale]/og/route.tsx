import { siteConfig } from "@/lib/config";
import { normalizeBaseUrl } from "@/lib/url";
import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const postTitle = searchParams.get("title") || siteConfig.description;
  const imageParam = searchParams.get("image");
  const baseUrl = normalizeBaseUrl(siteConfig.url);
  const safeImageUrl =
    imageParam && (imageParam.startsWith("https://") || imageParam.startsWith("http://"))
      ? imageParam
      : null;
  const font = fetch(
    new URL("../../../assets/fonts/Inter-SemiBold.ttf", import.meta.url)
  ).then((res) => res.arrayBuffer());
  const fontData = await font;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#9FD8FF",
          fontSize: 32,
          fontWeight: 600,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            maxWidth: "58%",
            color: "#17181C",
            gap: "20px",
          }}
        >
          <img src={`${baseUrl}/logo.png`} alt="" width={84} height={84} />
          <div
            style={{
              fontSize: "64px",
              fontWeight: "700",
              lineHeight: "1.05",
              letterSpacing: "-0.04em",
            }}
          >
            {postTitle}
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: "500",
              color: "#17181C",
            }}
          >
            {siteConfig.name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "34%",
            height: "100%",
          }}
        >
          {safeImageUrl ? (
            <img
              src={safeImageUrl}
              alt="Genmoji preview"
              width={420}
              height={420}
              style={{
                borderRadius: 48,
                background: "#ffffff",
              }}
            />
          ) : (
            <img
              src={`${baseUrl}/logo.png`}
              alt={`${siteConfig.name} logo`}
              width={360}
              height={360}
            />
          )}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: fontData,
          style: "normal",
        },
      ],
    }
  );
}
