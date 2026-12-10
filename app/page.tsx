"use client";

import { useEffect, useRef, useState } from "react";
import { areaFees, extras, products, splitAC, windowAC, type FeeItem } from "./pricing-data";

const money = (value: number) => `NT$ ${value.toLocaleString("zh-TW")}`;

// Apple SF-Symbols 風格極簡向量圖標系統
const TvIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="13" rx="2.5" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </svg>
);

const FridgeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2.5" />
    <line x1="4" y1="9" x2="20" y2="9" />
    <line x1="8" y1="5" x2="8" y2="7" />
    <line x1="8" y1="12" x2="8" y2="15" />
  </svg>
);

const WasherIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2.5" />
    <circle cx="12" cy="13" r="5" />
    <path d="M12 15a2 2 0 1 0 0-4" />
    <circle cx="7" cy="5.5" r="0.8" fill="currentColor" />
    <circle cx="10" cy="5.5" r="0.8" fill="currentColor" />
  </svg>
);

const AcIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="8" rx="2" />
    <line x1="6" y1="9" x2="10" y2="9" />
    <path d="M6 16c1.5 2 3.5 2 5 0s3.5-2 5 0" />
    <path d="M7 19c1.5 2 3.5 2 5 0s3.5-2 5 0" />
  </svg>
);

const KitchenIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2v5" />
    <path d="M7 7h10a3 3 0 0 1 3 3v2a8 8 0 0 1-16 0v-2a3 3 0 0 1 3-3Z" />
    <path d="M8 18v3" />
    <path d="M16 18v3" />
  </svg>
);

const AudioIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="2" width="14" height="20" rx="3" />
    <circle cx="12" cy="7" r="2" />
    <circle cx="12" cy="15" r="3.5" />
    <circle cx="12" cy="15" r="1.2" fill="currentColor" />
  </svg>
);

const AllIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const TagCheckIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
    <path d="m9 14 2 2 4-4" />
  </svg>
);

const RecycleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
    <path d="M11 19h8.2a1.8 1.8 0 0 0 1.58-.88 1.78 1.78 0 0 0 .02-1.79l-2.7-4.66" />
    <path d="m14 4-2.8 4.7" />
    <path d="m9.7 7.7 2.4-4a1.8 1.8 0 0 1 3.1 0l3.8 6.4" />
    <path d="m4.5 13 2.5 6-3.5 1" />
  </svg>
);

const StairsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 20h-4v-4h-4v-4H8V8H4V4" />
    <path d="M4 20h16" />
  </svg>
);

const ShieldCheckIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export type MainCategory = "全部" | "電視" | "冰箱" | "洗衣" | "冷氣" | "廚電";

const mainCategoryFilters: Array<{ id: MainCategory; label: string; Icon: React.ComponentType<{ className?: string }> }> = [
  { id: "全部", label: "全部項目", Icon: AllIcon },
  { id: "電視", label: "電視與壁掛", Icon: TvIcon },
  { id: "冰箱", label: "冰箱與冷凍", Icon: FridgeIcon },
  { id: "洗衣", label: "洗衣與乾衣", Icon: WasherIcon },
  { id: "冷氣", label: "冷氣與施工", Icon: AcIcon },
  { id: "廚電", label: "生活與廚房", Icon: KitchenIcon },
];

const getItemMainCategory = (item: FeeItem): MainCategory => {
  if (item.category === "電視" || item.category === "電視壁掛" || item.category === "電視安裝" || item.category === "影音") return "電視";
  if (item.category === "冰箱" || item.id === "fridge-door" || item.id === "door") return "冰箱";
  if (item.category === "洗衣" || item.id === "washer-stack") return "洗衣";
  if (item.category === "分離式冷氣" || item.category === "窗型冷氣" || item.category === "冷氣共用") return "冷氣";
  if (item.category === "小型家電") return "廚電";
  return "全部";
};

const getItemSubBadge = (item: FeeItem): { text: string; type: string } => {
  if (item.id.startsWith("tv-own-")) return { text: "自備架安裝", type: "mount" };
  if (item.id.startsWith("tv-kit-")) return { text: "含架安裝", type: "mount" };
  if (item.id === "tv-existing" || item.id === "tv-special-wall") return { text: "特殊施工", type: "special" };
  if (item.category === "電視安裝") return { text: "線材天線", type: "part" };
  if (item.category === "影音") return { text: "劇院音響", type: "audio" };
  if (item.category === "電視") return { text: "基本運送", type: "delivery" };

  if (item.id === "fridge-door" || item.id === "door") return { text: "拆門過窗", type: "special" };
  if (item.category === "冰箱") return { text: "基本運送", type: "delivery" };

  if (item.id === "washer-stack") return { text: "乾衣堆疊", type: "special" };
  if (item.id === "tower") return { text: "運送＋安裝", type: "install" };
  if (item.category === "洗衣") return { text: "基本運送", type: "delivery" };

  if (item.category === "分離式冷氣" && item.price && item.price >= 3000 && !item.id.startsWith("pipe") && !item.id.startsWith("duct") && !item.id.startsWith("ac-remove")) return { text: "基本安裝", type: "install" };
  if (item.category === "窗型冷氣" && item.price && item.price >= 800 && !item.id.startsWith("window-") && item.id !== "mobile") return { text: "基本安裝", type: "install" };
  if (item.id.includes("recycle")) return { text: "拆機回收(免費)", type: "install" };
  if (item.id.startsWith("ac-remove") || item.id.startsWith("window-remove")) return { text: "自留拆機", type: "special" };
  if (item.id.startsWith("pipe") || item.id === "flush") return { text: "銅管延長", type: "pipe" };
  if (item.id.startsWith("duct")) return { text: "管槽配件", type: "pipe" };
  if (item.id.startsWith("hole")) return { text: "洗孔工程", type: "hole" };
  if (item.id.startsWith("galv-") || item.id.startsWith("steel-") || item.id === "floor-rack") return { text: "室外機支架", type: "bracket" };
  if (item.id.startsWith("wire") || item.id === "socket" || item.id === "plug" || item.id === "box" || item.id === "panel" || item.id === "breaker") return { text: "水電配線", type: "electric" };
  if (item.id.startsWith("pump-") || item.id === "drain") return { text: "排水設備", type: "drain" };
  if (item.id.startsWith("awning-")) return { text: "遮雨棚", type: "part" };
  if (item.id.startsWith("iron-") || item.id === "steel-window") return { text: "剪窗工程", type: "special" };
  if (item.id.startsWith("window-")) return { text: "窗型加項", type: "part" };
  if (item.category === "冷氣共用" || item.category === "分離式冷氣" || item.category === "窗型冷氣") return { text: "冷氣施工", type: "install" };

  return { text: "運送定位", type: "delivery" };
};

