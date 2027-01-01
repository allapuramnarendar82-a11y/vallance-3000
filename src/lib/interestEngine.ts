import { CatalogProduct } from '@/data/vallanceCatalog';

export function rankBySilentAffinity(
  catalog: CatalogProduct[],
  basket: CatalogProduct[],
  viewedCategories: string[]
): CatalogProduct[] {
  const affinityScores = new Map<string, number>();

  for (const b of basket) {
    affinityScores.set(b.catLabel, (affinityScores.get(b.catLabel) || 0) + 5);
  }
  for (const cat of viewedCategories) {
    affinityScores.set(cat, (affinityScores.get(cat) || 0) + 2);
  }

  // Time-of-day contextual intelligence (4 PM - 7 PM boosts street snacks & chai)
  const hour = new Date().getHours();
  if (hour >= 16 && hour <= 19) {
    affinityScores.set('Roadside Bandi', (affinityScores.get('Roadside Bandi') || 0) + 4);
    affinityScores.set('Street Sweets', (affinityScores.get('Street Sweets') || 0) + 3);
  }

  return [...catalog].sort((a, b) => {
    const scoreA = (affinityScores.get(a.catLabel) || 0) + a.trustScore * 0.05;
    const scoreB = (affinityScores.get(b.catLabel) || 0) + b.trustScore * 0.05;
    return scoreB - scoreA;
  });
}
