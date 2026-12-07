import { ImageResponse } from "next/og";

// 기본 폰트는 한글/한자를 지원하지 않으므로 이미지 문구는 영문으로 통일
export const alt = "Package Sorting Puzzle - free browser game";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BOX_COLORS = ["#f59e0b", "#0ea5e9", "#22c55e", "#ef4444", "#a855f7"];

export default async function Image() {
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
          background: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", gap: 24, marginBottom: 48 }}>
          {BOX_COLORS.map((color, i) => (
            <div
              key={color}
              style={{
                width: 96,
                height: 96,
                borderRadius: 16,
                background: color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                fontWeight: 700,
                color: "#18181b",
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        <div style={{ fontSize: 88, fontWeight: 800, color: "#facc15" }}>
          Package Sorting Puzzle
        </div>

        <div style={{ fontSize: 40, marginTop: 24, color: "#d4d4d8" }}>
          Sort packages on the conveyor belt before time runs out!
        </div>

        <div style={{ fontSize: 28, marginTop: 48, color: "#a1a1aa" }}>
          sorter.jedaeroweb.co.kr · Free · No install
        </div>
      </div>
    ),
    size
  );
}
