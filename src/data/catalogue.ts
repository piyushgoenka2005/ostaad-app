import type {
  CategoryId,
  MaterialBrand,
  MaterialCategory,
  MaterialProduct,
} from '@/types/catalogue';

export const MATERIAL_CATEGORIES: MaterialCategory[] = [
  { id: 'cement', name: 'Cement' },
  { id: 'bricks', name: 'Bricks & Blocks' },
  { id: 'electricals', name: 'Electricals' },
  { id: 'pest_control', name: 'Pest Control' },
  { id: 'paints', name: 'Paints & Coatings' },
  { id: 'pipes_fittings', name: 'Pipes & Fittings' },
  { id: 'tiles_ceramics', name: 'Tiles & Ceramics' },
  { id: 'sanitaryware', name: 'Sanitaryware' },
  { id: 'waterproofing', name: 'Waterproofing' },
  { id: 'plywood_boards', name: 'Plywood & Boards' },
  { id: 'hardware_fasteners', name: 'Hardware & Fasteners' },
  { id: 'digital_locks', name: 'Digital Locks & Security' },
];

export const MATERIAL_PRODUCTS: MaterialProduct[] = [
  // Cement
  { id: 'cement-ultratech-50', categoryId: 'cement', name: 'UltraTech Cement (50 kg)' },
  { id: 'cement-acc-50', categoryId: 'cement', name: 'ACC Cement (50 kg)' },
  { id: 'cement-ambuja-50', categoryId: 'cement', name: 'Ambuja Cement (50 kg)' },
  { id: 'cement-shree-50', categoryId: 'cement', name: 'Shree Cement (50 kg)' },
  { id: 'cement-dalmia-50', categoryId: 'cement', name: 'Dalmia Cement (50 kg)' },

  // Bricks & Blocks
  { id: 'bricks-red-clay', categoryId: 'bricks', name: 'Red Clay Bricks (First Class)' },
  { id: 'bricks-fly-ash', categoryId: 'bricks', name: 'Fly Ash Bricks' },
  { id: 'bricks-aac-4', categoryId: 'bricks', name: 'AAC Blocks (4 inch)' },
  { id: 'bricks-aac-6', categoryId: 'bricks', name: 'AAC Blocks (6 inch)' },

  // Electricals
  { id: 'elec-wires', categoryId: 'electricals', name: 'FR/FRLS House Wires (90m Coil)' },
  { id: 'elec-switches', categoryId: 'electricals', name: 'Modular Switches & Sockets' },
  { id: 'elec-mcb', categoryId: 'electricals', name: 'MCB, RCCB & Distribution Boards' },
  { id: 'elec-led', categoryId: 'electricals', name: 'LED Panel Lights & Fans' },

  // Pest Control
  { id: 'pest-anti-termite', categoryId: 'pest_control', name: 'Pre-Construction Anti-Termite Chemical' },
  { id: 'pest-post-termite', categoryId: 'pest_control', name: 'Post-Construction Termite Treatment' },
  { id: 'pest-wood-preserver', categoryId: 'pest_control', name: 'Wood Borer & Termite Preserver' },
  { id: 'pest-general-spray', categoryId: 'pest_control', name: 'Cockroach & General Pest Control' },

  // Paints & Coatings
  { id: 'paints-exterior', categoryId: 'paints', name: 'Exterior Emulsion Paint' },
  { id: 'paints-interior', categoryId: 'paints', name: 'Interior Emulsion Paint' },
  { id: 'paints-primer-putty', categoryId: 'paints', name: 'Wall Primer & Putty' },
  { id: 'paints-enamel', categoryId: 'paints', name: 'Synthetic Enamel Paint' },

  // Pipes & Fittings
  { id: 'pipes-upvc', categoryId: 'pipes_fittings', name: 'uPVC Plumbing Pipes' },
  { id: 'pipes-cpvc', categoryId: 'pipes_fittings', name: 'CPVC Hot & Cold Pipes' },
  { id: 'pipes-swr', categoryId: 'pipes_fittings', name: 'SWR Drainage Pipes' },
  { id: 'pipes-conduit', categoryId: 'pipes_fittings', name: 'PVC Electrical Conduit' },

  // Tiles & Ceramics
  { id: 'tiles-vitrified-floor', categoryId: 'tiles_ceramics', name: 'Vitrified Floor Tiles (600x600 / 800x800)' },
  { id: 'tiles-bathroom-wall', categoryId: 'tiles_ceramics', name: 'Ceramic Wall & Bathroom Tiles' },
  { id: 'tiles-parking', categoryId: 'tiles_ceramics', name: 'Heavy-Duty Parking & Outdoor Tiles' },
  { id: 'tiles-adhesive', categoryId: 'tiles_ceramics', name: 'Tile Adhesive & Epoxy Grout' },

  // Sanitaryware
  { id: 'sanitary-wc', categoryId: 'sanitaryware', name: 'Wall-Hung & Floor-Mounted EWC' },
  { id: 'sanitary-basin', categoryId: 'sanitaryware', name: 'Ceramic Washbasins & Pedestals' },
  { id: 'sanitary-faucets', categoryId: 'sanitaryware', name: 'Bath Faucets, Mixers & Showers' },
  { id: 'sanitary-sink', categoryId: 'sanitaryware', name: 'Stainless Steel Kitchen Sinks' },

  // Waterproofing
  { id: 'wp-integral', categoryId: 'waterproofing', name: 'Integral Liquid Waterproofing (LW+)' },
  { id: 'wp-terrace', categoryId: 'waterproofing', name: 'Terrace & Roof Elastomeric Coating' },
  { id: 'wp-bathroom', categoryId: 'waterproofing', name: 'Bathroom 2K Acrylic Waterproofing' },
  { id: 'wp-crack-fill', categoryId: 'waterproofing', name: 'Crack Sealants & Bonding Agents' },

  // Plywood & Boards
  { id: 'ply-bwp-710', categoryId: 'plywood_boards', name: 'BWP Marine Plywood (IS 710)' },
  { id: 'ply-mr-303', categoryId: 'plywood_boards', name: 'MR Commercial Plywood (IS 303)' },
  { id: 'ply-blockboard', categoryId: 'plywood_boards', name: 'Blockboard & Flush Doors' },
  { id: 'ply-laminates', categoryId: 'plywood_boards', name: 'Decorative Laminates & Veneers' },

  // Hardware & Fasteners
  { id: 'hw-hinges', categoryId: 'hardware_fasteners', name: 'Door Hinges, Aldrops & Tower Bolts' },
  { id: 'hw-handles', categoryId: 'hardware_fasteners', name: 'Mortise Handles & Main Door Locks' },
  { id: 'hw-kitchen', categoryId: 'hardware_fasteners', name: 'Telescopic Channels & Soft-Close Hinges' },
  { id: 'hw-fasteners', categoryId: 'hardware_fasteners', name: 'Nails, Anchor Fasteners & Screws' },

  // Digital Locks & Security
  { id: 'dl-biometric', categoryId: 'digital_locks', name: 'Fingerprint & PIN Smart Door Lock' },
  { id: 'dl-rfid', categoryId: 'digital_locks', name: 'RFID & Wi-Fi Digital Door Lock' },
  { id: 'dl-safe', categoryId: 'digital_locks', name: 'Digital Electronic Home & Office Safe' },
  { id: 'dl-vdp', categoryId: 'digital_locks', name: 'Smart Video Door Phone' },
];

