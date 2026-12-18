export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  count: number;
  iconName: string;
  description: string;
}

export const CATEGORIES_DATA: CategoryItem[] = [
  { id: "flat", name: "Flat and Floor", slug: "flat", count: 34210, iconName: "Building2", description: "Apartments, builder floors, multi-storey flats, penthouse units" },
  { id: "house", name: "House and Villa", slug: "house", count: 18450, iconName: "Home", description: "Independent houses, duplexes, bungalows, row houses" },
  { id: "commercial", name: "Commercial Property", slug: "commercial", count: 14200, iconName: "Briefcase", description: "Retail shops, showrooms, office suites, commercial plots" },
  { id: "industrial", name: "Industrial Plot / Factory", slug: "industrial", count: 6890, iconName: "Factory", description: "Industrial sheds, manufacturing units, warehouses, godowns" },
  { id: "land", name: "Land and Plot", slug: "land", count: 11450, iconName: "Trees", description: "Residential NA plots, open layouts, farmland, agricultural tracts" },
  { id: "car", name: "Bank Car Auction", slug: "car", count: 4890, iconName: "Car", description: "Cars, SUVs, luxury sedans, commercial trucks, repossessed fleet" },
  { id: "machinery", name: "Machinery & Equipment", slug: "machinery", count: 2130, iconName: "Cog", description: "Industrial plant machinery, generators, construction equipment" },
];
