import type { ImageSource } from 'expo-image';

import type { CategoryId } from '@/types/catalogue';

export const CATALOGUE_HERO_IMAGE: ImageSource = require('@/assets/images/catalogue/hero-materials.jpg');

export const CATEGORY_IMAGES: Partial<Record<CategoryId, ImageSource>> = {
  cement: require('@/assets/images/catalogue/cement.jpg'),
  bricks: require('@/assets/images/catalogue/bricks.jpg'),
  electricals: require('@/assets/images/catalogue/electricals.jpg'),
  pest_control: require('@/assets/images/catalogue/pest-control.jpg'),
  paints: require('@/assets/images/catalogue/paints.jpg'),
  pipes_fittings: require('@/assets/images/catalogue/pipes-fittings.jpg'),
  waterproofing: require('@/assets/images/catalogue/waterproofing.jpg'),
  plywood_boards: require('@/assets/images/catalogue/plywood-boards.jpg'),
  hardware_fasteners: require('@/assets/images/catalogue/hardware-fasteners.jpg'),
};
