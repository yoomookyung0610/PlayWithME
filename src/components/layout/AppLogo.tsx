import Link from "next/link";

type AppLogoProps = {
  locale: string;
  size?: "sm" | "md" | "lg";
};

const sizeConfig = {
  sm: { icon: 28, iconR: 7, fontSize: 22, gap: 8,  totalW: 120 },
  md: { icon: 38, iconR: 10, fontSize: 30, gap: 10, totalW: 160 },
  lg: { icon: 56, iconR: 14, fontSize: 44, gap: 14, totalW: 240 },
};

const ORANGE = "#F97316";

export function AppLogo({ locale, size = "md" }: AppLogoProps) {
  const c = sizeConfig[size];
  const textX = c.icon + c.gap;
  const textY = c.icon * 0.76;

  return (
    <Link href={`/${locale}`} className="inline-flex items-center">
      <svg
        width={c.totalW}
        height={c.icon}
        viewBox={`0 0 ${c.totalW} ${c.icon}`}
        aria-label="놀자고"
      >
        {/* 플레이 버튼 배경 */}
        <rect x="0" y="0" width={c.icon} height={c.icon} rx={c.iconR} fill={ORANGE} />
        {/* ▶ 삼각형 */}
        <polygon
          points={`
            ${c.icon * 0.32},${c.icon * 0.25}
            ${c.icon * 0.32},${c.icon * 0.75}
            ${c.icon * 0.76},${c.icon * 0.5}
          `}
          fill="white"
        />

        {/* 놀자고 — 한 텍스트 요소로, tspan으로 색만 분리 */}
        <text
          x={textX}
          y={textY}
          fontFamily="'Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',sans-serif"
          fontWeight="900"
          fontSize={c.fontSize}
          letterSpacing="-1"
        >
          <tspan fill="currentColor">놀자</tspan>
          <tspan fill={ORANGE}>고</tspan>
        </text>
      </svg>
    </Link>
  );
}
