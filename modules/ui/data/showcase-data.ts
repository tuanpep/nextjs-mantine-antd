export const showcaseAsOf = "2026-11-22";

export type ProjectStatus = "active" | "planned" | "completed";
export type ProjectVisibility = "team" | "private";
export type SalesChannel = "direct" | "organic" | "referral" | "other";

export type ProjectRecord = {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  updated: string;
};

export type ProjectSettings = ProjectRecord & {
  email: string;
  description: string;
  visibility: ProjectVisibility;
  updates: boolean;
};

/** Client projects for the Lumen Studio queue. Order is the queue order. */
export const projects: ProjectRecord[] = [
  {
    id: "PRJ-01",
    name: "Website refresh",
    owner: "Amelia Carter",
    status: "active",
    updated: "2026-11-21",
  },
  {
    id: "PRJ-02",
    name: "Customer portal",
    owner: "Daniel Kim",
    status: "active",
    updated: "2026-11-20",
  },
  {
    id: "PRJ-03",
    name: "Brand guidelines",
    owner: "Sofia Patel",
    status: "completed",
    updated: "2026-11-12",
  },
  {
    id: "PRJ-04",
    name: "Mobile onboarding",
    owner: "Noah Williams",
    status: "planned",
    updated: "2026-11-18",
  },
  {
    id: "PRJ-05",
    name: "Analytics dashboard",
    owner: "Mia Chen",
    status: "active",
    updated: "2026-11-19",
  },
  {
    id: "PRJ-06",
    name: "Support center",
    owner: "Liam Garcia",
    status: "completed",
    updated: "2026-11-04",
  },
  {
    id: "PRJ-07",
    name: "Partner directory",
    owner: "Olivia Martin",
    status: "planned",
    updated: "2026-11-17",
  },
  {
    id: "PRJ-08",
    name: "Billing experience",
    owner: "Ethan Brown",
    status: "active",
    updated: "2026-11-22",
  },
  {
    id: "PRJ-09",
    name: "Research library",
    owner: "Ava Robinson",
    status: "completed",
    updated: "2026-10-30",
  },
  {
    id: "PRJ-10",
    name: "Team workspace",
    owner: "Lucas Nguyen",
    status: "planned",
    updated: "2026-11-15",
  },
  {
    id: "PRJ-11",
    name: "Accessibility audit",
    owner: "Isabella Davis",
    status: "active",
    updated: "2026-11-16",
  },
  {
    id: "PRJ-12",
    name: "Release notes",
    owner: "James Wilson",
    status: "completed",
    updated: "2026-11-08",
  },
];

/** Saved settings for the project opened from the queue. */
export const projectSettings: ProjectSettings = {
  ...projects[0],
  email: "amelia.carter@lumen.example",
  description:
    "Rebuild the marketing site, replace the navigation, and prepare the launch checklist.",
  visibility: "team",
  updates: true,
};

type SalesBucket = { orders: number; revenue: number };

export type SalesPeriod = {
  customers: number;
  conversion: number;
  buckets: SalesBucket[];
  traffic: Record<SalesChannel, number>;
};

/**
 * Daily (7) and weekly (30) rollups for the studio store.
 * Bucket order counts and revenue are the source for the analytics page.
 */
export const salesPeriods: Record<"7" | "30", SalesPeriod> = {
  "7": {
    customers: 96,
    conversion: 3.8,
    buckets: [
      { orders: 12, revenue: 980 },
      { orders: 18, revenue: 1460 },
      { orders: 15, revenue: 1210 },
      { orders: 24, revenue: 1980 },
      { orders: 21, revenue: 1740 },
      { orders: 32, revenue: 2860 },
      { orders: 26, revenue: 2250 },
    ],
    traffic: { direct: 42, organic: 31, referral: 17, other: 10 },
  },
  "30": {
    customers: 361,
    conversion: 3.5,
    buckets: [
      { orders: 67, revenue: 5661 },
      { orders: 74, revenue: 6253 },
      { orders: 72, revenue: 6084 },
      { orders: 81, revenue: 6844 },
      { orders: 92, revenue: 7774 },
      { orders: 98, revenue: 8281 },
      { orders: 88, revenue: 7423 },
    ],
    traffic: { direct: 35, organic: 34, referral: 20, other: 11 },
  },
};

export type StoreOrder = {
  id: string;
  placedOn: string;
  customer: string;
  amount: number;
  channel: SalesChannel;
};

/** Individual orders behind the recent-orders table. */
export const storeOrders: StoreOrder[] = [
  {
    id: "10482",
    placedOn: "2026-11-22",
    customer: "Northwind Goods",
    amount: 860,
    channel: "direct",
  },
  {
    id: "10481",
    placedOn: "2026-11-22",
    customer: "Harbor & Co",
    amount: 240,
    channel: "organic",
  },
  {
    id: "10476",
    placedOn: "2026-11-21",
    customer: "Fieldnote",
    amount: 1280,
    channel: "referral",
  },
  {
    id: "10455",
    placedOn: "2026-11-18",
    customer: "Kite Supply",
    amount: 420,
    channel: "direct",
  },
  {
    id: "10402",
    placedOn: "2026-11-02",
    customer: "Paper Route",
    amount: 640,
    channel: "other",
  },
  {
    id: "10388",
    placedOn: "2026-10-28",
    customer: "Elm Street Books",
    amount: 310,
    channel: "organic",
  },
];

export function salesSummary(period: SalesPeriod) {
  return {
    revenue: period.buckets.reduce((sum, bucket) => sum + bucket.revenue, 0),
    orders: period.buckets.reduce((sum, bucket) => sum + bucket.orders, 0),
    customers: period.customers,
    conversion: period.conversion,
    activity: period.buckets.map((bucket) => bucket.orders),
    traffic: period.traffic,
  };
}

function shiftDate(isoDate: string, days: number) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function ordersInPeriod(days: 7 | 30) {
  const start = shiftDate(showcaseAsOf, -(days - 1));
  return storeOrders
    .filter(
      (order) => order.placedOn >= start && order.placedOn <= showcaseAsOf,
    )
    .sort(
      (left, right) =>
        right.placedOn.localeCompare(left.placedOn) ||
        right.id.localeCompare(left.id),
    );
}
