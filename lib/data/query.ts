import { PaginatedResult, Property, PropertyFilters } from "@/lib/types";
import { properties } from "@/lib/data/properties";

export function filterProperties(filters: PropertyFilters): PaginatedResult<Property> {
  let result = [...properties];

  if (filters.q) {
    const q = filters.q.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
    );
  }
  if (filters.city) result = result.filter((p) => p.city === filters.city);
  if (filters.neighborhood)
    result = result.filter((p) => p.neighborhood === filters.neighborhood);
  if (filters.type) result = result.filter((p) => p.type === filters.type);
  if (filters.purpose) result = result.filter((p) => p.purpose === filters.purpose);
  if (filters.category) result = result.filter((p) => p.category === filters.category);
  if (filters.status) result = result.filter((p) => p.status === filters.status);
  if (typeof filters.featured === "boolean")
    result = result.filter((p) => p.featured === filters.featured);
  if (filters.minPrice) result = result.filter((p) => p.price >= filters.minPrice!);
  if (filters.maxPrice) result = result.filter((p) => p.price <= filters.maxPrice!);
  if (filters.minBedrooms) result = result.filter((p) => p.bedrooms >= filters.minBedrooms!);
  if (filters.minBathrooms) result = result.filter((p) => p.bathrooms >= filters.minBathrooms!);
  if (filters.minSize) result = result.filter((p) => p.sizeSqm >= filters.minSize!);
  if (filters.maxSize) result = result.filter((p) => p.sizeSqm <= filters.maxSize!);

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "size-desc":
      result.sort((a, b) => b.sizeSqm - a.sizeSqm);
      break;
    case "popular":
      result.sort((a, b) => b.views - a.views);
      break;
    case "newest":
    default:
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  const page = filters.page && filters.page > 0 ? filters.page : 1;
  const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 12;
  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const items = result.slice(start, start + pageSize);

  return { items, total, page, pageSize, totalPages };
}

export function parseFiltersFromSearchParams(params: URLSearchParams): PropertyFilters {
  const filters: PropertyFilters = {};
  const str = (key: string) => params.get(key) ?? undefined;
  const num = (key: string) => {
    const v = params.get(key);
    return v ? Number(v) : undefined;
  };

  filters.q = str("q");
  filters.city = str("city") as PropertyFilters["city"];
  filters.neighborhood = str("neighborhood");
  filters.type = str("type") as PropertyFilters["type"];
  filters.purpose = str("purpose") as PropertyFilters["purpose"];
  filters.category = str("category") as PropertyFilters["category"];
  filters.status = str("status") as PropertyFilters["status"];
  filters.minPrice = num("minPrice");
  filters.maxPrice = num("maxPrice");
  filters.minBedrooms = num("minBedrooms");
  filters.minBathrooms = num("minBathrooms");
  filters.minSize = num("minSize");
  filters.maxSize = num("maxSize");
  filters.sort = str("sort") as PropertyFilters["sort"];
  filters.page = num("page");
  filters.pageSize = num("pageSize");
  const featured = str("featured");
  if (featured) filters.featured = featured === "true";

  return filters;
}