const wallGroup = (item: FeeItem) => item.id.startsWith("tv-own-") ? "own"
  : item.id.startsWith("tv-kit-") ? "kit"
  : item.id === "tv-existing" || item.id === "tv-special-wall" ? "other"
  : null;

const wallGroupLabel = (group: ReturnType<typeof wallGroup>) => group === "own" ? "自備架"
  : group === "kit" ? "含架安裝"
  : group === "other" ? "特殊施工"
  : null;

const areaGroups = Object.entries(areaFees).map(([fee, info]) => ({
  fee: info.price,
  label: info.price === 0 ? "免跨區費（高雄市區）" : info.price === null ? "跨區費另議" : `跨區費 +${money(info.price)}`,
  options: fee === "0"
    ? [{ value: `0:${info.places}`, fee: info.price, place: info.places }]
    : info.places.split("、").map((place) => ({
        value: `${fee}:${place}`,
        fee: info.price,
        place,
      })),
}));

const areaOptions = areaGroups.flatMap((group) => group.options);

type ProductCategory = "電視" | "冰箱" | "洗衣機" | "冷氣" | "小家電" | "影音";
const productCategories: Array<{ id: ProductCategory; hint: string; Icon: React.ComponentType<{ className?: string }> }> = [
  { id: "電視", hint: "液晶電視", Icon: TvIcon },
  { id: "冰箱", hint: "單雙門／對開", Icon: FridgeIcon },
  { id: "洗衣機", hint: "直立／滾筒", Icon: WasherIcon },
  { id: "冷氣", hint: "分離／窗型", Icon: AcIcon },
  { id: "小家電", hint: "廚電／生活", Icon: KitchenIcon },
  { id: "影音", hint: "劇院／音響", Icon: AudioIcon },
];

