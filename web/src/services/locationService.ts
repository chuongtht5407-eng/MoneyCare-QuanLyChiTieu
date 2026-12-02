/**
 * On-demand GPS & free Google Maps + Reverse Geocoding location helper.
 * - Requests GPS ONLY when user actively taps "Thêm vị trí".
 * - Uses free Google Maps query link (zero paid API key).
 * - Uses BigDataCloud free client reverse-geocode API (CORS-friendly, fast CDN,
 *   accurate Vietnam Xã/Phường/Tỉnh data) as primary provider, with OpenStreetMap
 *   Nominatim as fallback, and compact coordinates only when offline or both fail.
 */

import { TransactionLocation } from '../types/transaction';

const DEFAULT_PRIMARY_GEOCODE_TIMEOUT_MS = 6000;
const DEFAULT_FALLBACK_GEOCODE_TIMEOUT_MS = 5000;
const DEFAULT_GEO_TIMEOUT_MS = 10000;

/**
 * Generates a free Google Maps deep link for exact coordinates.
 */
export function buildGoogleMapsUrl(lat: number, lng: number): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new Error('Tọa độ không hợp lệ.');
  }
  const fixedLat = Number(lat.toFixed(6));
  const fixedLng = Number(lng.toFixed(6));
  return `https://www.google.com/maps?q=${fixedLat},${fixedLng}`;
}

/**
 * Compact coordinate string used as fallback when offline or reverse-geocoding fails.
 */
export function formatCoordinateFallbackLabel(lat: number, lng: number): string {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

interface NominatimAddress {
  amenity?: string;
  shop?: string;
  road?: string;
  village?: string;
  hamlet?: string;
  suburb?: string;
  quarter?: string;
  neighbourhood?: string;
  city_district?: string;
  district?: string;
  county?: string;
  municipality?: string;
  city?: string;
  town?: string;
  state?: string;
  province?: string;
}

interface NominatimResponse {
  display_name?: string;
  name?: string;
  address?: NominatimAddress;
}

interface BigDataCloudAdminItem {
  name?: string;
  description?: string;
  order?: number;
  adminLevel?: number;
}

export interface BigDataCloudResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
  localityInfo?: {
    administrative?: BigDataCloudAdminItem[];
  };
}

function shortenVietnamCityName(city: string): string {
  const trimmed = city.trim();
  if (/thành phố hồ chí minh|ho chi minh/i.test(trimmed)) return 'TP.HCM';
  if (/thành phố hà nội|ha noi|hanoi/i.test(trimmed)) return 'Hà Nội';
  if (/thành phố đà nẵng|da nang/i.test(trimmed)) return 'Đà Nẵng';
  if (/thành phố hải phòng/i.test(trimmed)) return 'Hải Phòng';
  if (/thành phố cần thơ/i.test(trimmed)) return 'Cần Thơ';
  if (/thành phố huế/i.test(trimmed)) return 'Huế';
  return trimmed
    .replace(/^Thành phố\s+/i, 'TP. ')
    .replace(/^Tỉnh\s+/i, '');
}

function shortenVietnamDistrictName(district: string): string {
  const trimmed = district.trim();
  const qNum = trimmed.match(/^Quận\s+(\d+)$/i);
  if (qNum) return `Q.${qNum[1]}`;
  return trimmed;
}

const ADMIN_PREFIX_REGEX =
  /^(xã|phường|thị trấn|đặc khu|quận|q\.|huyện|thị xã|thành phố|tp\.|tỉnh)\s+/i;

/**
 * Adds natural Vietnamese administrative prefix (e.g. "Xã ", "Phường ", "Thị trấn ")
 * inferred from BigDataCloud's Vietnamese description if the name doesn't already include one.
 */
function formatVietnameseAdminUnit(name: string, description?: string): string {
  const cleanName = name.trim();
  if (!cleanName) return '';
  if (ADMIN_PREFIX_REGEX.test(cleanName)) {
    return shortenVietnamDistrictName(cleanName);
  }

  const desc = (description || '').trim();
  if (/(?:^|,\s*)xã(?=\s|$|,)/i.test(desc)) return `Xã ${cleanName}`;
  if (/(?:^|,\s*)phường(?=\s|$|,)/i.test(desc)) return `Phường ${cleanName}`;
  if (/(?:^|,\s*)thị trấn(?=\s|$|,)/i.test(desc)) return `Thị trấn ${cleanName}`;
  if (/(?:^|,\s*)đặc khu(?=\s|$|,)/i.test(desc)) return `Đặc khu ${cleanName}`;
  if (/(?:^|,\s*)quận(?=\s|$|,)/i.test(desc)) {
    return /^\d+$/.test(cleanName) ? `Q.${cleanName}` : `Quận ${cleanName}`;
  }
  if (/(?:^|,\s*)huyện(?=\s|$|,)/i.test(desc)) return `Huyện ${cleanName}`;
  if (/(?:^|,\s*)thị xã(?=\s|$|,)/i.test(desc)) return `Thị xã ${cleanName}`;

  return cleanName;
}

