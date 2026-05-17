"use client";

import { useState, useEffect, useCallback } from "react";

export type LocationState = {
  city: string | null;
  loading: boolean;
  error: string | null;
};

/* 카카오/네이버 주소에서 시/도 추출 */
function parseCityFromAddress(address: Record<string, string>): string {
  const raw =
    address.city ||
    address.town ||
    address.county ||
    address.state ||
    "";

  // "서울특별시" → "서울", "광주광역시" → "광주", "경기도 수원시" → "수원"
  return raw
    .replace(/특별시$/, "")
    .replace(/광역시$/, "")
    .replace(/특별자치시$/, "")
    .replace(/특별자치도$/, "")
    .replace(/시$/, "")
    .replace(/도$/, "")
    .trim();
}

async function reverseGeocode(lat: number, lon: number): Promise<string> {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&accept-language=ko`,
    {
      headers: {
        // Nominatim 정책: User-Agent 필수
        "User-Agent": "NoljagoApp/1.0",
      },
    }
  );
  if (!res.ok) throw new Error("역주소 변환 실패");
  const data = await res.json();
  return parseCityFromAddress(data.address ?? {});
}

const STORAGE_KEY = "noljago_city";

export function useUserLocation() {
  const [state, setState] = useState<LocationState>({
    city: null,
    loading: true,
    error: null,
  });

  /* 캐시된 도시가 있으면 바로 사용 */
  useEffect(() => {
    const cached = sessionStorage.getItem(STORAGE_KEY);
    if (cached) {
      setState({ city: cached, loading: false, error: null });
      return;
    }
    detectLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState({ city: null, loading: false, error: "geolocation_unsupported" });
      return;
    }

    setState((s) => ({ ...s, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const city = await reverseGeocode(
            pos.coords.latitude,
            pos.coords.longitude
          );
          sessionStorage.setItem(STORAGE_KEY, city);
          setState({ city, loading: false, error: null });
        } catch {
          setState({ city: null, loading: false, error: "geocode_failed" });
        }
      },
      () => {
        setState({ city: null, loading: false, error: "permission_denied" });
      },
      { timeout: 8000, maximumAge: 1000 * 60 * 10 }
    );
  }, []);

  const setCity = useCallback((city: string) => {
    sessionStorage.setItem(STORAGE_KEY, city);
    setState({ city, loading: false, error: null });
  }, []);

  const clearCity = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setState({ city: null, loading: false, error: null });
  }, []);

  return { ...state, detectLocation, setCity, clearCity };
}
