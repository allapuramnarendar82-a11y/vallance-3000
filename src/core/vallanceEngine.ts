export type CategoryCode =

  | 'KIRANA_STAPLES' | 'PHARMACY_HARDWARE' | 'MEAT_SEAFOOD'
  | 'FOOD_ROADSIDE_BANDI' | 'LIFESTYLE_BOOKS_BAGS' | 'HIGH_VALUE_ELECTRONICS'
  | 'HEAVY_APPLIANCES_VAN' | 'WHOLESALE_TRUCK_LOAD';

export type FleetClass = 'AERO_BIKE' | 'ELECTRO_VAN' | 'TITAN_TRUCK';

const SHARE_POLICIES: Record<CategoryCode, { rate: number; cap: number | null; fleet: FleetClass }> = {
  KIRANA_STAPLES: { rate: 0.06, cap: null, fleet: 'AERO_BIKE' },
  PHARMACY_HARDWARE: { rate: 0.10, cap: null, fleet: 'AERO_BIKE' },
  MEAT_SEAFOOD: { rate: 0.12, cap: null, fleet: 'AERO_BIKE' },
  FOOD_ROADSIDE_BANDI: { rate: 0.15, cap: null, fleet: 'AERO_BIKE' },
  LIFESTYLE_BOOKS_BAGS: { rate: 0.15, cap: null, fleet: 'AERO_BIKE' },
  HIGH_VALUE_ELECTRONICS: { rate: 0.075, cap: 1500, fleet: 'AERO_BIKE' },
  HEAVY_APPLIANCES_VAN: { rate: 0.06, cap: 2500, fleet: 'ELECTRO_VAN' },
  WHOLESALE_TRUCK_LOAD: { rate: 0.035, cap: 15000, fleet: 'TITAN_TRUCK' },
};

export interface QuantumBasketLine {
  itemId: string; hubId: string; hubName: string;
  category: CategoryCode; mrp: number; quantity: number; weightKg: number;
}

const toPaise = (r: number) => Math.round(r * 100);
const toRupees = (p: number) => Number((p / 100).toFixed(2));

export function calculateQuantumOrder(orderId: string, lines: QuantumBasketLine[], distanceKm: number) {
  const hubMap = new Map<string, { items: number; subPaise: number; sharePaise: number }>();
  let mrpPaise = 0, sharePaise = 0, totalWeightKg = 0;
  let assignedFleet: FleetClass = 'AERO_BIKE';

  for (const l of lines) {
    const pol = SHARE_POLICIES[l.category];
    if (pol.fleet === 'TITAN_TRUCK') assignedFleet = 'TITAN_TRUCK';
    else if (pol.fleet === 'ELECTRO_VAN' && assignedFleet === 'AERO_BIKE') assignedFleet = 'ELECTRO_VAN';
    totalWeightKg += l.weightKg * l.quantity;
    const unitPaise = toPaise(l.mrp);
    const lineSub = unitPaise * l.quantity;
    const rawShare = Math.round(unitPaise * pol.rate);
    const lineShare = (pol.cap ? Math.min(rawShare, toPaise(pol.cap)) : rawShare) * l.quantity;
    mrpPaise += lineSub; sharePaise += lineShare;
    const ex = hubMap.get(l.hubId) || { items: 0, subPaise: 0, sharePaise: 0 };
    ex.items += l.quantity; ex.subPaise += lineSub; ex.sharePaise += lineShare;
    hubMap.set(l.hubId, ex);
  }

  if (totalWeightKg > 800) assignedFleet = 'TITAN_TRUCK';
  else if (totalWeightKg > 18 && assignedFleet === 'AERO_BIKE') assignedFleet = 'ELECTRO_VAN';

  const itemsMrpTotal = toRupees(mrpPaise);
  const totalStops = hubMap.size;
  let deliveryFeePaise = 0, envoyPayPaise = 0;

  if (assignedFleet === 'AERO_BIKE') {
    deliveryFeePaise = itemsMrpTotal >= 449 && distanceKm <= 3 ? 0 : distanceKm <= 3 ? 2500 : distanceKm <= 5 ? 3500 : 4900;
    const base = distanceKm <= 3 ? 2000 : distanceKm <= 5 ? 3400 : 3800;
    const extra = totalStops > 1 ? (totalStops - 1) * 800 : Array.from(hubMap.values())[0].items >= 3 ? 1000 : 0;
    envoyPayPaise = base + extra;
  } else if (assignedFleet === 'ELECTRO_VAN') {
    deliveryFeePaise = itemsMrpTotal >= 15000 ? 0 : 19900;
    envoyPayPaise = 14000 + Math.round(distanceKm * 1200);
  } else {
    deliveryFeePaise = 149900;
    envoyPayPaise = 110000 + Math.round(distanceKm * 1800);
  }

  const grandTotalPaise = mrpPaise + deliveryFeePaise;
  const pgCostPaise = Math.round(grandTotalPaise * 0.015) + 200;
  return {
    orderId, assignedFleet, totalWeightKg: Number(totalWeightKg.toFixed(1)), totalStops,
    vipPassApplied: deliveryFeePaise === 0, itemsMrpTotal,
    deliveryFee: toRupees(deliveryFeePaise), customerGrandTotal: toRupees(grandTotalPaise),
    partnerShareTotal: toRupees(sharePaise), envoyApexTotal: toRupees(envoyPayPaise),
    vallanceNetProfit: toRupees(sharePaise + deliveryFeePaise - (envoyPayPaise + pgCostPaise)),
  };
}