export const MATERIAL_BRANDS: MaterialBrand[] = [
  // Cement
  { id: 'brand-ultratech', name: 'UltraTech', categoryIds: ['cement'] },
  { id: 'brand-acc', name: 'ACC', categoryIds: ['cement'] },
  { id: 'brand-ambuja', name: 'Ambuja', categoryIds: ['cement'] },
  { id: 'brand-shree', name: 'Shree Cement', categoryIds: ['cement'] },
  { id: 'brand-dalmia', name: 'Dalmia', categoryIds: ['cement'] },
  { id: 'brand-jk', name: 'JK Cement', categoryIds: ['cement', 'paints'] },

  // Bricks & Blocks
  { id: 'brand-local-kiln', name: 'Local Kiln Grade-A', categoryIds: ['bricks'] },
  { id: 'brand-birla-aerocon', name: 'Birla Aerocon', categoryIds: ['bricks'] },
  { id: 'brand-magicrete', name: 'Magicrete', categoryIds: ['bricks'] },

  // Electricals
  { id: 'brand-havells', name: 'Havells', categoryIds: ['electricals'] },
  { id: 'brand-polycab', name: 'Polycab', categoryIds: ['electricals'] },
  { id: 'brand-finolex-wires', name: 'Finolex Cables', categoryIds: ['electricals'] },
  { id: 'brand-legrand', name: 'Legrand', categoryIds: ['electricals'] },
  { id: 'brand-anchor', name: 'Anchor by Panasonic', categoryIds: ['electricals'] },
  { id: 'brand-schneider', name: 'Schneider Electric', categoryIds: ['electricals'] },

  // Pest Control
  { id: 'brand-bayer', name: 'Bayer Premise / Agenda', categoryIds: ['pest_control'] },
  { id: 'brand-syngenta', name: 'Syngenta', categoryIds: ['pest_control'] },
  { id: 'brand-pidilite-termiseal', name: 'Dr. Fixit / Terminator', categoryIds: ['pest_control'] },
  { id: 'brand-ecoscience', name: 'EcoScience Pest Service', categoryIds: ['pest_control'] },

  // Paints & Coatings
  { id: 'brand-asian-paints', name: 'Asian Paints', categoryIds: ['paints', 'waterproofing'] },
  { id: 'brand-berger', name: 'Berger Paints', categoryIds: ['paints', 'waterproofing'] },
  { id: 'brand-nerolac', name: 'Kansai Nerolac', categoryIds: ['paints'] },
  { id: 'brand-dulux', name: 'Dulux', categoryIds: ['paints'] },
  { id: 'brand-birla-white', name: 'Birla White', categoryIds: ['paints'] },

  // Pipes & Fittings
  { id: 'brand-astral', name: 'Astral Pipes', categoryIds: ['pipes_fittings'] },
  { id: 'brand-supreme', name: 'Supreme', categoryIds: ['pipes_fittings'] },
  { id: 'brand-finolex', name: 'Finolex', categoryIds: ['pipes_fittings'] },
  { id: 'brand-ashirvad', name: 'Ashirvad', categoryIds: ['pipes_fittings'] },
  { id: 'brand-prince', name: 'Prince Pipes', categoryIds: ['pipes_fittings'] },

  // Tiles & Ceramics
  { id: 'brand-kajaria', name: 'Kajaria', categoryIds: ['tiles_ceramics'] },
  { id: 'brand-somany', name: 'Somany', categoryIds: ['tiles_ceramics', 'sanitaryware'] },
  { id: 'brand-johnson', name: 'H&R Johnson', categoryIds: ['tiles_ceramics'] },
  { id: 'brand-nitco', name: 'Nitco', categoryIds: ['tiles_ceramics'] },
  { id: 'brand-myk-laticrete', name: 'MYK Laticrete', categoryIds: ['tiles_ceramics'] },

  // Sanitaryware
  { id: 'brand-jaquar', name: 'Jaquar', categoryIds: ['sanitaryware'] },
  { id: 'brand-kohler', name: 'Kohler', categoryIds: ['sanitaryware'] },
  { id: 'brand-hindware', name: 'Hindware', categoryIds: ['sanitaryware'] },
  { id: 'brand-cera', name: 'Cera', categoryIds: ['sanitaryware'] },
  { id: 'brand-parryware', name: 'Parryware', categoryIds: ['sanitaryware'] },

  // Waterproofing
  { id: 'brand-dr-fixit', name: 'Dr. Fixit (Pidilite)', categoryIds: ['waterproofing'] },
  { id: 'brand-fosroc', name: 'Fosroc', categoryIds: ['waterproofing'] },
  { id: 'brand-sika', name: 'Sika', categoryIds: ['waterproofing'] },
  { id: 'brand-ultratech-wp', name: 'UltraTech Weather Pro', categoryIds: ['waterproofing'] },

  // Plywood & Boards
  { id: 'brand-century', name: 'CenturyPly', categoryIds: ['plywood_boards'] },
  { id: 'brand-greenply', name: 'Greenply', categoryIds: ['plywood_boards'] },
  { id: 'brand-austin', name: 'Austin Plywood', categoryIds: ['plywood_boards'] },
  { id: 'brand-merino', name: 'Merino Laminates', categoryIds: ['plywood_boards'] },

  // Hardware & Fasteners
  { id: 'brand-hettich', name: 'Hettich', categoryIds: ['hardware_fasteners'] },
  { id: 'brand-ebco', name: 'Ebco', categoryIds: ['hardware_fasteners'] },
  { id: 'brand-godrej-hw', name: 'Godrej Locking Solutions', categoryIds: ['hardware_fasteners', 'digital_locks'] },
  { id: 'brand-europa', name: 'Europa', categoryIds: ['hardware_fasteners'] },

  // Digital Locks & Security
  { id: 'brand-yale', name: 'Yale', categoryIds: ['digital_locks'] },
  { id: 'brand-ozone', name: 'Ozone', categoryIds: ['digital_locks', 'hardware_fasteners'] },
  { id: 'brand-hafele', name: 'Häfele', categoryIds: ['digital_locks', 'hardware_fasteners'] },
  { id: 'brand-philips-lock', name: 'Philips EasyKey', categoryIds: ['digital_locks'] },
];

export function getCategoryById(id: CategoryId): MaterialCategory | undefined {
  return MATERIAL_CATEGORIES.find((cat) => cat.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): MaterialProduct[] {
  return MATERIAL_PRODUCTS.filter((p) => p.categoryId === categoryId);
}

export function getBrandsForCategories(categoryIds: CategoryId[]): MaterialBrand[] {
  const set = new Set(categoryIds);
  return MATERIAL_BRANDS.filter((b) => b.categoryIds.some((cid) => set.has(cid)));
}
