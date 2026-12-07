export type CategoryId =
  | 'cement'
  | 'bricks'
  | 'electricals'
  | 'pest_control'
  | 'paints'
  | 'pipes_fittings'
  | 'tiles_ceramics'
  | 'sanitaryware'
  | 'waterproofing'
  | 'plywood_boards'
  | 'hardware_fasteners'
  | 'digital_locks';

export interface MaterialCategory {
  id: CategoryId;
  name: string;
}

export interface MaterialProduct {
  id: string;
  categoryId: CategoryId;
  name: string;
}

export interface MaterialBrand {
  id: string;
  name: string;
  categoryIds: CategoryId[];
}

export interface VendorCatalogue {
  selectedCategoryIds: CategoryId[];
  selectedProductIds: string[];
  selectedBrandIds: string[];
  createdAt: string;
  updatedAt: string;
  syncedToBackend: boolean;
}