const preferredExtrasByCategory: Record<ProductCategory | "split" | "window", string[]> = {
  電視: ["tv-own-fixed59", "tv-existing", "tv-kit-fixed55", "tv-own-tilt59", "cable", "door"],
  影音: ["tv-own-fixed59", "tv-existing", "cable", "door"],
  冰箱: ["fridge-door", "door"],
  洗衣機: ["washer-stack", "door"],
  小家電: ["door"],
  冷氣: ["ac-remove-recycle", "ac-remove11", "pipe23", "duct80", "hole25", "galv-small", "socket"],
  split: ["ac-remove-recycle", "ac-remove11", "pipe23", "duct80", "hole25", "galv-small", "socket"],
  window: ["window-remove-recycle", "window-remove-self", "window-frame", "window-hang", "window-cover", "socket", "awning-small", "iron-hollow"],
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<"calculator" | "fees" | "notes">("calculator");
  const [mode, setMode] = useState<"appliance" | "split" | "window">("appliance");
  const [productCategory, setProductCategory] = useState<ProductCategory>("電視");
  const [productId, setProductId] = useState(products[0].id);
  const [quantity, setQuantity] = useState(1);
  const [isOver10k, setIsOver10k] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [over10kMap, setOver10kMap] = useState<Record<string, boolean>>({});
  const [area, setArea] = useState(areaOptions[0].value);
  const [noElevator, setNoElevator] = useState(false);
  const [floor, setFloor] = useState(3);
  const [showAllExtras, setShowAllExtras] = useState(false);
  const [extrasExpanded, setExtrasExpanded] = useState(false);
  const [selectedExtras, setSelectedExtras] = useState<Record<string, number>>({});
  const [globalQuery, setGlobalQuery] = useState("");
  const [feeQuery, setFeeQuery] = useState("");
  const [feeFilter, setFeeFilter] = useState<MainCategory>("全部");
  const [showAllFees, setShowAllFees] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [openStep, setOpenStep] = useState<"product" | "delivery" | "extras">("product");
  const [toastState, setToastState] = useState<{ message: string; kind: "table" | "undo" } | null>(null);
  const [undoSnapshot, setUndoSnapshot] = useState<{
    cart: Record<string, number>;
    over10kMap: Record<string, boolean>;
    area: string;
    noElevator: boolean;
    floor: number;
    selectedExtras: Record<string, number>;
  } | null>(null);
  const [isEstimateVisible, setIsEstimateVisible] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const currentList = productCategory === "電視" ? products.filter((item) => item.category === "電視")
    : productCategory === "冰箱" ? products.filter((item) => item.category === "冰箱")
    : productCategory === "洗衣機" ? products.filter((item) => item.category === "洗衣")
    : productCategory === "小家電" ? products.filter((item) => item.category === "小型家電")
    : productCategory === "影音" ? products.filter((item) => item.category === "影音")
    : [...splitAC, ...windowAC];
  const current = currentList.find((item) => item.id === productId) ?? currentList[0];

  const switchCategory = (next: ProductCategory) => {
    const list = next === "電視" ? products.filter((item) => item.category === "電視")
      : next === "冰箱" ? products.filter((item) => item.category === "冰箱")
      : next === "洗衣機" ? products.filter((item) => item.category === "洗衣")
      : next === "小家電" ? products.filter((item) => item.category === "小型家電")
      : next === "影音" ? products.filter((item) => item.category === "影音")
      : [...splitAC, ...windowAC];
    setProductCategory(next);
    setMode(next === "冷氣" ? "split" : "appliance");
    setProductId(list[0].id);
  };

  const selectProduct = (id: string) => {
    setProductId(id);
    if (splitAC.some((item) => item.id === id)) setMode("split");
    else if (windowAC.some((item) => item.id === id)) setMode("window");
    else setMode("appliance");
  };

  const extraTotal = Object.entries(selectedExtras).reduce((sum, [id, qty]) => {
    const fee = extras.find((item) => item.id === id);
    return sum + (fee?.price ?? 0) * qty;
  }, 0);

  const orderableItems = [...products, ...splitAC, ...windowAC];
  const cartRows = Object.entries(cart)
    .map(([id, qty]) => ({
      item: orderableItems.find((entry) => entry.id === id),
      qty,
      isOver10k: over10kMap[id] ?? false,
    }))
    .filter((row): row is { item: FeeItem; qty: number; isOver10k: boolean } => Boolean(row.item));

  const cartHasSplit = cartRows.some((row) => splitAC.some((item) => item.id === row.item.id));
  const cartHasWindow = cartRows.some((row) => windowAC.some((item) => item.id === row.item.id));
  const cartHasTV = cartRows.some((row) => row.item.category === "電視" || row.item.category === "影音");
  const cartHasNonTVAppliance = cartRows.some((row) => row.item.category === "冰箱" || row.item.category === "洗衣" || row.item.category === "小型家電");

  const extraCategories = new Set<string>();
  if (productCategory === "電視" || productCategory === "影音" || cartHasTV) {
    ["一般加項", "電視壁掛", "電視安裝"].forEach((value) => extraCategories.add(value));
  }
  if ((productCategory !== "冷氣" && productCategory !== "電視" && productCategory !== "影音") || cartHasNonTVAppliance) {
    extraCategories.add("一般加項");
  }
  if (mode === "split" || cartHasSplit) ["分離式冷氣", "冷氣共用"].forEach((value) => extraCategories.add(value));
  if (mode === "window" || cartHasWindow) ["窗型冷氣", "冷氣共用"].forEach((value) => extraCategories.add(value));
  const relevantExtras = extras.filter((item) => extraCategories.has(item.category));
  const preferredIds = Array.from(new Set([
    ...Object.keys(selectedExtras),
    ...(mode === "split" ? preferredExtrasByCategory.split : mode === "window" ? preferredExtrasByCategory.window : preferredExtrasByCategory[productCategory]),
    ...(cartHasTV ? preferredExtrasByCategory["電視"] : []),
    ...(cartHasSplit ? preferredExtrasByCategory.split : []),
    ...(cartHasWindow ? preferredExtrasByCategory.window : []),
  ]));
  const sortedExtras = [...relevantExtras].sort((a, b) => {
    const aIndex = preferredIds.indexOf(a.id);
    const bIndex = preferredIds.indexOf(b.id);
    return (aIndex < 0 ? 999 : aIndex) - (bIndex < 0 ? 999 : bIndex);
  });
  const availableExtras = showAllExtras ? sortedExtras : sortedExtras.slice(0, 6);

  // 滿萬免基本運送安裝費之計算
  const originalBaseTotal = cartRows.reduce((sum, row) => sum + (row.item.price ?? 0) * row.qty, 0);
  const baseTotal = cartRows.reduce((sum, row) => sum + (row.isOver10k ? 0 : (row.item.price ?? 0)) * row.qty, 0);
  const discountTotal = originalBaseTotal - baseTotal;

  const selectedArea = areaOptions.find((option) => option.value === area) ?? areaOptions[0];
  const areaTotal = cartRows.length ? (selectedArea.fee ?? 0) : 0;
  const stairUnits = noElevator ? Math.max(0, floor - 2) : 0;
  const stairTotal = cartRows.reduce(
    (sum, row) => sum + (row.item.stairRate ?? 0) * stairUnits * row.qty,
    0,
  );
  const total = baseTotal + areaTotal + stairTotal + extraTotal;

  const allFees = [...products, ...splitAC, ...windowAC, ...extras];
  const getCategoryCount = (catId: MainCategory) => {
    if (catId === "全部") return allFees.length;
    return allFees.filter((item) => getItemMainCategory(item) === catId).length;
  };

  const filteredFees = allFees.filter((item) => {
    const mainCat = getItemMainCategory(item);
    const matchCategory = feeFilter === "全部" || mainCat === feeFilter;
    const haystack = `${item.category}${item.name}${item.note ?? ""}`.toLowerCase();
    return matchCategory && haystack.includes(feeQuery.toLowerCase());
  });
  const feeLimit = showAllFees || feeQuery || feeFilter !== "全部" ? filteredFees.length : 12;

  const normalizedGlobalQuery = globalQuery.trim().toLowerCase();
  const globalResults = normalizedGlobalQuery ? [
    ...orderableItems.map((item) => ({
      kind: "商品" as const,
      id: item.id,
      title: item.name,
      meta: item.category,
      price: item.price,
      value: item.id,
      searchText: `${item.category}${item.name}${item.note ?? ""}`.toLowerCase(),
    })),
    ...areaOptions.map((option) => ({
      kind: "地區" as const,
      id: `area-${option.value}`,
      title: option.place,
      meta: "跨區配送",
      price: option.fee,
      value: option.value,
      searchText: `${option.place}跨區配送`.toLowerCase(),
    })),
    ...extras.map((item) => ({
      kind: "施工" as const,
      id: `extra-${item.id}`,
      title: item.name,
      meta: item.category,
      price: item.price,
      value: item.id,
      isNew: item.isNew,
      searchText: `${item.category}${item.name}${item.note ?? ""}`.toLowerCase(),
    })),
  ].filter((result) => result.searchText.includes(normalizedGlobalQuery)).slice(0, 8) : [];

  const setExtra = (id: string, value: number) => {
    setSelectedExtras((prev) => {
      const next = { ...prev };
      if (value <= 0) delete next[id];
      else next[id] = value;
      return next;
    });
  };

  const addToCart = () => {
    setCart((prev) => ({ ...prev, [current.id]: (prev[current.id] ?? 0) + quantity }));
    setOver10kMap((prev) => ({ ...prev, [current.id]: isOver10k }));
    setQuantity(1);
    setOpenStep("delivery");
  };

  const addQuickItem = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setOver10kMap((prev) => ({ ...prev, [id]: prev[id] ?? true }));
    setOpenStep("delivery");
  };

  const toggleItemOver10k = (id: string) => {
    setOver10kMap((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));
  };

  const goToCalculator = () => {
    window.setTimeout(() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const applyGlobalResult = (result: (typeof globalResults)[number]) => {
    if (result.kind === "商品") {
      const item = orderableItems.find((entry) => entry.id === result.value);
      if (!item) return;
      const nextCategory: ProductCategory = item.category === "電視" ? "電視"
        : item.category === "冰箱" ? "冰箱"
        : item.category === "洗衣" ? "洗衣機"
        : item.category === "小型家電" ? "小家電"
        : item.category === "影音" ? "影音"
        : "冷氣";
      setProductCategory(nextCategory);
      selectProduct(item.id);
      addQuickItem(item.id);
    } else if (result.kind === "地區") {
      setArea(result.value);
    } else {
      setExtrasExpanded(true);
      setShowAllExtras(true);
      setExtra(result.value, 1);
    }
    setGlobalQuery("");
    goToCalculator();
  };

  const setCartQuantity = (id: string, value: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (value <= 0) delete next[id];
      else next[id] = value;
      return next;
    });
  };

  const selectedExtraRows = Object.entries(selectedExtras)
    .map(([id, qty]) => ({ item: extras.find((fee) => fee.id === id), qty }))
    .filter((row): row is { item: FeeItem; qty: number } => Boolean(row.item));
  const hasQuoteItems = selectedArea.fee === null || selectedExtraRows.some((row) => row.item.price === null);
  const hasEstimateItems = cartRows.length > 0 || selectedExtraRows.length > 0;

  const getQuoteText = () => {
    const lines = [
      "📋【五甲店 · 家電配送安裝試算明細】",
      `📍 配送地點：${selectedArea.place}`,
      `🏢 搬運方式：${noElevator ? `無電梯 ${floor} 樓` : "有電梯（免樓層費）"}`,
      "─────────────────",
      ...cartRows.map(({ item, qty, isOver10k: item10k }) => `▫️ 商品：${item.name} × ${qty} → ${item10k ? "NT$ 0 (單機滿萬·免基本費)" : money((item.price ?? 0) * qty)}`),
      ...(cartRows.length ? [
        `▫️ 跨區費：${selectedArea.fee === null ? "另議" : money(areaTotal)}（同址一次）`,
        ...(stairTotal > 0 ? [`▫️ 樓層搬運費：${money(stairTotal)}`] : []),
      ] : []),
      ...selectedExtraRows.map(({ item, qty }) => `▫️ 加項：${item.name} × ${qty} → ${item.price === null ? "另議" : money(item.price * qty)}`),
      "─────────────────",
      `💰 ${hasQuoteItems ? "已知費用合計" : "預估合計"}：${money(total)}`,
      ...(discountTotal > 0 ? [`🎉 已享滿萬免運折抵：${money(discountTotal)}`] : []),
      ...(hasQuoteItems ? ["⚠️ 提醒：另議項目未計入合計，依現場評估為準"] : []),
      "",
      "※ 本試算結果供參考，實際收費以門市合約與現場施工為準。",
    ];
    return lines.join("\n");
  };

  const copyEstimate = async () => {
    const text = getQuoteText();
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2200);
  };

  const shareToLine = () => {
    if (!hasEstimateItems) return;
    const text = getQuoteText();
    const lineUrl = `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
    window.open(lineUrl, "_blank");
  };

  const showTimedToast = (message: string, kind: "table" | "undo", duration = 2500) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToastState({ message, kind });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState(null);
      if (kind === "undo") setUndoSnapshot(null);
    }, duration);
  };

  const handleAddFromTable = (item: FeeItem) => {
    if (products.some((p) => p.id === item.id) || splitAC.some((p) => p.id === item.id) || windowAC.some((p) => p.id === item.id)) {
      addQuickItem(item.id);
      showTimedToast(`已將「${item.name}」加入清單`, "table");
    } else {
      setExtra(item.id, (selectedExtras[item.id] ?? 0) + 1);
      showTimedToast(`已將「${item.name}」加入施工加項`, "table");
    }
  };

  const handleClearCart = () => {
    if (!hasEstimateItems) return;
    setUndoSnapshot({ cart, over10kMap, area, noElevator, floor, selectedExtras });
    setCart({});
    setOver10kMap({});
    setQuantity(1);
    setArea(areaOptions[0].value);
    setNoElevator(false);
    setFloor(3);
    setSelectedExtras({});
    setCopyStatus("idle");
    showTimedToast("已清空清單", "undo", 3000);
  };

  const handleUndoClear = () => {
    if (!undoSnapshot) return;
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setCart(undoSnapshot.cart);
    setOver10kMap(undoSnapshot.over10kMap);
    setArea(undoSnapshot.area);
    setNoElevator(undoSnapshot.noElevator);
    setFloor(undoSnapshot.floor);
    setSelectedExtras(undoSnapshot.selectedExtras);
    setUndoSnapshot(null);
    setToastState(null);
  };

  useEffect(() => {
    if (activeTab !== "calculator" || !hasEstimateItems) {
      setIsEstimateVisible(false);
      return;
    }
    const target = document.getElementById("estimate");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsEstimateVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [activeTab, hasEstimateItems]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <main>
      {toastState && (
        <div className="toast-pill" role="status" aria-live="polite">
          <span>{toastState.message}</span>
          {toastState.kind === "table" ? (
            <button type="button" className="toast-btn" onClick={() => { setActiveTab("calculator"); setToastState(null); }}>查看明細 →</button>
          ) : (
            <button type="button" className="toast-action-btn" onClick={handleUndoClear}>復原</button>
          )}
        </div>
      )}
      <header className="site-header">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); setActiveTab("calculator"); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="回到首頁試算">
          <div className="brand-icon-squircle" aria-label="WG 標誌">
            <span className="wg-logo-text">WG</span>
          </div>
          <span>家電配送安裝費試算</span>
        </a>
        <nav aria-label="主要導覽">
          <button type="button" className={activeTab === "calculator" ? "nav-btn active" : "nav-btn"} onClick={() => { setActiveTab("calculator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>費用試算</button>
          <button type="button" className={activeTab === "fees" ? "nav-btn active" : "nav-btn"} onClick={() => { setActiveTab("fees"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>完整價目</button>
          <button type="button" className={activeTab === "notes" ? "nav-btn active" : "nav-btn"} onClick={() => { setActiveTab("notes"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>計費說明</button>
        </nav>
      </header>

      {/* 行動版視圖切換（桌機用 header nav，手機版 nav 被隱藏，改用這個） */}
      <div className="view-switcher-bar">
        <div className="view-switcher" role="tablist" aria-label="頁面切換">
          <button type="button" role="tab" aria-selected={activeTab === "calculator"} className={activeTab === "calculator" ? "view-tab active" : "view-tab"} onClick={() => { setActiveTab("calculator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>費用試算</button>
          <button type="button" role="tab" aria-selected={activeTab === "fees"} className={activeTab === "fees" ? "view-tab active" : "view-tab"} onClick={() => { setActiveTab("fees"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>完整價目</button>
          <button type="button" role="tab" aria-selected={activeTab === "notes"} className={activeTab === "notes" ? "view-tab active" : "view-tab"} onClick={() => { setActiveTab("notes"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>計費說明</button>
        </div>
      </div>

      {/* 視圖 1: 費用試算 (核心試算器) */}
      {activeTab === "calculator" && (
        <section className="calculator-section hero-app-section" id="calculator">
          <div className="section-heading">
            <p className="eyebrow"><span /> 五甲店 · 2026 收費標準</p>
            <h2>家電配送安裝費用試算</h2>

            <div className="universal-search-wrap">
              <label className="universal-search">
                <span aria-hidden="true">⌕</span>
                <input
                  value={globalQuery}
                  onChange={(event) => setGlobalQuery(event.target.value)}
                  placeholder="快速搜尋商品型號、配送鄉鎮或施工項目…"
                  aria-label="快速搜尋"
                  aria-expanded={globalResults.length > 0}
                  aria-controls="universal-results"
                  aria-autocomplete="list"
                  role="combobox"
                  autoComplete="off"
                />
                {globalQuery && <button type="button" onClick={() => setGlobalQuery("")} aria-label="清除搜尋">×</button>}
              </label>
              {globalQuery && (
                <div className="universal-results" id="universal-results" role="listbox" aria-label="萬用搜尋結果">
                  {globalResults.length > 0 ? globalResults.map((result) => (
                    <button key={`${result.kind}-${result.id}`} type="button" onClick={() => applyGlobalResult(result)} role="option" aria-selected="false">
                      <span className={`result-kind kind-${result.kind}`}>{result.kind}</span>
                      <span className="result-copy"><b>{result.title}{"isNew" in result && result.isNew && <span className="new-tag">NEW</span>}</b><small>{result.meta}</small></span>
                      <span className="result-price">{result.price === null ? "另議" : money(result.price)}</span>
                      <span className="result-action">{result.kind === "商品" ? "＋加入清單" : result.kind === "地區" ? "帶入地點" : "選取加項"} →</span>
                    </button>
                  )) : <p>查無相符項目，可嘗試搜尋「冰箱」、「楠梓」或「壁掛」。</p>}
                </div>
              )}
              <div className="search-shortcuts" aria-label="常用搜尋">
                <span>快速篩選：</span>
                {["冰箱", "分離式", "電視", "洗衣機", "楠梓", "壁掛"].map((word) => (
                  <button key={word} type="button" onClick={() => setGlobalQuery(word)}>{word}</button>
                ))}
              </div>
            </div>
          </div>

          {/* 分類 Segmented Tabs (含 Apple 質感圖標) */}
          <div className="category-tabs" role="tablist" aria-label="商品分類">
            {productCategories.map((category) => {
              const IconComponent = category.Icon;
              return (
                <button
                  key={category.id}
                  className={productCategory === category.id ? "category-tab active" : "category-tab"}
                  onClick={() => switchCategory(category.id)}
                  role="tab"
                  aria-selected={productCategory === category.id}
                >
                  <div className="tab-icon-wrap">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span>{category.id}</span>
                  <small>{category.hint}</small>
                </button>
              );
            })}
          </div>

          <div className="calculator-grid">
            <div className="calculator-form">
              {/* Step 01 */}
              <div className={`step-block ${openStep === "product" ? "is-open" : "is-collapsed"}`}>
                <button type="button" className={`step-title step-header ${cartRows.length > 0 ? "completed" : ""}`} onClick={() => setOpenStep("product")} aria-expanded={openStep === "product"}>
                  <b>{cartRows.length > 0 ? "✓" : "01"}</b>
                  <div>
                    <h3>選擇商品</h3>
                    <p>{cartRows.length ? `已加入 ${cartRows.reduce((sum, row) => sum + row.qty, 0)} 件` : "選規格"}</p>
                  </div>
                  <span className="step-action">{openStep === "product" ? "進行中" : "修改"}</span>
                </button>

                {openStep === "product" && <div className="step-content">
                <div className="spec-chips-wrap">
                  <span className="spec-chips-label">{productCategory}規格：</span>
                  <div className="spec-chips">
                    {currentList.map((item) => (
                      <button
                        key={`chip-${item.id}`}
                        type="button"
                        className={productId === item.id ? "spec-chip active" : "spec-chip"}
                        onClick={() => selectProduct(item.id)}
                      >
                        {item.name.replace(/^1 對 1｜/, "")} ｜ {item.price !== null ? money(item.price) : "另議"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field-grid add-grid">
                  {currentList.length > 10 && (
                    <label className="field">
                      <span>{productCategory}完整型號規格</span>
                      <select value={productId} onChange={(e) => selectProduct(e.target.value)}>
                        {currentList.map((item) => (
                          <option key={item.id} value={item.id}>{item.name} ｜ {item.price !== null ? money(item.price) : "另議"}</option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label className="field">
                    <span>數量</span>
                    <div className="stepper">
                      <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="減少數量">−</button>
                      <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} aria-label="商品數量" />
                      <button onClick={() => setQuantity((value) => value + 1)} aria-label="增加數量">＋</button>
                    </div>
                  </label>
                  <button className="add-product" onClick={addToCart}>＋ 加入清單</button>
                </div>

                <label className="checkbox-10k">
                  <input
                    type="checkbox"
                    checked={isOver10k}
                    onChange={(e) => setIsOver10k(e.target.checked)}
                  />
                  <span>單機金額達 NT$ 10,000 以上（享免基本運送安裝費）</span>
                </label>

                {current.note && <p className="inline-note">備註：{current.note}</p>}

                <div className="cart-stack">
                  {cartRows.length === 0 && (
                    <div className="cart-empty">
                      <b>尚未加入商品</b>
                    </div>
                  )}
                  {cartRows.map(({ item, qty, isOver10k: item10k }) => (
                    <div className="cart-row" key={item.id}>
                      <span className="cart-index">#{cartRows.indexOf(cartRows.find((r) => r.item.id === item.id)!) + 1}</span>
                      <div className="cart-name">
                        <b>{item.name}</b>
                        <div>
                          {item10k ? (
                            <span className="badge-free">滿萬免基本運費</span>
                          ) : (
                            <small>基本運送安裝：{money((item.price ?? 0))}／{item.unit}</small>
                          )}
                          <button
                            type="button"
                            className="toggle-10k-btn"
                            onClick={() => toggleItemOver10k(item.id)}
                          >
                            {item10k ? "改為未滿萬計費" : "改為滿萬免運"}
                          </button>
                        </div>
                      </div>
                      <div className="mini-stepper cart-stepper">
                        <button onClick={() => setCartQuantity(item.id, qty - 1)} aria-label={`減少${item.name}`}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => setCartQuantity(item.id, qty + 1)} aria-label={`增加${item.name}`}>＋</button>
                      </div>
                      <strong>
                        {item10k ? (
                          <>
                            <del className="strikethrough-price">{money((item.price ?? 0) * qty)}</del>
                            <span className="free-price">NT$ 0</span>
                          </>
                        ) : (
                          money((item.price ?? 0) * qty)
                        )}
                      </strong>
                      <button className="remove-product" onClick={() => setCartQuantity(item.id, 0)} aria-label={`移除${item.name}`}>移除</button>
                    </div>
                  ))}
                </div>
                </div>}
              </div>

              {/* Step 02 */}
              <div className={`step-block ${openStep === "delivery" ? "is-open" : "is-collapsed"}`}>
                <button type="button" className="step-title step-header completed" onClick={() => setOpenStep("delivery")} aria-expanded={openStep === "delivery"}>
                  <b>02</b>
                  <div>
                    <h3>配送地點與樓層</h3>
                    <p>送達 <b>{selectedArea.place}</b> ｜ 搬運：{noElevator ? `無電梯 ${floor} 樓` : "有電梯（免樓層費）"}</p>
                  </div>
                  <span className="step-action">{openStep === "delivery" ? "進行中" : "修改"}</span>
                </button>
                {openStep === "delivery" && <div className="step-content">
                <div className="field-grid two">
                  <label className="field">
                    <span>鄉鎮／區域</span>
                    <select value={area} onChange={(e) => setArea(e.target.value)}>
                      {areaGroups.map((group) => (
                        <optgroup key={group.label} label={group.label}>
                          {group.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.place}（{option.fee === null ? "另議" : option.fee === 0 ? "免跨區費" : `+${money(option.fee)}`}）
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                  <div className="field">
                    <span>搬運方式</span>
                    <div className="delivery-switch" role="group" aria-label="搬運方式">
                      <button className={!noElevator ? "active" : ""} onClick={() => setNoElevator(false)}>有電梯（免樓層費）</button>
                      <button className={noElevator ? "active" : ""} onClick={() => setNoElevator(true)}>無電梯</button>
                    </div>
                    {noElevator && (
                      <label className="floor-select">
                        <span>送達</span>
                        <select value={floor} onChange={(e) => setFloor(Number(e.target.value))}>
                          {[3,4,5,6,7,8,9,10].map((value) => <option key={value} value={value}>{value} 樓</option>)}
                        </select>
                        <small>1–2 樓免樓層費</small>
                      </label>
                    )}
                  </div>
                </div>
                <button type="button" className="next-step-btn" onClick={() => setOpenStep("extras")}>下一步：施工加項（可略過）</button>
                </div>}
              </div>

              {/* Step 03 智慧收折施工加項 */}
              <div className={`step-block ${openStep === "extras" ? "is-open" : "is-collapsed"}`}>
                <button type="button" className={`step-title step-header ${selectedExtraRows.length > 0 ? "completed" : ""}`} onClick={() => setOpenStep("extras")} aria-expanded={openStep === "extras"}>
                  <b>{selectedExtraRows.length > 0 ? "✓" : "03"}</b>
                  <div style={{ flex: 1 }}>
                    <h3>施工與安裝加項</h3>
                    <p>{selectedExtraRows.length > 0 ? `已選取 ${selectedExtraRows.length} 項施工加項` : "壁掛／拆舊機／拉管線，可略過"}</p>
                  </div>
                  <span className="step-action">{openStep === "extras" ? "進行中" : selectedExtraRows.length > 0 ? "修改" : "選取"}</span>
                </button>

                {openStep === "extras" && <div className="step-content">{(extrasExpanded || selectedExtraRows.length === 0) ? (
                  <>
                    <div className="extras-grid">
                      {availableExtras.map((item) => {
                        const qty = selectedExtras[item.id] ?? 0;
                        const needsQuote = item.price === null;
                        const group = wallGroup(item);
                        return (
                          <div className={`${qty > 0 ? "extra-card selected" : "extra-card"}${needsQuote ? " quote-only" : ""}${group ? ` wall-${group}` : ""}`} key={item.id}>
                            <button className="extra-info" onClick={() => setExtra(item.id, qty > 0 ? 0 : 1)} aria-pressed={qty > 0}>
                              <span className="check-mark">{qty > 0 ? "✓" : needsQuote ? "詢" : "+"}</span>
                              <span>{group && <em className="wall-group-badge">{wallGroupLabel(group)}</em>}<b>{item.name}{item.isNew && <span className="new-tag">NEW</span>}</b><small>{needsQuote ? (qty > 0 ? "已加入 · 現場報價" : "點此加入另議清單") : `${item.price !== null ? money(item.price) : "另議"}／${item.unit}`}</small></span>
                            </button>
                            {qty > 0 && !needsQuote && (
                              <div className="mini-stepper">
                                <button onClick={() => setExtra(item.id, qty - 1)} aria-label={`減少${item.name}`}>−</button>
                                <span>{qty}</span>
                                <button onClick={() => setExtra(item.id, qty + 1)} aria-label={`增加${item.name}`}>＋</button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {sortedExtras.length > 6 && (
                      <button className="more-extras" onClick={() => setShowAllExtras((value) => !value)}>
                        {showAllExtras ? "收起部分加項" : `展開其餘 ${sortedExtras.length - 6} 項`}
                      </button>
                    )}
                  </>
                ) : selectedExtraRows.length > 0 ? (
                  <div className="selected-extras-pills">
                    {selectedExtraRows.map(({ item, qty }) => (
                      <button
                        type="button"
                        key={`pill-${item.id}`}
                        className="selected-extra-pill"
                        onClick={() => setExtrasExpanded(true)}
                      >
                        <span>{item.name} × {qty}</span>
                        <b>{item.price === null ? "另議" : money(item.price * qty)}</b>
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="quick-open-extras"
                    onClick={() => setExtrasExpanded(true)}
                  >
                    <span>＋ 點此選取特殊施工加項（壁掛／冷氣管線／洗孔／拆機）</span>
                    <small>若無需特殊加項，可直接查看試算結果</small>
                  </button>
                )}</div>}
              </div>
            </div>

            <aside className="estimate-card" id="estimate" aria-live="polite">
              <div className="estimate-label"><span className="live-dot">費用試算明細</span><small>價格含稅</small></div>
              <h3>{cartRows.length ? `同址配送（共 ${cartRows.reduce((sum, row) => sum + row.qty, 0)} 件）` : "尚未選擇商品"}</h3>
              
              {discountTotal > 0 && (
                <div className="discount-pill">
                  <span>滿萬免基本運費折抵</span>
                  <b>−{money(discountTotal)}</b>
                </div>
              )}

              <div className="estimate-total"><small>{hasQuoteItems ? "已知費用合計" : "預估合計"}</small><strong>{money(total)}</strong></div>
              {total === 0 && discountTotal > 0 && (
                <p className="over10k-zero-note">已套用單機滿萬免基本費</p>
              )}
              <div className="estimate-lines">
                {cartRows.map(({ item, qty, isOver10k: item10k }) => (
                  <div key={`summary-${item.id}`}>
                    <span>{item.name} × {qty} {item10k && <small className="tag-free">（滿萬免運）</small>}</span>
                    <b>{item10k ? "NT$ 0" : money((item.price ?? 0) * qty)}</b>
                  </div>
                ))}
                {cartRows.length > 0 && (
                  <div className="summary-subtotal">
                    <span>商品基本費小計</span>
                    <b>{money(baseTotal)}{discountTotal > 0 && <small className="tag-free">（已折抵 {money(discountTotal)}）</small>}</b>
                  </div>
                )}
                {hasEstimateItems && (
                  <div><span>搬運方式</span><b>{noElevator ? `無電梯 ${floor} 樓` : "有電梯（免樓層費）"}</b></div>
                )}
                {cartRows.length > 0 && <div><span>{selectedArea.place}跨區費（同址一次）</span><b>{selectedArea.fee === null ? "另議" : money(areaTotal)}</b></div>}
                {stairTotal > 0 && <div><span>樓層搬運費</span><b>{money(stairTotal)}</b></div>}
                {selectedExtraRows.map(({ item, qty }) => (
                  <div key={item.id}><span>{item.name} × {qty}</span><b>{item.price === null ? "另議" : money(item.price * qty)}</b></div>
                ))}
              </div>
              {hasQuoteItems && <p className="quote-warning"><b>另議項目未計入合計</b><br />特殊施工與未列項目，費用依現場評估確認為準。</p>}
              <div className="estimate-footer">
                <p><b>計費說明</b><br />單機滿萬元，免基本運送安裝費。同址跨區費只計一次。</p>
                <div className="estimate-actions">
                  <button type="button" className="share-line-btn" onClick={shareToLine} disabled={!hasEstimateItems}>
                    <span className="line-icon-badge" aria-hidden="true">LINE</span>
                    一鍵傳送 LINE 報價
                  </button>
                  <button type="button" className="copy-quote" onClick={copyEstimate} disabled={!hasEstimateItems}>
                    {copyStatus === "copied" ? "已複製明細 ✓" : copyStatus === "error" ? "複製失敗，請重試" : "複製報價明細"}
                  </button>
                  <button type="button" onClick={handleClearCart} disabled={!hasEstimateItems}>
                    清空清單
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>
      )}

      {hasEstimateItems && (
        <button
          type="button"
          className={`mobile-total${activeTab === "calculator" && isEstimateVisible ? " is-hidden" : ""}`}
          onClick={() => {
            setActiveTab("calculator");
            window.setTimeout(() => document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" }), 50);
          }}
        >
          <span>{cartRows.length > 0 ? `${cartRows.reduce((sum, row) => sum + row.qty, 0)} 件商品` : `${selectedExtraRows.length} 項施工加項`}</span>
          <b>{money(total)}{hasQuoteItems && <small>＋另議</small>}</b>
          <em>明細 ↑</em>
        </button>
      )}

      {/* 視圖 2: 完整價目明細表 */}
      {activeTab === "fees" && (
        <section className="fees-section" id="fees">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span /> 價目明細</p>
              <h2>完整服務收費標準</h2>
              <p className="section-subtext">單機滿萬元，免基本運送安裝費。</p>
            </div>
            <div className="search-box">
              <span aria-hidden="true">⌕</span>
              <input value={feeQuery} onChange={(e) => setFeeQuery(e.target.value)} placeholder="搜尋價目表：冷氣、冰箱、壁掛、管線…" aria-label="搜尋完整價目" />
            </div>
          </div>

          {/* 6 大結構化主分類 Tab (含 SF Pro 圖標) */}
          <div className="filter-row" aria-label="價目分類">
            {mainCategoryFilters.map((filter) => {
              const FilterIcon = filter.Icon;
              return (
                <button
                  key={filter.id}
                  className={feeFilter === filter.id ? "filter active" : "filter"}
                  onClick={() => setFeeFilter(filter.id)}
                >
                  <FilterIcon className="w-4 h-4" />
                  <span>{filter.label}</span>
                  <span className="filter-count">({getCategoryCount(filter.id)})</span>
                </button>
              );
            })}
          </div>

          <div className="fee-table-wrap">
            <table className="fee-table">
              <thead>
                <tr>
                  <th style={{ width: "130px" }}>分類／屬性</th>
                  <th style={{ width: "260px" }}>項目／規格</th>
                  <th>施工與計價備註</th>
                  <th style={{ width: "150px", textAlign: "right" }}>單價（含稅）</th>
                  <th style={{ width: "100px", textAlign: "center" }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredFees.slice(0, feeLimit).map((item) => {
                  const subBadge = getItemSubBadge(item);
                  const isQuote = item.price === null;
                  const inCart = Boolean(cart[item.id]) || (selectedExtras[item.id] ?? 0) > 0;
                  return (
                    <tr key={`fee-${item.id}`} className={inCart ? "row-selected" : ""}>
                      <td className="fee-td-badge">
                        <span className={`table-badge badge-${subBadge.type}`}>
                          {subBadge.text}
                        </span>
                      </td>
                      <td className="fee-td-name">
                        <strong className="item-title">
                          {item.name}
                          {item.isNew && <span className="new-tag">NEW</span>}
                        </strong>
                      </td>
                      <td className="fee-td-note">
                        <span className="item-note">{item.note || "標準施工規範；單機滿萬免基本運送安裝"}</span>
                      </td>
                      <td className="fee-td-price item-price-cell">
                        {isQuote ? (
                          <span className="price-quote">現場另議</span>
                        ) : (
                          <>
                            <span className="price-num">{money(item.price!)}</span>
                            {item.unit && <small className="price-unit">／{item.unit}</small>}
                          </>
                        )}
                      </td>
                      <td className="fee-td-action" style={{ textAlign: "center" }}>
                        <button
                          type="button"
                          className="table-add-btn"
                          onClick={() => handleAddFromTable(item)}
                          aria-label={`將 ${item.name} 加入試算`}
                        >
                          ＋ 加入
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredFees.length === 0 && <p className="empty-state">查無相符項目。</p>}
          </div>

          {!feeQuery && feeFilter === "全部" && filteredFees.length > 12 && (
            <button className="show-all-fees" type="button" onClick={() => setShowAllFees((value) => !value)}>
              {showAllFees ? "收起價目表" : `展開全部 ${filteredFees.length} 筆項目`}
            </button>
          )}
        </section>
      )}

      {/* 視圖 3: 運費標準與注意事項 */}
      {activeTab === "notes" && (
        <>
          <section className="area-section" id="area">
            <div className="area-intro">
              <p className="eyebrow"><span /> 運費標準</p>
              <h2>五甲店 · 各區域跨區運費</h2>
              <p>同址訂單，跨區費只計一次。未列區域，另議。</p>
              <button type="button" className="text-link" onClick={() => { setActiveTab("calculator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>前往試算 ↑</button>
            </div>
            <div className="area-table">
              {Object.entries(areaFees).map(([key, info]) => (
                <div key={key}>
                  <strong>{info.price === null ? "另議" : `+${money(info.price)}`}</strong>
                  <span>{info.places}</span>
                </div>
              ))}
              <div className="area-other"><strong>其他偏遠地區</strong><span>超出表列區域費用另議</span></div>
            </div>
          </section>

          {/* 服務說明與保障 (含 Apple 質感圖標) */}
          <section className="notes-section" id="notes">
            <div className="section-heading">
              <p className="eyebrow"><span /> 服務說明</p>
              <h2>配送與施工注意事項</h2>
            </div>
            <div className="note-cards">
              <article>
                <div className="note-icon-squircle">
                  <TagCheckIcon className="w-5 h-5" />
                </div>
                <span>01 優惠條款</span>
                <h3>單機滿萬免基本費</h3>
                <p>單機 NT$ 10,000 以上，免基本運送安裝費。跨區費、樓層費、額外施工另計。</p>
              </article>
              <article>
                <div className="note-icon-squircle">
                  <RecycleIcon className="w-5 h-5" />
                </div>
                <span>02 環保與拆機</span>
                <h3>冷氣拆舊機與回收</h3>
                <p>舊機交人員回收，拆機工資 NT$ 0。自留舊機才收費。同品項廢四機免費回收。</p>
              </article>
              <article>
                <div className="note-icon-squircle">
                  <StairsIcon className="w-5 h-5" />
                </div>
                <span>03 搬運規範</span>
                <h3>樓層搬運費</h3>
                <p>無電梯 3 樓以上，每層加收 NT$ 50～100。</p>
              </article>
              <article>
                <div className="note-icon-squircle">
                  <ShieldCheckIcon className="w-5 h-5" />
                </div>
                <span>04 透明保障</span>
                <h3>特殊施工先報價</h3>
                <p>特殊施工，施工前先報價，同意後施作。</p>
              </article>
            </div>
            <div className="source-note">
              <div><p><b>收費依據</b><br />依據標準家電配送安裝合約費率計收。</p></div>
              <p>試算結果僅供參考，實際收費以門市合約與現場施工評估為準。</p>
            </div>
          </section>
        </>
      )}

      <footer>
        <div className="brand">
          <div className="brand-icon-squircle" aria-label="WG 標誌">
            <span className="wg-logo-text">WG</span>
          </div>
          <span>家電配送安裝費試算</span>
        </div>
        <a href="mailto:mumu9988@muse.ai">聯絡我們：mumu9988@muse.ai</a>
        <a href="#top">回到頁首 ↑</a>
      </footer>
    </main>
  );
}
