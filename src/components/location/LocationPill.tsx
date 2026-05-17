"use client";

import { useState } from "react";
import { MapPin, ChevronDown, Navigation, X, Check } from "lucide-react";

const ORANGE = "#F97316";

const PRESET_CITIES = [
  "서울", "부산", "광주", "대전", "대구",
  "인천", "울산", "수원", "전주", "청주",
  "창원", "포항", "천안", "제주",
];

type Props = {
  city: string | null;
  loading: boolean;
  onDetect: () => void;
  onSelect: (city: string) => void;
  onClear: () => void;
  locale: string;
};

export function LocationPill({ city, loading, onDetect, onSelect, onClear, locale }: Props) {
  const [open, setOpen] = useState(false);
  const isKo = locale === "ko";

  const label = loading
    ? (isKo ? "위치 감지 중..." : "Detecting...")
    : city
    ? city === "전국" ? (isKo ? "전국" : "All") : city
    : (isKo ? "지역 선택" : "Select area");

  return (
    <div className="relative">
      {/* 필 버튼 */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all active:scale-95"
        style={{
          background: city ? `${ORANGE}15` : "var(--muted)",
          borderColor: city ? `${ORANGE}60` : "var(--border)",
          color: city ? ORANGE : "var(--muted-foreground)",
        }}
      >
        {loading ? (
          <span className="w-3 h-3 border-2 rounded-full animate-spin"
            style={{ borderColor: `${ORANGE}40`, borderTopColor: ORANGE }} />
        ) : (
          <MapPin size={13} />
        )}
        <span className="text-[13px] font-bold">{label}</span>
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* 드롭다운 */}
      {open && (
        <>
          {/* 백드롭 */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

          <div className="absolute top-full left-0 mt-2 z-50 rounded-2xl border shadow-2xl overflow-hidden"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              width: 260,
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${ORANGE}20`,
            }}>
            {/* 헤더 */}
            <div className="flex items-center justify-between px-4 py-3 border-b"
              style={{ borderColor: "var(--border)" }}>
              <span className="text-[13px] font-bold text-foreground">
                {isKo ? "지역 선택" : "Select area"}
              </span>
              <button onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground">
                <X size={16} />
              </button>
            </div>

            {/* 현재 위치 감지 버튼 */}
            <button
              onClick={() => { onDetect(); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-4 py-3 text-left transition-colors hover:bg-muted/50 border-b"
              style={{ borderColor: "var(--border)" }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `${ORANGE}20` }}>
                <Navigation size={14} style={{ color: ORANGE }} />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-foreground">
                  {isKo ? "현재 위치 감지" : "Detect my location"}
                </p>
                <p className="text-[11px] text-muted-foreground">GPS 사용</p>
              </div>
            </button>

            {/* 전국 보기 */}
            <button
              onClick={() => { onSelect("전국"); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-4 py-3 text-left transition-colors hover:bg-muted/50 border-b"
              style={{ borderColor: "var(--border)" }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-muted text-base">
                🌐
              </div>
              <span className="text-[13px] font-semibold text-foreground">
                {isKo ? "전국 전체 보기" : "Show all cities"}
              </span>
              {city === "전국" && <Check size={14} className="ml-auto" style={{ color: ORANGE }} />}
            </button>

            {/* 도시 그리드 */}
            <div className="p-3">
              <p className="text-[11px] text-muted-foreground font-semibold mb-2 px-1">
                {isKo ? "주요 도시" : "Major cities"}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {PRESET_CITIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => { onSelect(c); setOpen(false); }}
                    className="py-2 rounded-xl text-[12px] font-semibold transition-all text-center"
                    style={city === c
                      ? { background: `${ORANGE}20`, color: ORANGE, border: `1px solid ${ORANGE}60` }
                      : { background: "var(--muted)", color: "var(--foreground)", border: "1px solid transparent" }
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