/**
 * Extracts a clear, human-readable Vietnamese address label from BigDataCloud JSON,
 * e.g. "Xã Châu Thành, Tây Ninh", "Phường Sài Gòn, TP.HCM", "Phường Hoàn Kiếm, Hà Nội".
 */
export function formatBigDataCloudAddress(
  data: BigDataCloudResponse | null | undefined
): string | null {
  if (!data || typeof data !== 'object') return null;

  const adminItems = (data.localityInfo?.administrative || [])
    .filter((item) => typeof item.name === 'string' && item.name.trim().length > 0)
    .filter((item) => (item.adminLevel ?? 0) >= 4);

  // Deduplicate by adminLevel + normalized name, keeping highest order
  const uniqueByLevel = new Map<string, BigDataCloudAdminItem>();
  for (const item of adminItems) {
    const key = `${item.adminLevel ?? 0}::${(item.name || '').trim().toLowerCase()}`;
    uniqueByLevel.set(key, item);
  }

  const sorted = Array.from(uniqueByLevel.values()).sort(
    (a, b) => (a.adminLevel ?? 0) - (b.adminLevel ?? 0) || (a.order ?? 0) - (b.order ?? 0)
  );

  // Highest detail local unit (Xã / Phường / Thị trấn / Quận / Huyện: adminLevel >= 6)
  const localUnits = sorted.filter((item) => (item.adminLevel ?? 0) >= 6);
  const provinceUnit = sorted.find((item) => item.adminLevel === 4);

  const provinceName = shortenVietnamCityName(
    provinceUnit?.name || data.principalSubdivision || ''
  );

  const parts: string[] = [];

  if (localUnits.length > 0) {
    // Most specific unit (e.g., Xã / Phường)
    const finest = localUnits[localUnits.length - 1];
    const finestLabel = formatVietnameseAdminUnit(finest.name || '', finest.description);
    if (finestLabel) {
      parts.push(finestLabel);
    }

    // If there is also a parent district distinct from finest and province
    if (localUnits.length >= 2) {
      const parent = localUnits[localUnits.length - 2];
      const parentLabel = formatVietnameseAdminUnit(parent.name || '', parent.description);
      if (
        parentLabel &&
        parentLabel.toLowerCase() !== finestLabel.toLowerCase() &&
        parentLabel.toLowerCase() !== provinceName.toLowerCase()
      ) {
        parts.push(parentLabel);
      }
    }
  } else {
    const fallbackLocality = (data.locality || data.city || '').trim();
    if (
      fallbackLocality &&
      shortenVietnamCityName(fallbackLocality).toLowerCase() !== provinceName.toLowerCase()
    ) {
      parts.push(shortenVietnamDistrictName(fallbackLocality));
    }
  }

  if (
    provinceName &&
    !parts.some((p) => p.toLowerCase() === provinceName.toLowerCase())
  ) {
    parts.push(provinceName);
  }

  if (parts.length > 0) {
    return parts.slice(0, 3).join(', ');
  }

  const cityFallback = (data.city || data.locality || data.principalSubdivision || '').trim();
  return cityFallback ? shortenVietnamCityName(cityFallback) : null;
}

/**
 * Extracts a short, readable Vietnamese place label (e.g. "Q.1, TP.HCM" or "Xã Châu Thành, Tây Ninh")
 * from OpenStreetMap Nominatim JSON.
 */
export function formatNominatimAddress(data: NominatimResponse | null | undefined): string | null {
  if (!data || typeof data !== 'object') return null;

  const addr = data.address;
  if (addr) {
    const rawWardOrVillage =
      addr.village || addr.hamlet || addr.suburb || addr.quarter || addr.neighbourhood || '';
    const rawDistrict =
      addr.city_district || addr.district || addr.county || addr.municipality || '';
    const rawCity = addr.city || addr.town || addr.state || addr.province || '';
    const placeName = addr.amenity || addr.shop || '';

    const parts: string[] = [];
    if (placeName) {
      parts.push(placeName.trim());
    }
    if (rawWardOrVillage) {
      const cleaned = shortenVietnamDistrictName(rawWardOrVillage);
      if (!parts.some((p) => p.toLowerCase() === cleaned.toLowerCase())) {
        parts.push(cleaned);
      }
    }
    if (rawDistrict) {
      const cleaned = shortenVietnamDistrictName(rawDistrict);
      if (!parts.some((p) => p.toLowerCase() === cleaned.toLowerCase())) {
        parts.push(cleaned);
      }
    }
    if (rawCity) {
      const shortCity = shortenVietnamCityName(rawCity);
      if (!parts.some((p) => p.toLowerCase() === shortCity.toLowerCase())) {
        parts.push(shortCity);
      }
    }

    if (parts.length > 0) {
      return parts.slice(0, 3).join(', ');
    }
  }

  if (typeof data.display_name === 'string' && data.display_name.trim()) {
    const segments = data.display_name
      .split(',')
      .map((s) => s.trim())
      .filter((s) => Boolean(s) && !/^\d{5,6}$/.test(s) && !/^việt nam$/i.test(s));
    if (segments.length >= 2) {
      return `${segments[0]}, ${shortenVietnamCityName(segments[1])}`;
    }
    return segments[0] || null;
  }

  return null;
}

