import { salonConfig } from "../config/salonConfig";
import type { ServiceCategory, ServiceItem } from "../config/types";

/**
 * Inquiry-form service values:
 *   "category:<categoryId>"  → general enquiry for a whole category
 *   "service:<serviceId>"    → a specific service
 */
export const categoryValue = (categoryId: string) => `category:${categoryId}`;
export const serviceValue = (serviceId: string) => `service:${serviceId}`;

export interface ServiceOptionGroup {
  category: ServiceCategory;
  options: { value: string; label: string; item?: ServiceItem }[];
}

export function getServiceOptionGroups(): ServiceOptionGroup[] {
  return salonConfig.serviceCategories.map((category) => ({
    category,
    options: [
      { value: categoryValue(category.id), label: category.inquiryLabel },
      ...category.services.map((item) => ({ value: serviceValue(item.id), label: item.name, item })),
    ],
  }));
}

/** Human-readable name for a form value, used in the WhatsApp message. */
export function getServiceLabel(value: string): string {
  for (const group of getServiceOptionGroups()) {
    const match = group.options.find((o) => o.value === value);
    if (match) {
      return match.item ? match.label : group.category.title;
    }
  }
  return "";
}
