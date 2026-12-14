import { ImageResponse } from "next/og";
import introData from "./data/intro.json";

export const alt = "Anish Jha, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview shown when the site is shared. Colors mirror the hero tokens in globals.css. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0e1218",
          color: "#f2f5f7",
        }}
      >
        <div style={{ fontSize: 30, color: "#5aa3c2" }}>
          {`Rutgers CS · Graduating ${introData.graduation}`}
        </div>
        <div style={{ fontSize: 112, marginTop: 20 }}>{introData.name}</div>
        <div style={{ fontSize: 42, marginTop: 20, color: "#9aa5b3" }}>
          Full-stack software engineer
        </div>
        <div style={{ fontSize: 30, marginTop: 56, color: "#9aa5b3" }}>
          Wells Fargo · PSEG · Compound AI
        </div>
      </div>
    ),
    size
  );
}
