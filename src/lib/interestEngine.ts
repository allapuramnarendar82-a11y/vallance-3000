import { CatalogProduct } from '@/data/vallanceCatalog';

export type InterestCohort =
  | 'STREET_FOOD_EXPLORER'
  | 'FRESH_MEAT_CHEF'
  | 'TECH_EARLY_ADOPTER'
  | 'FAMILY_SMART_SAVER';

export function computeUserCohorts(basket: CatalogProduct[]): InterestCohort[] {
  const cohorts = new Set<InterestCohort>();
  for (const item of basket) {
    if (item.catLabel === 'Roadside Bandi' || item.catLabel === 'Street Sweets' || item.catLabel === 'Biryani & Food') {
      cohorts.add('STREET_FOOD_EXPLORER');
    }
    if (item.catLabel === 'Chicken & Meat') {
      cohorts.add('FRESH_MEAT_CHEF');
    }
    if (item.catLabel === 'Mobiles & Tech' || item.mrp >= 5000) {
      cohorts.add('TECH_EARLY_ADOPTER');
    }
    if (item.catLabel === 'Rice & Atta' || item.catLabel === 'Oil & Masala' || item.catLabel === 'Baby Care') {
      cohorts.add('FAMILY_SMART_SAVER');
    }
  }
  return cohorts.size > 0 ? Array.from(cohorts) : ['FAMILY_SMART_SAVER'];
}
