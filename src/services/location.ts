import * as Location from 'expo-location';
import { Platform } from 'react-native';

export interface CapturedLocationResult {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  pincode: string;
  area: string;
}

interface NominatimResponse {
  address?: {
    postcode?: string;
    suburb?: string;
    neighbourhood?: string;
    city_district?: string;
    town?: string;
    city?: string;
    state_district?: string;
  };
}

async function reverseGeocodeWeb(
  latitude: number,
  longitude: number
): Promise<{ pincode: string; area: string }> {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
    {
      headers: {
        Accept: 'application/json',
      },
    }
  );
  if (!response.ok) {
    return { pincode: '', area: '' };
  }
  const data = (await response.json()) as NominatimResponse;
  const addr = data.address ?? {};
  const pincode = addr.postcode ?? '';
  const area =
    [addr.suburb || addr.neighbourhood || addr.city_district, addr.city || addr.town]
      .filter((part, idx, arr): part is string => Boolean(part) && arr.indexOf(part) === idx)
      .slice(0, 2)
      .join(', ') || '';

  return { pincode, area };
}

/**
 * Fetches current GPS coordinates and reverse-geocodes PIN code & area.
 * Uses native Expo Location geocoder on iOS/Android and OSM Nominatim on web.
 */
export async function fetchGeotaggedLocation(): Promise<CapturedLocationResult> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Location permission is required to geotag your shop.');
  }

  let position = await Location.getLastKnownPositionAsync({
    maxAge: 60_000,
    requiredAccuracy: 150,
  });

  if (!position) {
    position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
  }

  const { latitude, longitude, accuracy } = position.coords;
  let pincode = '';
  let area = '';

  try {
    if (Platform.OS === 'web') {
      const webPlace = await reverseGeocodeWeb(latitude, longitude);
      pincode = webPlace.pincode;
      area = webPlace.area;
    } else {
      const geocoded = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });
      if (geocoded.length > 0) {
        const place = geocoded[0];
        pincode = place.postalCode ?? '';
        area =
          [place.district, place.subregion, place.city]
            .filter((part, idx, arr) => Boolean(part) && arr.indexOf(part) === idx)
            .slice(0, 2)
            .join(', ') ||
          place.name ||
          '';
      }
    }
  } catch {
    // Reverse geocoding can fail offline; coordinates are still preserved.
  }

  return {
    latitude,
    longitude,
    accuracy: accuracy ?? null,
    pincode,
    area,
  };
}

export function formatCoords(lat: number | null, lng: number | null): string {
  if (lat === null || lng === null) {
    return 'Coordinates unavailable';
  }
  return `Lat ${lat.toFixed(4)} · Long ${lng.toFixed(4)}`;
}
