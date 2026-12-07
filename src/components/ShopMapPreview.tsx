import { Image } from 'expo-image';
import { MapPin } from 'lucide-react-native';
import { useState } from 'react';
import { Platform, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';

interface ShopMapPreviewProps {
  latitude: number | null;
  longitude: number | null;
  areaLabel?: string;
}

function latLngToTile(lat: number, lng: number, zoom: number) {
  const n = Math.pow(2, zoom);
  const xFloat = ((lng + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const yFloat =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) *
    n;

  const x = Math.floor(xFloat);
  const y = Math.floor(yFloat);
  const offsetX = xFloat - x;
  const offsetY = yFloat - y;

  return { x, y, offsetX, offsetY };
}

export function ShopMapPreview({
  latitude,
  longitude,
  areaLabel,
}: ShopMapPreviewProps) {
  // 0 = Carto Voyager, 1 = Esri World Street Map, 2 = stylized vector grid fallback
  const [tileProviderIndex, setTileProviderIndex] = useState<0 | 1 | 2>(0);

  const hasCoords = latitude !== null && longitude !== null;
  const zoom = 16;
  const tile = hasCoords
    ? latLngToTile(latitude, longitude, zoom)
    : null;

  let tileUrl: string | null = null;
  if (tile) {
    if (tileProviderIndex === 0) {
      tileUrl = `https://basemaps.cartocdn.com/rastertiles/voyager/${zoom}/${tile.x}/${tile.y}.png`;
    } else if (tileProviderIndex === 1) {
      tileUrl = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${zoom}/${tile.y}/${tile.x}`;
    }
  }

  const pinLeftPercent = tile ? Math.min(82, Math.max(18, tile.offsetX * 100)) : 50;
  const pinTopPercent = tile ? Math.min(78, Math.max(22, tile.offsetY * 100)) : 46;

  return (
    <View className="relative h-40 w-full overflow-hidden rounded-2xl border border-borderWarm bg-sand">
      {/* Fallback stylized street grid */}
      <View className="absolute inset-0 bg-[#EDE8DC]">
        <View className="absolute left-0 right-0 top-10 h-2.5 -rotate-3 bg-white/80" />
        <View className="absolute left-0 right-0 bottom-9 h-2 rotate-2 bg-white/80" />
        <View className="absolute top-0 bottom-0 left-16 w-2.5 rotate-6 bg-white/80" />
        <View className="absolute top-0 bottom-0 right-20 w-2 -rotate-6 bg-white/80" />
        <View className="absolute left-8 top-4 h-12 w-16 rounded-md bg-[#DCE8D5]/70" />
        <View className="absolute right-8 bottom-4 h-10 w-20 rounded-md bg-[#DCE8D5]/70" />
      </View>

      {/* Map tile centered near captured GPS */}
      {tileUrl && tileProviderIndex < 2 ? (
        <Image
          source={
            Platform.OS === 'web'
              ? { uri: tileUrl }
              : {
                  uri: tileUrl,
                  headers: { 'User-Agent': 'OstaadVendorApp/1.0' },
                }
          }
          style={{ width: '100%', height: '100%', opacity: 0.92 }}
          contentFit="cover"
          onError={() =>
            setTileProviderIndex((prev) => (prev === 0 ? 1 : 2))
          }
        />
      ) : null}

      {/* Soft warm tint so UI pin stays crisp */}
      <View className="pointer-events-none absolute inset-0 bg-cream/10" />

      {/* Pin marker */}
      <View
        className="absolute -ml-5 -mt-9 items-center"
        style={{
          left: `${pinLeftPercent}%`,
          top: `${pinTopPercent}%`,
        }}
      >
        <View
          className="h-10 w-10 items-center justify-center rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: COLORS.navy }}
        >
          <MapPin size={20} color="#FFFFFF" strokeWidth={2.2} />
        </View>
      </View>

      {/* Area label pill */}
      {areaLabel ? (
        <View className="absolute bottom-2.5 right-2.5 max-w-[65%] rounded-lg border border-borderWarm bg-white/95 px-2.5 py-1">
          <Text numberOfLines={1} className="text-xs font-medium text-ink">
            {areaLabel}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