async function fetchJsonWithTimeout<T>(
  fetchFn: typeof fetch,
  url: string,
  timeoutMs: number
): Promise<T | null> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetchFn(url, {
      method: 'GET',
      signal: controller?.signal,
      headers: {
        Accept: 'application/json',
      },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Free reverse geocoding with multi-provider reliability:
 * 1. BigDataCloud Client Reverse Geocode API (fast CDN, CORS-enabled, accurate Vietnam Xã/Phường/Tỉnh)
 * 2. OpenStreetMap Nominatim fallback
 * 3. Compact coordinates only when offline or both providers fail
 */
export async function reverseGeocodeCoordinates(
  lat: number,
  lng: number,
  options?: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
    isOnline?: boolean;
  }
): Promise<string> {
  const fallback = formatCoordinateFallbackLabel(lat, lng);
  const online =
    options?.isOnline !== undefined
      ? options.isOnline
      : typeof navigator === 'undefined' || navigator.onLine !== false;

  if (!online) return fallback;

  const fetchFn = options?.fetchImpl || (typeof fetch === 'function' ? fetch : undefined);
  if (!fetchFn) return fallback;

  // 1. Primary: BigDataCloud free client reverse-geocoding (no API key, CORS-friendly)
  const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
    lat
  )}&longitude=${encodeURIComponent(lng)}&localityLanguage=vi`;
  const bdcJson = await fetchJsonWithTimeout<BigDataCloudResponse>(
    fetchFn,
    bdcUrl,
    options?.timeoutMs ?? DEFAULT_PRIMARY_GEOCODE_TIMEOUT_MS
  );
  const bdcLabel = formatBigDataCloudAddress(bdcJson);
  if (bdcLabel) return bdcLabel;

  // 2. Fallback: OpenStreetMap Nominatim
  const nomUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
    lat
  )}&lon=${encodeURIComponent(lng)}&accept-language=vi&zoom=16`;
  const nomJson = await fetchJsonWithTimeout<NominatimResponse>(
    fetchFn,
    nomUrl,
    options?.timeoutMs ?? DEFAULT_FALLBACK_GEOCODE_TIMEOUT_MS
  );
  const nomLabel = formatNominatimAddress(nomJson);
  if (nomLabel) return nomLabel;

  return fallback;
}

export interface RequestLocationResult {
  location: TransactionLocation | null;
  errorMessage?: string;
}

/**
 * Requests current GPS coordinates on user tap, builds Google Maps URL,
 * and enriches with a short Vietnamese address label (with offline fallback).
 */
export async function requestCurrentLocation(options?: {
  geolocation?: Pick<Geolocation, 'getCurrentPosition'> | null;
  fetchImpl?: typeof fetch;
  isOnline?: boolean;
}): Promise<RequestLocationResult> {
  const geo =
    options?.geolocation !== undefined
      ? options.geolocation
      : typeof navigator !== 'undefined'
      ? navigator.geolocation
      : null;

  if (!geo || typeof geo.getCurrentPosition !== 'function') {
    return {
      location: null,
      errorMessage: 'Thiết bị hoặc trình duyệt này không hỗ trợ định vị GPS.',
    };
  }

  try {
    const coords = await new Promise<{ latitude: number; longitude: number }>(
      (resolve, reject) => {
        geo.getCurrentPosition(
          (pos) =>
            resolve({
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
            }),
          (err) => reject(err),
          {
            enableHighAccuracy: false,
            timeout: DEFAULT_GEO_TIMEOUT_MS,
            maximumAge: 60_000,
          }
        );
      }
    );

    const lat = Number(coords.latitude.toFixed(6));
    const lng = Number(coords.longitude.toFixed(6));
    const googleMapsUrl = buildGoogleMapsUrl(lat, lng);
    const label = await reverseGeocodeCoordinates(lat, lng, {
      fetchImpl: options?.fetchImpl,
      isOnline: options?.isOnline,
    });

    return {
      location: {
        lat,
        lng,
        label,
        googleMapsUrl,
      },
    };
  } catch (err: unknown) {
    const geoErr = err as { code?: number } | null;
    if (geoErr?.code === 1) {
      return {
        location: null,
        errorMessage: 'Bạn đã từ chối quyền vị trí. Có thể nhập tay tên địa điểm nếu muốn.',
      };
    }
    if (geoErr?.code === 3) {
      return {
        location: null,
        errorMessage: 'Lấy vị trí GPS quá thời gian. Vui lòng thử lại hoặc nhập tay địa điểm.',
      };
    }
    return {
      location: null,
      errorMessage: 'Không thể lấy vị trí hiện tại. Bạn có thể tự nhập tên địa điểm.',
    };
  }
}

/**
 * Creates a location object from manual user text when GPS is unavailable or denied.
 */
export function buildManualLocation(label: string): TransactionLocation | null {
  const trimmed = label.trim();
  if (!trimmed) return null;
  return {
    lat: 0,
    lng: 0,
    label: trimmed.slice(0, 80),
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`,
  };
}
