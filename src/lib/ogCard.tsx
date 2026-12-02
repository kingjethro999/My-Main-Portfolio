import { ImageResponse } from "next/og";
import { PROJECTS } from "@/data/portfolio";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export function renderSocialCard(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        backgroundColor: "#101815",
        backgroundImage:
          "radial-gradient(circle at 85% 20%, rgba(221, 241, 96, 0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(30, 77, 59, 0.45), transparent 55%)",
        color: "#faf7f6",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "999px",
              backgroundColor: "#ddf160",
              color: "#101815",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            KJ
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              King Jethro
            </span>
            <span style={{ fontSize: "15px", color: "#b7c4bc" }}>
              @kingjethro999 · Abuja, NG · Remote Worldwide
            </span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            padding: "10px 20px",
            borderRadius: "999px",
            backgroundColor: "#1e4d3b",
            border: "1px solid rgba(221, 241, 96, 0.35)",
            color: "#ddf160",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          jethroportfolio.vercel.app
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "66px",
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: "#faf7f6",
            display: "flex",
          }}
        >
          Jethro Oluwaseun Jerry
        </div>
        <div
          style={{
            fontSize: "28px",
            fontWeight: 500,
            lineHeight: 1.3,
            color: "#d6dfd9",
            maxWidth: "960px",
            display: "flex",
          }}
        >
          Full-Stack Engineer, CTO, Open-Weight AI Researcher &amp; Bug Bounty
          Security Researcher
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "24px",
          borderTop: "1px solid rgba(250, 247, 246, 0.14)",
        }}
      >
        <div style={{ display: "flex", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              fontSize: "18px",
              color: "#ddf160",
              fontWeight: 600,
            }}
          >
            310+ HF Downloads
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              fontSize: "18px",
              color: "#faf7f6",
              fontWeight: 600,
            }}
          >
            7 Verified Bounty Reports (3 Critical)
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              fontSize: "18px",
              color: "#faf7f6",
              fontWeight: 600,
            }}
          >
            {`${PROJECTS.length} Case Studies`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "18px",
            color: "#b7c4bc",
          }}
        >
          Go · Rust · TypeScript · PyTorch
        </div>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
    },
  );
}
