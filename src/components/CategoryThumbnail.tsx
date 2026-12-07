import { Image } from 'expo-image';
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { CATEGORY_IMAGES } from '@/constants/catalogueImages';
import { COLORS } from '@/constants/colors';
import type { CategoryId } from '@/types/catalogue';

function VectorCategoryArt({ categoryId }: { categoryId: CategoryId }) {
  if (categoryId === 'tiles_ceramics') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 80 80" fill="none">
        <Rect x="16" y="16" width="32" height="32" rx="4" fill="#D9CFC1" stroke="#B5AA99" strokeWidth="1.5" />
        <Rect x="24" y="24" width="32" height="32" rx="4" fill="#EFEAE0" stroke="#C5B9A5" strokeWidth="1.5" />
        <Rect x="32" y="32" width="32" height="32" rx="4" fill={COLORS.terracotta} opacity="0.9" />
        <Path d="M38 40H58M38 48H58M48 40V58" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
      </Svg>
    );
  }

  if (categoryId === 'sanitaryware') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 80 80" fill="none">
        <Path
          d="M20 40H60C60 51.0457 51.0457 60 40 60C28.9543 60 20 51.0457 20 40Z"
          fill="#FFFFFF"
          stroke={COLORS.navy}
          strokeWidth="2"
        />
        <Rect x="34" y="60" width="12" height="8" rx="2" fill="#E3DDD1" />
        <Path
          d="M40 36V24C40 20.6863 42.6863 18 46 18H49"
          stroke={COLORS.navy}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Circle cx="49" cy="22" r="2" fill={COLORS.terracotta} />
      </Svg>
    );
  }

  // digital_locks
  return (
    <Svg width="100%" height="100%" viewBox="0 0 80 80" fill="none">
      <Rect x="26" y="14" width="28" height="52" rx="6" fill={COLORS.navy} />
      <Rect x="32" y="20" width="16" height="14" rx="3" fill="#294663" />
      <Circle cx="40" cy="27" r="4" fill={COLORS.terracotta} />
      <Circle cx="34" cy="41" r="1.8" fill="#FAF8F4" />
      <Circle cx="40" cy="41" r="1.8" fill="#FAF8F4" />
      <Circle cx="46" cy="41" r="1.8" fill="#FAF8F4" />
      <Circle cx="34" cy="47" r="1.8" fill="#FAF8F4" />
      <Circle cx="40" cy="47" r="1.8" fill="#FAF8F4" />
      <Circle cx="46" cy="47" r="1.8" fill="#FAF8F4" />
      <Rect x="33" y="54" width="22" height="5" rx="2.5" fill="#D9CFC1" />
    </Svg>
  );
}

export function CategoryThumbnail({
  categoryId,
  className = 'h-24 w-24',
}: {
  categoryId: CategoryId;
  className?: string;
}) {
  const imageSource = CATEGORY_IMAGES[categoryId];

  return (
    <View className={`overflow-hidden rounded-xl bg-sand ${className}`}>
      {imageSource ? (
        <Image
          source={imageSource}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
      ) : (
        <VectorCategoryArt categoryId={categoryId} />
      )}
    </View>
  );
}
