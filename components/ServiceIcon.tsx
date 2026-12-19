import {
  Banknote,
  Building2,
  Clock,
  CloudRain,
  DoorOpen,
  Flame,
  Home,
  KeyRound,
  LandPlot,
  MapPinned,
  PackageOpen,
  ShieldAlert,
  Sparkles,
  Split,
  Truck,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_META: Record<string, { group: string; short: string; icon: LucideIcon }> = {
  "sell-my-house-fast-nj": { group: "Sell fast", short: "The fastest path to a clean, as-is cash closing in New Jersey.", icon: Clock },
  "we-buy-houses-nj": { group: "Sell fast", short: "Direct purchases of NJ houses in any condition, with no agent involved.", icon: Home },
  "cash-home-buyers-nj": { group: "Sell fast", short: "What local cash buyers do, how offers work, and how to vet one.", icon: Banknote },
  "sell-house-as-is-nj": { group: "Sell fast", short: "Sell without repairs, cleaning, staging, or inspection negotiations.", icon: Wrench },
  "sell-house-for-cash-nj": { group: "Sell fast", short: "Turn your New Jersey equity into cash at closing without listing.", icon: Wallet },
  "sell-inherited-house-nj": { group: "Life situations", short: "Sell an inherited or estate property with probate and multiple heirs.", icon: KeyRound },
  "stop-foreclosure-nj": { group: "Life situations", short: "Understand your options before a New Jersey sheriff sale.", icon: ShieldAlert },
  "sell-house-during-divorce-nj": { group: "Life situations", short: "Sell the marital home and split proceeds without a listing.", icon: Split },
  "sell-house-without-realtor-nj": { group: "Sell fast", short: "Compare FSBO, flat-fee MLS, and a direct cash sale in NJ.", icon: DoorOpen },
  "sell-condo-nj": { group: "Property types", short: "Sell a condo or townhome with HOA dues or special assessments.", icon: Building2 },
  "sell-apartment-building-nj": { group: "Property types", short: "Sell duplexes, 2-4 unit homes, and apartment buildings as-is.", icon: Building2 },
  "sell-rental-property-nj": { group: "Property types", short: "Exit a rental with tenants, leases, and security deposits in place.", icon: Users },
  "sell-hoarder-house-nj": { group: "Property types", short: "Sell a cluttered or hoarder house without cleaning it out.", icon: PackageOpen },
  "sell-fire-damaged-house-nj": { group: "Property types", short: "Sell a fire-damaged house as-is while your claim is sorted out.", icon: Flame },
  "sell-flood-damaged-house-nj": { group: "Property types", short: "Sell a flooded or mold-damaged house without repairs.", icon: CloudRain },
  "sell-vacant-house-nj": { group: "Property types", short: "Sell an empty house from out of state or after a move.", icon: MapPinned },
  "sell-vacant-land-nj": { group: "Property types", short: "Sell an undeveloped or buildable New Jersey lot.", icon: LandPlot },
  "sell-mobile-home-nj": { group: "Property types", short: "Sell a manufactured home on owned land or in a park.", icon: Truck },
};

export function ServiceIcon({ slug, className = "h-5 w-5" }: { slug: string; className?: string }) {
  const Icon = SERVICE_META[slug]?.icon || Sparkles;
  return <Icon className={className} aria-hidden />;
}
