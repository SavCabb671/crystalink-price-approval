(() => {
  "use strict";

  const VAT = 1.22;
  const DEMO_DATE = "2026-11-24";
  const TARIFF_PERIOD = "декабрь 2026";
  const STORAGE_KEY = "crystalink.project-prices.tz-local.v2";
  const FORMATS = ["3210 × 2250 мм", "3210 × 2550 мм", "3210 × 6000 мм", "6000 × 3210 мм"];
  const THICKNESS = ["4", "6", "8", "10", "12"];
  const STATUSES = ["Новое", "На согласовании", "На доработку", "Утверждено", "Архив"];
  const PACKAGING_DEFAULT = 5000;
  const PLANT_DEFAULT = "Агидель";
  const LOAD_DEFAULT = { truck: 2000, jumbo: 2400, rail: 1500 };

  const priceMatrix = (vat, net) => ({ vat, net });
  const products = {
    "Comfort silver 11": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 1190, 6: 1455, 8: 1760, 10: 2120, 12: 2585 }, { 4: 1005, 6: 1220, 8: 1495, 10: 1830, 12: 2270 }) },
    "Comfort green 40": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 1190, 6: 1455, 8: 1760, 10: 2120, 12: 2585 }, { 4: 1005, 6: 1220, 8: 1495, 10: 1830, 12: 2270 }) },
    "Comfort blue 20": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 910, 6: 1170, 8: 1475, 10: 1835, 12: 2305 }, { 4: 770, 6: 985, 8: 1265, 10: 1595, 12: 2035 }) },
    "Comfort grey 20": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 910, 6: 1170, 8: 1475, 10: 1835, 12: 2305 }, { 4: 770, 6: 985, 8: 1265, 10: 1595, 12: 2035 }) },
    "Comfort bronze 20": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 910, 6: 1170, 8: 1475, 10: 1835, 12: 2305 }, { 4: 770, 6: 985, 8: 1265, 10: 1595, 12: 2035 }) },
    "Comfort silver-grey 40": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 895, 6: 1155, 8: 1465, 10: 1815, 12: 2285 }, { 4: 755, 6: 970, 8: 1245, 10: 1575, 12: 2010 }) },
    "Comfort elit +": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 675, 6: 935, 8: 1240, 10: 1600, 12: 2035 }, { 4: 580, 6: 795, 8: 1070, 10: 1405, 12: 1805 }) },
    "Comfort neutral 65": { type: "Comfort", glass: "Солнцезащитное", thickness: "6", prices: priceMatrix({ 4: 675, 6: 935, 8: 1240, 10: 1600, 12: 2035 }, { 4: 580, 6: 795, 8: 1070, 10: 1405, 12: 1805 }) },
    "MultiComfort Select One 70/37": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 1030, 6: 1315, 8: 1650, 10: 2035, 12: 2575 }, { 4: 870, 6: 1150, 8: 1470, 10: 1840, 12: 2005 }) },
    "MultiComfort Neutral PRO80": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 865, 6: 1120, 8: 1445, 10: 1855, 12: 2360 }, { 4: 745, 6: 985, 8: 1255, 10: 1575, 12: 1730 }) },
    "MultiComfort Neutral PRO50": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 925, 6: 1185, 8: 1515, 10: 1915, 12: 2410 }, { 4: 780, 6: 995, 8: 1270, 10: 1605, 12: 2010 }) },
    "MultiComfort Neutral PRO60": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 925, 6: 1185, 8: 1515, 10: 1915, 12: 2410 }, { 4: 780, 6: 995, 8: 1270, 10: 1605, 12: 2010 }) },
    "MultiComfort Green 37/30 SRT": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 1410, 6: 1685, 8: 2045, 10: 2475, 12: 3015 }, { 4: 1015, 6: 1245, 8: 1545, 10: 1895, 12: 2335 }) },
    "MultiComfort Silver 36/25 SRT": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 940, 6: 1205, 8: 1530, 10: 1940, 12: 2430 }, { 4: 795, 6: 1020, 8: 1295, 10: 1640, 12: 2060 }) },
    "MultiComfort Next": { type: "MultiComfort", glass: "Мультифункциональное", thickness: "6", prices: priceMatrix({ 4: 830, 6: 1080, 8: 1515, 10: 1915, 12: 2410 }, { 4: 700, 6: 920, 8: 1270, 10: 1605, 12: 2010 }) },
    "Standart ST Plus": { type: "Standart ST", glass: "Низкоэмиссионное", thickness: "6", prices: priceMatrix({ 4: 765, 6: 1020, 8: 1340, 10: 1725, 12: 2175 }, { 4: 650, 6: 865, 8: 1135, 10: 1460, 12: 1850 }) },
    "Ultraview R": { type: "Ultraview", glass: "Просветлённое", thickness: "6", prices: priceMatrix({ 4: 900, 6: 1200, 8: 1650, 10: 2200, 12: 3000 }, { 4: 750, 6: 990, 8: 1350, 10: 1800, 12: 2475 }) },
  };
  const productTypes = [...new Set(Object.values(products).map((item) => item.type))];
  const priceLists = {
    "ru-vat": { market: "Прайс Салаватстекло", withVat: true, vatLabel: "с НДС", source: "Прайс с НДС с 24.11.2025" },
    "ru-net": { market: "Прайс Салаватстекло", withVat: false, vatLabel: "без НДС", source: "Прайс без НДС с 24.11.2025" },
  };
  const managers = { orlova: "Орлова", sokolov: "Соколов" };
  const transportLabels = { truck: "Фура", jumbo: "Джамбо", rail: "Железная дорога" };

  const logisticsCatalog = {
    plantDefault: PLANT_DEFAULT,
    packagingDefault: PACKAGING_DEFAULT,
    loadDefault: LOAD_DEFAULT,
    auto: [
      { place: "Екатеринбург", country: "РФ", plants: { Волга: { km: 1450, truck: 124000, jumbo: 217500 }, Каспий: { km: 2728, truck: 191526, jumbo: null }, Агидель: { km: 699, truck: 65574, jumbo: 99227 } } },
      { place: "Тюмень", country: "РФ", plants: { Волга: { km: 1889, truck: 151120, jumbo: null }, Каспий: { km: null, truck: 222975, jumbo: null }, Агидель: { km: 1041, truck: 97500, jumbo: 145399 } } },
      { place: "Пермь", country: "РФ", plants: { Волга: { km: 1344, truck: 110746, jumbo: 201600 }, Каспий: { km: 2654, truck: 224027, jumbo: null }, Агидель: { km: 642, truck: 53055, jumbo: 88669 } } },
      { place: "Москва", country: "РФ", plants: { Волга: { km: 900, truck: 76500, jumbo: 120601 }, Каспий: { km: 1800, truck: 136422, jumbo: 208181 }, Агидель: { km: 1524, truck: 100000, jumbo: 133333 } } },
      { place: "Казань", country: "РФ", plants: { Волга: { km: 679, truck: 57715, jumbo: 87089 }, Каспий: { km: 1900, truck: 143491, jumbo: 211031 }, Агидель: { km: 698, truck: 50451, jumbo: 91874 } } },
      { place: "Челябинск", country: "РФ", plants: { Волга: { km: 1340, truck: 107200, jumbo: 201000 }, Каспий: { km: 2620, truck: 191526, jumbo: 277815 }, Агидель: { km: 568, truck: 54167, jumbo: 83150 } } },
      { place: "Уфа", country: "РФ", plants: { Волга: { km: 910, truck: 77350, jumbo: 136500 }, Каспий: { km: 2100, truck: 147844, jumbo: null }, Агидель: { km: 163, truck: 23115, jumbo: 33460 } } },
      { place: "Самара", country: "РФ", plants: { Волга: { km: 505, truck: 42925, jumbo: 64386 }, Каспий: { km: 1710, truck: 133961, jumbo: 190731 }, Агидель: { km: 609, truck: 62500, jumbo: 82992 } } },
    ],
    rail: [
      { station: "Екатеринбург тов", road: "СВЕР", plants: { Волга: { km: null, tariff: null }, Каспий: { km: 2712, tariff: 254818 }, Агидель: { km: null, tariff: null } } },
      { station: "Пермь 2", road: "СВЕР", plants: { Волга: { km: 1384, tariff: 196981 }, Каспий: { km: 2543, tariff: 242264 }, Агидель: { km: null, tariff: null } } },
      { station: "Тюмень", road: "СВЕР", plants: { Волга: { km: null, tariff: null }, Каспий: { km: 3024, tariff: 272533 }, Агидель: { km: null, tariff: null } } },
    ],
  };

  function seedClients() {
    return {
      "Фасад Урал": { type: "переработчик стекла", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }] },
      "Фасад Урал · Верхняя Пышма": { type: "переработчик стекла", region: "Свердловская область", city: "Верхняя Пышма", parent: "Фасад Урал", branches: [{ id: "pishma", kind: "city", label: "Верхняя Пышма" }] },
      "Вектор Стекло": { type: "переработчик стекла", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }, { id: "shartash", kind: "station", label: "Шарташ" }] },
      "Стеклоформ": { type: "переработчик стекла", region: "Свердловская область", city: "Берёзовский", parent: null, branches: [{ id: "berez", kind: "city", label: "Берёзовский" }, { id: "koltsovo", kind: "station", label: "Кольцово" }] },
      "Север Фасад": { type: "переработчик стекла", region: "Тюменская область", city: "Тюмень", parent: null, branches: [{ id: "tyumen", kind: "city", label: "Тюмень" }] },
      "Линия фасада": { type: "переработчик стекла", region: "Пермский край", city: "Пермь", parent: null, branches: [{ id: "perm", kind: "city", label: "Пермь" }, { id: "perm2", kind: "station", label: "Пермь 2" }] },
      "Девелопер Урал": { type: "девелопер", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }] },
      "Окна Севера": { type: "дистрибьютор", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }] },
      "Бюро Свет": { type: "архитектурная компания", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }] },
      "Инжстрой Урал": { type: "инжиниринговая компания", region: "Свердловская область", city: "Екатеринбург", parent: null, branches: [{ id: "ekb", kind: "city", label: "Екатеринбург" }] },
      "Оконный дом": { type: "оконная компания", region: "Тюменская область", city: "Тюмень", parent: null, branches: [{ id: "tyumen", kind: "city", label: "Тюмень" }] },
      "ФасадПроект": { type: "фасадная компания", region: "Пермский край", city: "Пермь", parent: null, branches: [{ id: "perm", kind: "city", label: "Пермь" }] },
    };
  }
  let clients = seedClients();

  const objects = [
    { id: "river", name: "Речной квартал", city: "Екатеринбург", region: "Свердловская область", volume: 4200, managers: ["Орлова"], processors: ["Фасад Урал", "Вектор Стекло"], participants: ["Девелопер Урал", "Окна Севера"] },
    { id: "north", name: "Экспортный терминал «Север»", city: "Екатеринбург", region: "Свердловская область", volume: 5600, managers: ["Орлова"], processors: ["Фасад Урал", "Вектор Стекло"], participants: ["Инжстрой Урал"] },
    { id: "mayak", name: "Деловой центр «Маяк»", city: "Екатеринбург", region: "Свердловская область", volume: 3100, managers: ["Соколов"], processors: ["Стеклоформ", "Фасад Урал"], participants: ["Девелопер Урал"] },
    { id: "sosny", name: "ЖК «Сосны»", city: "Тюмень", region: "Тюменская область", volume: 2800, managers: ["Орлова"], processors: ["Север Фасад"], participants: ["Оконный дом"] },
    { id: "park", name: "Галерея «Парк»", city: "Екатеринбург", region: "Свердловская область", volume: 1500, managers: ["Соколов"], processors: ["Фасад Урал"], participants: ["Бюро Свет"] },
    { id: "east", name: "Терминал Восточный", city: "Пермь", region: "Пермский край", volume: 2400, managers: ["Соколов"], processors: ["Линия фасада"], participants: ["ФасадПроект"] },
  ];

  const competitorGlass = {
    AIG: ["Низкоэмиссионное", "Флоат-стекло", "Зеркало"],
    Larta: ["Низкоэмиссионное", "Мультифункциональное"],
    Trakia: ["Низкоэмиссионное", "Тонированное"],
    "Orda Glass": ["Флоат-стекло", "Просветлённое"],
    Gomel: ["Флоат-стекло", "Архитектурное"],
    Interglass: ["Низкоэмиссионное", "Мультифункциональное", "Просветлённое"],
  };
  const competitorHistory = {
    "Larta|Низкоэмиссионное|6": [1240, 1260],
    "AIG|Низкоэмиссионное|6": [1280, 1290],
    "Larta|Мультифункциональное|8": [1490, 1520],
  };
  const offerHistory = [
    { owner: "orlova", client: "Фасад Урал", product: "Standart ST Plus", date: "12.11.2026", offered: 1250, approved: 1260, region: "Свердловская область" },
    { owner: "orlova", client: "Фасад Урал", product: "MultiComfort Neutral PRO80", date: "05.11.2026", offered: 1480, approved: 1480, region: "Свердловская область" },
    { owner: "sokolov", client: "Стеклоформ", product: "Standart ST Plus", date: "28.10.2026", offered: 1260, approved: 1260, region: "Свердловская область" },
    { owner: "orlova", client: "Вектор Стекло", product: "Comfort elit +", date: "17.10.2026", offered: 980, approved: 990, region: "Свердловская область" },
    { owner: "orlova", client: "Север Фасад", product: "Standart ST Plus", date: "02.10.2026", offered: 1320, approved: 1300, region: "Тюменская область" },
  ];

  const deepCopy = (value) => JSON.parse(JSON.stringify(value));
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const arg = (value) => encodeURIComponent(String(value ?? ""));
  const readArg = (node) => decodeURIComponent(node?.dataset?.arg || "");
  const money = (value) => Number.isFinite(Number(value))
    ? new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value))
    : "—";
  const qty = (value) => Number.isFinite(Number(value))
    ? new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(Number(value))
    : "—";
  const dateText = (value) => (value ? String(value).split("-").reverse().join(".") : "—");
  const lower = (value) => String(value ?? "").trim().toLocaleLowerCase("ru");
  const numOrNull = (value) => {
    if (value == null || String(value).trim() === "") return null;
    const parsed = Number(String(value).replace(/\s/g, "").replace(",", "."));
    return Number.isFinite(parsed) ? parsed : null;
  };
  const textMatch = (haystack, query) => {
    const tokens = lower(query).split(/\s+/).filter(Boolean);
    const text = lower(haystack);
    return tokens.every((token) => text.includes(token));
  };
  const standardPrice = (productName, listId, thickness) => {
    const product = products[productName];
    const list = priceLists[listId] || priceLists["ru-vat"];
    if (!product || !list) return null;
    const thick = String(thickness || product.thickness || "6");
    const map = list.withVat ? product.prices.vat : product.prices.net;
    return map[thick] ?? map["6"] ?? null;
  };
  const netOf = (gross, withVat) => {
    if (gross == null || !Number.isFinite(Number(gross))) return null;
    return withVat ? Number(gross) / VAT : Number(gross);
  };
  const objectById = (id) => objects.find((item) => item.id === id);
  const branchOf = (clientName, pointId) => (clients[clientName]?.branches || []).find((item) => item.id === pointId);
  const processors = () => Object.keys(clients).filter((name) => clients[name].type === "переработчик стекла");
  const otherOrgs = () => Object.keys(clients).filter((name) => clients[name].type !== "переработчик стекла");

  function clientCity(clientName) {
    const client = clients[clientName];
    if (!client) return "";
    if (client.city) return client.city;
    const city = (client.branches || []).find((item) => item.kind === "city");
    return city?.label || "";
  }

  function defaultDelivery(clientName) {
    const city = (clients[clientName]?.branches || []).find((item) => item.kind === "city");
    if (city) return { mode: "truck", pointId: city.id, place: city.label, plant: PLANT_DEFAULT, packaging: PACKAGING_DEFAULT };
    const station = (clients[clientName]?.branches || []).find((item) => item.kind === "station");
    return { mode: "rail", pointId: station ? station.id : "", place: station?.label || clientCity(clientName), plant: PLANT_DEFAULT, packaging: PACKAGING_DEFAULT };
  }

  function logisticsPlace(placeName) {
    const needle = lower(placeName);
    return logisticsCatalog.auto.find((row) => lower(row.place) === needle || needle.includes(lower(row.place)) || lower(row.place).includes(needle));
  }

  function logisticsStation(placeName) {
    const needle = lower(placeName);
    return logisticsCatalog.rail.find((row) => lower(row.station) === needle || needle.includes(lower(row.station)) || lower(row.station).includes(needle));
  }

  function tariffLookup(clientName, delivery) {
    const mode = delivery?.mode || "truck";
    const plant = delivery?.plant || PLANT_DEFAULT;
    const place = delivery?.place || clientCity(clientName) || branchOf(clientName, delivery?.pointId)?.label || "";
    const modeName = transportLabels[mode] || "транспорт не выбран";
    if (!place) {
      return { missing: true, reason: `${clientName}: нет города доставки`, short: "нет города", place: "", mode: modeName, plant };
    }
    if (mode === "rail") {
      const row = logisticsStation(place) || logisticsStation(clientCity(clientName));
      const tariff = row?.plants?.[plant]?.tariff;
      if (tariff == null) {
        return { missing: true, reason: `Нет ж/д тарифа: ${place}, завод ${plant}, ${TARIFF_PERIOD}`, short: `нет тарифа, ${place}`, place, mode: modeName, plant };
      }
      return { missing: false, tariff, load: LOAD_DEFAULT.rail, period: TARIFF_PERIOD, unit: "₽ за рейс без НДС", point: place, place, mode: modeName, plant };
    }
    const row = logisticsPlace(place);
    const tariff = row?.plants?.[plant]?.[mode];
    if (tariff == null) {
      return { missing: true, reason: `Нет автотарифа: ${modeName}, ${place}, завод ${plant}, ${TARIFF_PERIOD}`, short: `нет тарифа, ${place}`, place, mode: modeName, plant };
    }
    return {
      missing: false,
      tariff,
      load: LOAD_DEFAULT[mode] || LOAD_DEFAULT.truck,
      period: TARIFF_PERIOD,
      unit: "₽ за рейс без НДС",
      point: place,
      place,
      mode: modeName,
      plant,
      km: row?.plants?.[plant]?.km ?? null,
    };
  }

  function lineTotal(line, record, clientName) {
    const delivery = record.deliveries[clientName] || defaultDelivery(clientName);
    const packaging = numOrNull(delivery.packaging) ?? PACKAGING_DEFAULT;
    const area = numOrNull(line.area) || 0;
    const costM2 = basisOf(line, record).net;
    const logistics = deliveryResult(tariffLookup(clientName, delivery));
    if (costM2 == null || !logistics.ok) {
      return { ok: false, costM2, area, packaging, logistics, total: null, perM2: null, reason: logistics.short || logistics.reason || "нет данных" };
    }
    const total = costM2 * area + packaging + logistics.tariff;
    return { ok: true, costM2, area, packaging, logistics, total, perM2: area ? total / area : null };
  }

  function deliveryResult(spec) {
    if (!spec || spec.missing) return { ok: false, reason: spec?.reason || "Нет записи тарифа", short: spec?.short || "нет тарифа" };
    if (spec.tariff == null) return { ok: false, reason: "Нет тарифа на точку, транспорт и период", short: "нет тарифа" };
    if (spec.load == null) return { ok: false, reason: "Нет загрузки рейса", short: "нет загрузки рейса" };
    if (Number(spec.load) === 0) return { ok: false, reason: "Загрузка рейса равна нулю", short: "загрузка рейса равна нулю" };
    return {
      ok: true,
      perM2: Number(spec.tariff) / Number(spec.load),
      explicitZero: Number(spec.tariff) === 0,
      tariff: Number(spec.tariff),
      load: Number(spec.load),
      period: spec.period,
      unit: spec.unit,
      point: spec.point,
      mode: spec.mode,
    };
  }

  function publishedPrice(productName, listId, thickness) {
    const thick = String(thickness || products[productName]?.thickness || "6");
    const delta = (state.priceBooks.deltas || []).find((item) => item.product === productName && item.listId === listId && String(item.thickness || thick) === thick);
    if (delta) return delta.value;
    return standardPrice(productName, listId, thick);
  }

  function lineDraft(productName, listId, extra) {
    const product = products[productName];
    const thickness = String(extra?.thickness || product?.thickness || "6");
    return Object.assign({
      id: "l" + Math.random().toString(36).slice(2, 8),
      product: productName,
      thickness,
      format: "3210 × 2550 мм",
      area: 1000,
      price: "",
      approved: "",
      frozenNet: null,
      basePrice: standardPrice(productName, listId, thickness),
      priceRevision: 3,
    }, extra || {});
  }

  function seed() {
    const line = (productName, listId, extra) => lineDraft(productName, listId, extra);
    return {
      v: 2,
      role: "manager-orlova",
      clients: deepCopy(clients),
      priceBooks: {
        approvedRevision: 3,
        deltas: [],
        draft: {
          product: "Standart ST Plus",
          listId: "ru-vat",
          thickness: "6",
          value: 1100,
          status: "На согласовании",
        },
        history: [
          { at: "01.11.2026", title: "Утверждена редакция 3", text: "Цены из прайсов Салаватстекло от 24.11.2025" },
        ],
      },
      records: [
        {
          number: "ЦР-0149", owner: "orlova", objectId: "north", priceListId: "ru-net",
          start: "2027-01-15", due: "2027-09-30", comment: "Срок поставки привязан к окну навигации",
          clients: ["Фасад Урал", "Вектор Стекло"], participants: ["Инжстрой Урал"],
          deliveries: {
            "Фасад Урал": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
            "Вектор Стекло": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
          },
          status: "Новое", revision: 1, periodLocked: true, extension: null, unseenByApprover: false,
          lines: [
            line("Standart ST Plus", "ru-net", { id: "e1", area: 1200, price: "920", format: "3210 × 2550 мм" }),
            line("MultiComfort Neutral PRO80", "ru-net", { id: "e2", area: 680, price: "1300", format: "3210 × 6000 мм", thickness: "8" }),
          ],
          activeLineId: "e1",
          competitorRows: [],
          history: [{ at: "01 декабря · 10:20", title: "Черновик создан", text: "Менеджер Орлова" }],
        },
        {
          number: "ЦР-0148", owner: "orlova", objectId: "river", priceListId: "ru-vat",
          start: "2026-12-01", due: "2027-03-31", comment: "Один набор цен для двух переработчиков, логистика у каждого своя",
          clients: ["Фасад Урал", "Вектор Стекло"], participants: ["Девелопер Урал", "Окна Севера"],
          deliveries: {
            "Фасад Урал": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
            "Вектор Стекло": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
          },
          status: "На согласовании", revision: 2, periodLocked: true, extension: null, unseenByApprover: true,
          lines: [
            line("Standart ST Plus", "ru-vat", { id: "l1", area: 1000, price: "1180", format: "3210 × 2550 мм" }),
            line("MultiComfort Neutral PRO80", "ru-vat", { id: "l2", area: 640, price: "1460", format: "3210 × 6000 мм", thickness: "8" }),
          ],
          activeLineId: "l1",
          competitorRows: [{ id: "c1", lineId: "l1", maker: "Larta", product: "Низкоэмиссионное", thickness: "6", format: "3210 × 2550 мм", price: "1230" }],
          returnComment: "Пересмотрите цену с учётом логистики",
          history: [
            { at: "23 ноября · 15:20", title: "Поступило руководителю", text: "Редакция 2 ожидает решения" },
            { at: "23 ноября · 14:40", title: "Возвращено на доработку", text: "Комментарий к редакции 1" },
          ],
        },
        {
          number: "ЦР-0147", owner: "sokolov", objectId: "mayak", priceListId: "ru-vat",
          start: "2026-12-15", due: "2027-02-28", comment: "",
          clients: ["Стеклоформ", "Фасад Урал"], participants: ["Девелопер Урал"],
          deliveries: {
            "Стеклоформ": { mode: "truck", pointId: "berez", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
            "Фасад Урал": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 },
          },
          status: "Новое", revision: 1, periodLocked: true, extension: null, unseenByApprover: false,
          lines: [line("MultiComfort Neutral PRO80", "ru-vat", { id: "x1", area: 640, price: "1680", thickness: "8" })],
          activeLineId: "x1", competitorRows: [], history: [],
        },
        {
          number: "ЦР-0146", owner: "orlova", objectId: "sosny", priceListId: "ru-vat",
          start: "2026-12-01", due: "2027-06-30", comment: "Нужно уточнить объём второй позиции",
          clients: ["Север Фасад"], participants: ["Оконный дом"],
          deliveries: { "Север Фасад": { mode: "truck", pointId: "tyumen", place: "Тюмень", plant: "Агидель", packaging: 5000 } },
          status: "На доработку", revision: 1, periodLocked: true, extension: null, unseenByApprover: false,
          lines: [
            line("Comfort elit +", "ru-vat", { id: "x2", area: 800, price: "980" }),
            line("MultiComfort Neutral PRO80", "ru-vat", { id: "x3", area: 350, price: "1510", thickness: "8", format: "3210 × 6000 мм" }),
          ],
          activeLineId: "x2", competitorRows: [],
          returnComment: "Уточните объём второй позиции",
          history: [{ at: "22 ноября · 16:05", title: "Возвращено на доработку", text: "Уточните объём второй позиции" }],
        },
        {
          number: "ЦР-0145", owner: "sokolov", objectId: "park", priceListId: "ru-vat",
          start: "2026-12-01", due: "2026-12-31", comment: "Утверждённая цена отличается от предложения менеджера",
          clients: ["Фасад Урал"], participants: ["Бюро Свет"],
          deliveries: { "Фасад Урал": { mode: "truck", pointId: "ekb", place: "Екатеринбург", plant: "Агидель", packaging: 5000 } },
          status: "Утверждено", revision: 1, periodLocked: true,
          extension: { due: "2027-06-30", comment: "Вторая очередь остекления", at: "20 ноября · 11:00" },
          unseenByApprover: false,
          lines: [line("MultiComfort Green 37/30 SRT", "ru-vat", { id: "x4", area: 420, price: "1690", approved: "1700", thickness: "8", frozenNet: 1690 / VAT })],
          activeLineId: "x4", competitorRows: [],
          history: [{ at: "18 ноября · 12:10", title: "Цена утверждена", text: "Руководитель продаж · редакция 1" }],
        },
        {
          number: "ЦР-0144", owner: "sokolov", objectId: "east", priceListId: "ru-vat",
          start: "2025-04-01", due: "2025-10-31", comment: "",
          clients: ["Линия фасада"], participants: ["ФасадПроект"],
          deliveries: { "Линия фасада": { mode: "rail", pointId: "perm2", place: "Пермь 2", plant: "Волга", packaging: 5000 } },
          status: "Утверждено", revision: 1, periodLocked: true, extension: null, unseenByApprover: false,
          lines: [line("Ultraview R", "ru-vat", { id: "x5", area: 900, price: "1810", approved: "1810", frozenNet: 1810 / VAT })],
          activeLineId: "x5", competitorRows: [], history: [],
        },
      ],
    };
  }

  let state = loadState();
  let ui = freshUi();

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && raw.v === 2 && Array.isArray(raw.records) && raw.priceBooks) {
        if (raw.clients) clients = raw.clients;
        return raw;
      }
    } catch (error) {
      /* учебное хранилище браузера можно сбросить */
    }
    return seed();
  }
  function freshUi() {
    return {
      page: "registry",
      tab: "agreements",
      search: "",
      objectQuery: "",
      clientQuery: "",
      productQuery: "",
      filter: "Все статусы",
      waiting: false,
      currentNumber: "",
      editing: null,
      dirty: false,
      economy: false,
      extending: false,
      msOpen: "",
      msQuery: "",
      client: "",
      placeholder: "",
      deniedNumber: "",
      activeLineId: "",
      errors: [],
      filtersOpen: false,
      moreOpen: false,
      breakdown: "",
      folds: {},
      clientForm: false,
      branchParent: "",
      clientDraft: { name: "", type: "переработчик стекла", city: "" },
      clientSearch: "",
    };
  }
  ui.waiting = state.role === "approver";
  function save() {
    state.clients = deepCopy(clients);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  function toast(text) {
    const node = document.getElementById("toast");
    node.textContent = text;
    node.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove("show"), 2800);
  }
  function displayStatus(record) {
    if (record.status === "Утверждено" && record.due && record.due < DEMO_DATE) return "Архив";
    return record.status;
  }
  function statusClass(status) {
    return { "На согласовании": "pending", "На доработку": "returned", Утверждено: "approved", Архив: "archive" }[status] || "";
  }
  function tag(status) {
    return `<span class="tag ${statusClass(status)}">${esc(status)}</span>`;
  }
  function managerId() {
    if (state.role === "manager-orlova") return "orlova";
    if (state.role === "manager-sokolov") return "sokolov";
    return null;
  }
  function canSee(record) {
    const id = managerId();
    return id ? record.owner === id : true;
  }
  function canManage() {
    return state.role === "demo" || Boolean(managerId());
  }
  function canManageRecord(record) {
    if (state.role === "demo") return true;
    const id = managerId();
    return Boolean(id) && record.owner === id;
  }
  function canDecide() {
    return state.role === "approver" || state.role === "demo";
  }
  function canSetPrice() {
    return canDecide();
  }
  function roleLabel() {
    return {
      "manager-orlova": "Менеджер · Орлова",
      "manager-sokolov": "Менеджер · Соколов",
      approver: "Руководитель продаж",
      coordinator: "Координатор",
      demo: "Демо · все действия",
    }[state.role] || state.role;
  }
  function visibleRecords() {
    return state.records.filter(canSee);
  }
  function current() {
    return state.records.find((record) => record.number === ui.currentNumber) || null;
  }
  function working() {
    return ui.page === "editor" ? ui.editing : current();
  }
  function activeLine(record) {
    const id = ui.activeLineId && record.lines.some((line) => line.id === ui.activeLineId) ? ui.activeLineId : record.activeLineId;
    return record.lines.find((line) => line.id === id) || record.lines[0];
  }
  function listOf(record) {
    return priceLists[record.priceListId] || priceLists["ru-vat"];
  }
  function offerNet(line, record) {
    if (line.frozenNet != null && (record.status === "Утверждено" || displayStatus(record) === "Архив")) return line.frozenNet;
    return netOf(numOrNull(line.price), listOf(record).withVat);
  }
  function basisOf(line, record) {
    const approved = numOrNull(line.approved);
    if (approved != null && approved > 0) {
      return { kind: "утверждённая цена", gross: approved, net: netOf(approved, listOf(record).withVat) };
    }
    return { kind: "предложение менеджера", gross: numOrNull(line.price), net: offerNet(line, record) };
  }
  function unseen(record) {
    return record.status === "На согласовании" && record.unseenByApprover;
  }
  function unseenCount() {
    if (state.role !== "approver" && state.role !== "demo") return 0;
    return state.records.filter((record) => unseen(record) && canSee(record)).length;
  }
  function nowLabel() {
    return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date()).replace(",", " ·");
  }
  function icon(path) {
    return `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></span>`;
  }
  const icons = {
    task: icon('<rect x="5" y="4" width="14" height="16" rx="2"/><path d="m8 10 2 2 4-4M8 16h8"/>'),
    calendar: icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>'),
    users: icon('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2-7 6-7s6 3 6 7m0-11a3 3 0 0 1 0 6"/>'),
    bell: icon('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>'),
    audit: icon('<rect x="4" y="3" width="13" height="18" rx="2"/><path d="M8 8h5m-5 4h3"/>'),
    box: icon('<path d="M3 8 12 3l9 5-9 5-9-5Zm0 0v8l9 5 9-5V8"/>'),
  };

  function options(pairs, selected) {
    return pairs.map(([value, label]) => `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(label)}</option>`).join("");
  }
  function field(label, inner, cls) {
    return `<div class="field ${cls || ""}"><label>${label}</label>${inner}</div>`;
  }
  function crumbs(parts) {
    return `<div class="crumbs"><button data-action="registry">Продажи</button> / ${parts.map(esc).join(" / ")}</div>`;
  }
  function pageHead(title, subtitle, actions) {
    return `<div class="page-head"><div class="grow"><h1>${esc(title)}</h1>${subtitle ? `<div class="subtitle">${subtitle}</div>` : ""}</div><div class="actions">${actions || ""}</div></div>`;
  }

  function shell(content, active) {
    const badge = unseenCount();
    const initial = { "manager-orlova": "О", "manager-sokolov": "С", approver: "Р", coordinator: "К", demo: "Д" }[state.role] || "•";
    const nav = (id, ico, label, extra) => `<button class="${active === id ? "active" : ""}" data-action="${id === "tasks" || id === "calendar" || id === "notifications" ? "placeholder" : id}" data-arg="${esc(label)}">${ico}<span class="nav-label">${label}</span>${extra || ""}</button>`;
    return `<div class="app"><aside class="sidebar"><nav class="nav">
        ${nav("tasks", icons.task, "Задачи")}
        ${nav("calendar", icons.calendar, "Календарь")}
        ${nav("clients", icons.users, "Клиенты")}
        ${nav("notifications", icons.bell, "Уведомления")}
        ${nav("registry", icons.audit, "Проектные цены", badge ? `<span class="nav-badge">${badge}</span>` : "")}
        ${nav("wholesale", icons.box, "Оптовые согласования")}
      </nav></aside>
      <div class="workspace"><header class="topbar">
        <span class="brand">CrystaLink</span>
        <span class="top-spacer"></span>
        <button class="top-action" data-action="reset">Сбросить демо</button>
        <div class="role-picker"><span class="avatar">${initial}</span><div class="role-meta">
          <select id="role" aria-label="Роль для демонстрации">${options([
            ["manager-orlova", "Менеджер · Орлова"],
            ["manager-sokolov", "Менеджер · Соколов"],
            ["approver", "Руководитель продаж"],
            ["coordinator", "Координатор"],
            ["demo", "Демо · все действия"],
          ], state.role)}</select>
          <span class="role-caption">Демонстрация</span>
        </div></div>
      </header>
      <main>${content}<div class="footer-note">Дата демонстрации: 24.11.2026 · локальная версия с правками ТЗ · учебные данные в этом браузере</div></main></div></div>`;
  }

  function render() {
    document.querySelectorAll("details[data-fold]").forEach((node) => { ui.folds[node.dataset.fold] = node.open; });
    const focus = document.activeElement;
    const focusId = focus && focus.id ? focus.id : "";
    const selStart = focus && typeof focus.selectionStart === "number" ? focus.selectionStart : null;
    const selEnd = focus && typeof focus.selectionEnd === "number" ? focus.selectionEnd : null;
    const scroller = document.querySelector("main");
    const y = ui.scrollTop ? 0 : (scroller ? scroller.scrollTop : window.scrollY);
    const active = ui.page === "clients" || ui.page === "client" ? "clients" : ui.page === "wholesale" ? "wholesale" : ui.page === "placeholder" ? "" : "registry";
    document.getElementById("app").innerHTML = shell(page(), active);
    const next = document.querySelector("main");
    if (next) next.scrollTop = y;
    else window.scrollTo(0, y);
    ui.scrollTop = false;
    if (focusId) {
      const node = document.getElementById(focusId);
      if (node) {
        node.focus({ preventScroll: true });
        if (selStart != null && node.setSelectionRange) {
          try { node.setSelectionRange(selStart, selEnd); } catch (error) { /* number inputs */ }
        }
      }
    }
  }

  function page() {
    if (ui.page === "registry") {
      if (ui.tab === "prices-vat" || ui.tab === "prices") return pricesPage(true);
      if (ui.tab === "prices-net") return pricesPage(false);
      if (ui.tab === "logistics") return logisticsPage();
      return registryPage();
    }
    if (ui.page === "editor") return documentPage(ui.editing, true);
    if (ui.page === "decision") return documentPage(current(), false);
    if (ui.page === "clients") return clientsPage();
    if (ui.page === "client") return clientPage();
    if (ui.page === "wholesale") return wholesalePage();
    if (ui.page === "denied") return deniedPage();
    return placeholderPage();
  }

  function registryPage() {
    const rowsSource = visibleRecords();
    const filtered = rowsSource.filter((record) => {
      const status = displayStatus(record);
      const object = objectById(record.objectId);
      const hay = [record.number, object?.name, object?.city, record.clients.join(" "), record.lines.map((line) => line.product).join(" ")].join(" ");
      return textMatch(hay, ui.search)
        && textMatch(object?.name || "", ui.objectQuery)
        && textMatch(record.clients.join(" "), ui.clientQuery)
        && textMatch(record.lines.map((line) => line.product).join(" "), ui.productQuery)
        && (ui.filter === "Все статусы" || status === ui.filter)
        && (!ui.waiting || status === "На согласовании");
    });
    const empty = `<div class="empty"><b>Ничего не найдено</b>Смените фильтры в шапке таблицы или сбросьте их.</div>`;
    const scope = managerId() ? `Показаны только согласования менеджера ${esc(managers[managerId()])}.` : (ui.waiting ? "Сначала документы, которые ждут решения." : "Показаны все согласования.");
    const create = canManage() ? `<button class="btn text" data-action="create">+ Создать согласование</button>` : "";
    const showNew = state.role === "approver" || state.role === "demo";
    const body = filtered.map((record) => {
      const object = objectById(record.objectId);
      const mark = showNew && unseen(record) ? `<span class="new-dot" title="Новое поступление"></span>` : "";
      return `<tr class="click-row" data-action="open" data-arg="${arg(record.number)}">
        <td>${mark}<span class="link">${esc(record.number)}</span><br><small class="muted">ред. ${esc(record.revision || 1)}</small></td>
        <td>${esc(object?.name || "—")}</td>
        <td>${record.clients.map((name) => `<button class="link" data-action="open-client" data-arg="${arg(name)}">${esc(name)}</button>`).join('<span class="muted"> · </span>')}</td>
        <td>${esc(record.lines.map((line) => line.product).join(", ") || "—")}</td>
        <td>${tag(displayStatus(record))}</td>
      </tr>`;
    }).join("");
    return `${crumbs(["Согласование проектных цен"])}${pageHead("Согласование проектных цен", scope, create)}
      ${sectionTabs()}
      <section class="card"><div class="card-head"><h2>Реестр согласований</h2><span class="card-extra">${filtered.length} из ${rowsSource.length}</span></div>
      <div class="card-body">
      <div class="table-wrap"><table class="data-table"><thead><tr>
        <th class="col-filter"><span>Номер</span><input id="search" class="input" value="${esc(ui.search)}" placeholder="ЦР-0149"></th>
        <th class="col-filter"><span>Объект</span><input id="filter-object" class="input" value="${esc(ui.objectQuery)}" placeholder="Квартал"></th>
        <th class="col-filter"><span>Переработчики</span><input id="filter-client" class="input" value="${esc(ui.clientQuery)}" placeholder="Клиент"></th>
        <th class="col-filter"><span>Наш ассортимент</span><input id="filter-product" class="input" value="${esc(ui.productQuery)}" placeholder="Продукт"></th>
        <th class="col-filter"><span>Статус</span>
          <select id="status-filter" class="select">${["Все статусы", ...STATUSES].map((status) => `<option ${status === ui.filter ? "selected" : ""}>${esc(status)}</option>`).join("")}</select>
          <label class="switch"><input id="waiting" type="checkbox" ${ui.waiting ? "checked" : ""}><span>Ожидают решения</span></label>
          <button class="btn text" data-action="filter-reset" type="button">Сбросить</button>
        </th>
      </tr></thead>
      <tbody>${body || `<tr><td colspan="5">${empty}</td></tr>`}</tbody></table></div></div></section>`;
  }

  function sectionTabs() {
    return `<div class="tabs">
      <button class="tab ${ui.tab === "agreements" ? "active" : ""}" data-action="tab" data-arg="agreements">Согласования</button>
      <button class="tab ${ui.tab === "prices-vat" || ui.tab === "prices" ? "active" : ""}" data-action="tab" data-arg="prices-vat">Прайс с НДС</button>
      <button class="tab ${ui.tab === "prices-net" ? "active" : ""}" data-action="tab" data-arg="prices-net">Прайс без НДС</button>
      <button class="tab ${ui.tab === "logistics" ? "active" : ""}" data-action="tab" data-arg="logistics">Логистика</button>
    </div>`;
  }

  function pricesPage(withVat) {
    const listId = withVat ? "ru-vat" : "ru-net";
    const title = withVat ? "Прайс с НДС" : "Прайс без НДС";
    const source = priceLists[listId].source;
    const rows = Object.keys(products).map((name) => {
      const product = products[name];
      const cells = THICKNESS.map((thick) => `<td class="num">${money(standardPrice(name, listId, thick))}</td>`).join("");
      return `<tr><td><b>${esc(name)}</b><br><small class="muted">${esc(product.type)}</small></td>${cells}</tr>`;
    }).join("");
    return `${crumbs(["Согласование проектных цен", title])}${pageHead(title, `Салаватстекло · ${esc(source)} · ₽/м²`, "")}
      ${sectionTabs()}
      <section class="card"><div class="card-head"><h2>${esc(title)}</h2><span class="card-extra">толщина 4–12 мм</span></div>
      <div class="card-body"><div class="table-wrap"><table class="data-table matrix"><thead><tr><th>Продукт</th>${THICKNESS.map((thick) => `<th>${esc(thick)} мм</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="mini">Цены из PDF от 24.11.2025. В расчёте позиции берётся цена выбранной толщины, затем к сумме добавляются тара и логистика из вкладки «Логистика».</p></div></section>`;
  }

  function logisticsPage() {
    const autoRows = logisticsCatalog.auto.map((row) => {
      const plant = row.plants[PLANT_DEFAULT] || {};
      return `<tr><td>${esc(row.place)}</td><td>${qty(plant.km)}</td><td class="num">${money(plant.truck)}</td><td class="num">${money(plant.jumbo)}</td></tr>`;
    }).join("");
    const railRows = logisticsCatalog.rail.map((row) => {
      const plant = row.plants.Волга?.tariff != null ? row.plants.Волга : (row.plants.Каспий || {});
      const label = row.plants.Волга?.tariff != null ? "Волга" : "Каспий";
      return `<tr><td>${esc(row.station)}</td><td>${esc(row.road)}</td><td>${esc(label)}</td><td>${qty(plant.km)}</td><td class="num">${money(plant.tariff)}</td></tr>`;
    }).join("");
    return `${crumbs(["Согласование проектных цен", "Логистика"])}${pageHead("Логистика", `Транспортные затраты с 01.12.2026 · завод по умолчанию ${PLANT_DEFAULT}`, "")}
      ${sectionTabs()}
      <div class="notice plain">После выбора транспорта в карточке тариф подставляется сюда в расчёт цены: себестоимость м² × объём + тара + логистика рейса.</div>
      <section class="card"><div class="card-head"><h2>Автотранспорт · ${esc(PLANT_DEFAULT)}</h2><span class="card-extra">₽ за рейс без НДС</span></div>
      <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Город</th><th>км</th><th>Фура</th><th>Джамбо</th></tr></thead><tbody>${autoRows}</tbody></table></div></div></section>
      <section class="card"><div class="card-head"><h2>Железнодорожный транспорт РФ</h2></div>
      <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Станция</th><th>Дорога</th><th>Завод</th><th>км</th><th>Тариф</th></tr></thead><tbody>${railRows}</tbody></table></div>
      <p class="mini">Тара по умолчанию ${money(PACKAGING_DEFAULT)} ₽ на отгрузку. Загрузка рейса: фура ${LOAD_DEFAULT.truck} м², джамбо ${LOAD_DEFAULT.jumbo} м², ж/д ${LOAD_DEFAULT.rail} м².</p></div></section>`;
  }

  function wholesalePage() {
    return `${crumbs(["Оптовые согласования"])}${pageHead("Оптовые согласования", "", `<span class="stage-pill">Этап 2</span>`)}
      <section class="card"><div class="card-body"><div class="empty"><b>Оптовые согласования вынесены из проектных цен</b>Подробный процесс относится ко второму этапу. Сейчас здесь только место раздела в меню.</div></div></section>`;
  }

  function deniedPage() {
    return `${crumbs(["Согласование проектных цен"])}${pageHead("Согласование недоступно", "", `<button class="btn" data-action="registry">К реестру</button>`)}
      <section class="card"><div class="card-body"><div class="empty"><b>${esc(ui.deniedNumber || "Документ")} вам не открывается</b>Менеджер видит только свои согласования. Карточка по прямой ссылке и печатная форма тоже недоступны.</div></div></section>`;
  }

  function placeholderPage() {
    return `${pageHead(ui.placeholder || "Раздел", "", "")}<section class="card"><div class="card-body"><div class="empty"><b>Этот раздел не входит в согласование цен</b>В локальном макете он оставлен пустым.</div></div></section>`;
  }

  function rootClients() {
    return Object.entries(clients).filter(([, client]) => !client.parent);
  }

  function childClients(parentName) {
    return Object.entries(clients).filter(([, client]) => client.parent === parentName);
  }

  function clientsPage() {
    const query = ui.clientSearch;
    const matched = rootClients().filter(([name, client]) => {
      const kids = childClients(name).map(([childName, child]) => `${childName} ${child.city || ""} ${child.type || ""}`).join(" ");
      return textMatch(`${name} ${client.type || ""} ${client.city || ""} ${client.region || ""} ${kids}`, query);
    });
    const cards = matched.map(([name, client]) => {
      const kids = childClients(name);
      return `<button class="client-card" data-action="open-client" data-arg="${arg(name)}"><b>${esc(name)}</b><span>${esc(client.type)}</span><br><span>${esc(client.city || client.region)}</span>${kids.length ? `<br><span class="mini">филиалов: ${kids.length}</span>` : ""}</button>`;
    }).join("");
    return `${crumbs(["Клиенты"])}${pageHead("Клиенты", "Карточка клиента и филиалы как отдельные клиенты", `<button class="btn text" data-action="create-client">+ Новый клиент</button>`)}
      ${field("Поиск", `<input id="client-search" class="input" value="${esc(query)}" placeholder="Название, город, тип или филиал">`, "client-search")}
      <div class="client-list">${cards || `<div class="empty"><b>Никого не найдено</b>Смените запрос поиска.</div>`}</div>
      ${ui.clientForm ? clientCreateForm() : ""}`;
  }

  function clientCreateForm(parentName) {
    const parent = parentName || ui.branchParent || "";
    return `<section class="card"><div class="card-head"><h2>${parent ? "Новый филиал" : "Новый клиент"}</h2></div><div class="card-body">
      <div class="grid-3">
        ${field("Название", `<input id="new-client-name" class="input" value="${esc(ui.clientDraft?.name || "")}" placeholder="ООО «...»">`)}
        ${field("Тип", `<select id="new-client-type" class="select">${options([
          ["переработчик стекла", "переработчик стекла"],
          ["дистрибьютор", "дистрибьютор"],
          ["оконная компания", "оконная компания"],
          ["фасадная компания", "фасадная компания"],
          ["архитектурная компания", "архитектурная компания"],
          ["девелопер", "девелопер"],
          ["инжиниринговая компания", "инжиниринговая компания"],
        ], ui.clientDraft?.type || (clients[parent]?.type || "переработчик стекла"))}</select>`)}
        ${field("Город", `<input id="new-client-city" class="input" list="logistics-cities" value="${esc(ui.clientDraft?.city || "")}" placeholder="Екатеринбург">${datalistCities()}`)}
      </div>
      ${parent ? `<p class="mini">Филиал будет подвязан к клиенту «${esc(parent)}».</p>` : ""}
      <div class="actions" style="justify-content:flex-start;margin-top:12px">
        <button class="btn primary" data-action="save-client" data-arg="${arg(parent)}">Сохранить</button>
        <button class="btn ghost" data-action="cancel-client">Отмена</button>
      </div>
    </div></section>`;
  }

  function datalistCities() {
    return `<datalist id="logistics-cities">${logisticsCatalog.auto.map((row) => `<option value="${esc(row.place)}"></option>`).join("")}</datalist>`;
  }

  function clientPage() {
    const name = ui.client;
    const client = clients[name];
    if (!client) return clientsPage();
    const related = visibleRecords().filter((record) => record.clients.includes(name) || (record.participants || []).includes(name));
    const rows = related.map((record) => {
      const object = objectById(record.objectId);
      const role = record.clients.includes(name) ? "получатель цены" : "участник, без проектной цены";
      return `<tr><td><button class="link" data-action="open" data-arg="${arg(record.number)}">${esc(object?.name || record.number)}</button><br><small class="muted">${esc(record.number)}</small></td><td>${esc(role)}</td><td>по ${esc(dateText(record.due))}</td><td>${esc(record.lines.map((line) => line.product).join(", "))}</td><td>${tag(displayStatus(record))}</td></tr>`;
    }).join("");
    const kids = childClients(name).map(([childName, child]) => `<button class="chip" data-action="open-client" data-arg="${arg(childName)}">${esc(childName)} · ${esc(child.city || "")}</button>`).join(" ");
    const parentLink = client.parent ? `<p class="mini">Филиал клиента <button class="link" data-action="open-client" data-arg="${arg(client.parent)}">${esc(client.parent)}</button></p>` : "";
    return `${crumbs(["Клиенты", name])}${pageHead(name, `${esc(client.type)} · ${esc(client.city || client.region)}`, client.parent ? "" : `<button class="btn text" data-action="create-branch" data-arg="${arg(name)}">+ Филиал</button>`)}
      ${parentLink}
      <section class="card"><div class="card-head"><h2>Филиалы</h2></div>
      <div class="card-body">${kids || '<span class="muted">Филиалов пока нет. Новый филиал создаётся как отдельный клиент и подвязывается сюда.</span>'}${ui.branchParent === name ? clientCreateForm(name) : ""}</div></section>
      <section class="card"><div class="card-head"><h2>Город и точки</h2></div>
      <div class="card-body"><span class="tag">город · ${esc(client.city || "—")}</span> ${(client.branches || []).map((item) => `<span class="tag">${esc(item.kind === "station" ? "станция" : "город")} · ${esc(item.label)}</span> `).join("")}</div></section>
      <section class="card"><div class="card-head"><h2>Проектные согласования</h2><span class="card-extra">${related.length}</span></div>
      <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Объект</th><th>Роль в проекте</th><th>Срок</th><th>Ассортимент</th><th>Статус</th></tr></thead><tbody>${rows || '<tr><td colspan="5"><div class="empty">Своих согласований с этой организацией нет.</div></td></tr>'}</tbody></table></div></div></section>`;
  }

  function foldOpen(key, fallback) {
    return Object.prototype.hasOwnProperty.call(ui.folds, key) ? ui.folds[key] : Boolean(fallback);
  }

  function multiSelect(kind, label, selected, source, note, hideChips) {
    const open = ui.msOpen === kind;
    const query = open ? ui.msQuery : "";
    const available = source.filter((name) => !selected.includes(name) && lower(name).includes(lower(query)));
    const chips = hideChips ? "" : selected.map((name) => `<span class="chip ${kind === "participants" ? "quiet" : ""}">${esc(name)}<button type="button" data-action="${kind === "clients" ? "remove-client" : "remove-participant"}" data-arg="${arg(name)}" aria-label="Убрать ${esc(name)}">×</button></span>`).join("");
    const list = open ? `<div class="ms-list">${available.map((name) => `<button type="button" data-action="${kind === "clients" ? "add-client" : "add-participant"}" data-arg="${arg(name)}">${esc(name)}<br><small class="muted">${esc(clients[name].type)}</small></button>`).join("") || '<div class="mini" style="padding:8px">Никого не найдено</div>'}</div>` : "";
    return `<div class="field ms"><label>${label}</label><div class="ms-control">${chips}<input id="ms-${kind}" class="input" value="${esc(query)}" placeholder="Найти и выбрать" autocomplete="off" data-ms="${kind}"><button type="button" class="ms-toggle" data-action="toggle-ms" data-arg="${kind}" aria-label="Открыть список">▾</button></div>${list}${note ? `<span class="mini">${note}</span>` : ""}</div>`;
  }

  function documentActions(record, editable) {
    const status = displayStatus(record);
    const actions = [];
    actions.push(`<button class="btn ${ui.economy ? "primary" : "ghost"}" data-action="toggle-economy">${ui.economy ? "Скрыть экономику" : "Показать экономику"}</button>`);
    actions.push(`<button class="btn ghost" data-action="print" data-arg="internal">Печать</button>`);
    if (editable && canManageRecord(record)) actions.push(`<button class="btn ghost" data-action="save">Сохранить черновик</button>`);
    if (record.periodLocked && !record.isNew) actions.push(`<button class="btn ghost" data-action="toggle-extend">${ui.extending ? "Скрыть продление" : "Продлить согласование"}</button>`);
    if (!editable && (status === "Новое" || status === "На доработку") && canManageRecord(record)) {
      actions.push(`<button class="btn primary" data-action="edit">Редактировать</button>`);
    }
    if (editable && canManageRecord(record)) {
      actions.push(`<button class="btn primary" data-action="submit">${record.status === "На доработку" ? "Повторно отправить" : "Отправить"}</button>`);
    }
    if (!editable && status === "На согласовании" && canDecide()) {
      actions.push(`<button class="btn ghost" data-action="return">Вернуть</button>`);
      actions.push(`<button class="btn primary" data-action="approve">Утвердить</button>`);
    }
    return actions.join("");
  }

  function documentPage(record, editable) {
    if (!record) return deniedPage();
    if (!canSee(record)) return deniedPage();
    const object = objectById(record.objectId);
    const status = displayStatus(record);
    const errors = ui.errors.length ? `<div class="notice warning"><b>Проверьте форму</b><br>${ui.errors.map(esc).join("<br>")}</div>` : "";
    const coordinator = state.role === "coordinator" ? `<div class="notice warning">Координатор видит все документы и не меняет цену.</div>` : "";
    const subtitle = `${esc(record.number)} · ред. ${esc(record.revision || 1)} · ${esc(managers[record.owner] || "—")} · ${tag(status)}`;
    return `${crumbs(["Согласование проектных цен", record.number])}${pageHead(object?.name || "Новое согласование", subtitle, documentActions(record, editable))}
      ${errors}${coordinator}
      <div class="work solo"><div class="work-main">
        ${headerCard(record, editable)}
        ${linesCard(record, editable)}
        ${ui.economy ? economyCard(record) : ""}
        ${competitorsCard(record, editable)}
        ${historyCard(record)}
      </div></div>`;
  }

  function headerCard(record, editable) {
    const object = objectById(record.objectId);
    const list = listOf(record);
    const locked = record.periodLocked && !record.isNew;
    const objectControl = editable && !locked
      ? `<select id="object" class="select">${options([["", "Выберите объект"], ...objects.map((item) => [item.id, `${item.name} · ${item.city}`])], record.objectId)}</select>`
      : `<div class="ro"><b>${esc(object?.name || "Объект не выбран")}</b>${object ? `<span class="mini">${esc(object.city)}</span>` : ""}</div>`;
    const listControl = editable && record.status !== "Утверждено"
      ? `<select id="price-list" class="select">${options(Object.entries(priceLists).map(([id, item]) => [id, `${item.market} · ${item.vatLabel}`]), record.priceListId)}</select>`
      : `<div class="ro"><b>${esc(list.market)} · ${esc(list.vatLabel)}</b></div>`;
    const period = locked
      ? `<div class="ro span-2" style="display:block"><b>${esc(dateText(record.start))} — ${esc(dateText(record.due))}</b><span class="mini">${record.extension?.due ? `Продление запрошено до ${esc(dateText(record.extension.due))}, исходный срок сохранён.` : "Исходный срок"}</span></div>`
      : `${field("Срок — с", `<input id="start" type="date" class="input" value="${esc(record.start)}">`)}${field("Срок — по", `<input id="due" type="date" class="input" value="${esc(record.due)}">`)}`;
    const facts = object ? `<p class="mini">Город объекта ${esc(object.city)} · объём проекта ${qty(object.volume)} м² · ${esc(object.managers.join(", "))}. Точка доставки задаётся у переработчика.</p>` : "";
    const commentBody = editable
      ? `<textarea id="comment" class="textarea" maxlength="500" placeholder="Комментарий к объекту">${esc(record.comment || "")}</textarea>`
      : `<div class="ro"><b>${esc(record.comment || "—")}</b></div>`;
    const canEditDelivery = editable || (canManageRecord(record) && record.status !== "Утверждено" && displayStatus(record) !== "Архив");
    const participants = (record.participants || []).map((name) => `<span class="chip quiet">${esc(name)}</span>`).join(" ") || "—";
    return `<section class="card"><div class="card-head"><h2>Объект и прайс</h2><span class="card-extra">${esc(list.market)} · ${esc(list.vatLabel)}</span></div><div class="card-body">
      <div class="grid-3">
        ${field("Объект", objectControl)}
        ${field("Базовый прайс", listControl)}
        ${period}
      </div>
      ${facts}
      ${editable ? multiSelect("clients", "Переработчики стекла", record.clients, processors(), "Один набор цен. Город доставки у каждого свой.", true) : `<div class="field"><label>Переработчики стекла</label></div>`}
      ${deliveryLines(record, canEditDelivery)}
      <details class="fold" data-fold="comment" ${foldOpen("comment", record.comment) ? "open" : ""}><summary>Комментарий</summary><div class="fold-body">${commentBody}</div></details>
      <details class="fold" data-fold="participants" ${foldOpen("participants", false) ? "open" : ""}><summary>Участники проекта</summary><div class="fold-body">
        <p class="mini">Отметка не даёт проектную цену.</p>
        ${editable ? multiSelect("participants", "Кого отметить", record.participants || [], otherOrgs(), "") : `<div>${participants}</div>`}
      </div></details>
      ${extensionBlock(record, editable)}
    </div></section>`;
  }

  function extensionBlock(record, editable) {
    const saved = record.extension;
    const showForm = ui.extending;
    const dueValue = editable ? (record.extension?.due || "") : (ui.extensionDraft?.due || "");
    const commentValue = editable ? (record.extension?.comment || "") : (ui.extensionDraft?.comment || "");
    const savedText = saved?.due ? `<p class="mini">Запрос продления до <b>${esc(dateText(saved.due))}</b>${saved.comment ? ` · ${esc(saved.comment)}` : ""}. Исходный срок не заменён.</p>` : "";
    if (!record.periodLocked || record.isNew || (!showForm && !saved?.due)) return "";
    const form = showForm ? `<div class="grid-2" style="margin-top:10px">
      ${field("Новый срок — по", `<input id="extension-due" type="date" class="input" value="${esc(dueValue)}">`)}
      ${field("Комментарий к продлению", `<input id="extension-comment" class="input" value="${esc(commentValue)}" maxlength="240">`)}
    </div><p class="mini">Новый срок сохраняется как запрос и не заменяет исходный период.</p>${editable ? "" : `<button class="btn" data-action="save-extension">Сохранить продление</button>`}` : "";
    return `<div style="margin-top:14px">${savedText}${form}</div>`;
  }

  function deliveryLines(record, editable) {
    if (!record.clients.length) return `<p class="mini">Сначала выберите переработчиков стекла.</p>`;
    const rows = record.clients.map((name) => {
      const delivery = record.deliveries[name] || defaultDelivery(name);
      if (!delivery.place) delivery.place = clientCity(name);
      if (!delivery.plant) delivery.plant = PLANT_DEFAULT;
      if (delivery.packaging == null) delivery.packaging = PACKAGING_DEFAULT;
      const place = delivery.place || clientCity(name) || "город не задан";
      const spec = tariffLookup(name, delivery);
      const gap = spec.missing ? `<span class="reason">${esc(spec.short || spec.reason)}</span>` : `<span class="mini">${money(spec.tariff)} · ${esc(spec.plant || delivery.plant)}</span>`;
      const chip = `<span class="chip">${esc(name)} · ${esc(place)}${editable ? `<button type="button" data-action="remove-client" data-arg="${arg(name)}" aria-label="Убрать ${esc(name)}">×</button>` : ""}</span>`;
      if (!editable) return `<div class="delivery-row">${chip}<span class="mini">${esc(transportLabels[delivery.mode] || "")}</span>${gap}</div>`;
      return `<div class="delivery-row">${chip}
        <select class="select" data-delivery-mode="${esc(name)}">${options([["truck", "Фура"], ["jumbo", "Джамбо"], ["rail", "Железная дорога"]], delivery.mode)}</select>
        ${gap}</div>`;
    }).join("");
    return `<div class="delivery-list">${rows}</div>`;
  }

  function linesCard(record, editable) {
    const list = listOf(record);
    const active = activeLine(record);
    const showApproved = canSetPrice() || record.lines.some((line) => String(line.approved || "").trim());
    const editApproved = canSetPrice() && !editable && displayStatus(record) !== "Архив";
    const headers = ["Вид продукции", "Продукт", "Толщина", "Формат листа", "Объём, м²", "Предложение", "Предложение без НДС, ₽/м²"];
    if (showApproved) headers.push("Утверждённая цена");
    headers.push("");
    const rows = record.lines.map((line) => {
      const product = products[line.product] || {};
      const sameType = Object.keys(products).filter((name) => products[name].type === (products[line.product]?.type || line.type));
      const net = offerNet(line, record);
      const isActive = line.id === active?.id;
      const productCell = editable
        ? `<select class="select" data-line-type="${esc(line.id)}">${productTypes.map((type) => `<option ${type === product.type ? "selected" : ""}>${esc(type)}</option>`).join("")}</select>`
        : esc(product.type || "—");
      const nameCell = editable
        ? `<select class="select" data-line-product="${esc(line.id)}">${sameType.map((name) => `<option ${name === line.product ? "selected" : ""}>${esc(name)}</option>`).join("")}</select>`
        : esc(line.product);
      const thickCell = editable
        ? `<select class="select" data-line-thickness="${esc(line.id)}">${THICKNESS.map((value) => `<option ${value === String(line.thickness) ? "selected" : ""}>${esc(value)}</option>`).join("")}</select>`
        : `${esc(line.thickness)} мм`;
      const formatCell = editable
        ? `<select class="select" data-line-format="${esc(line.id)}">${FORMATS.map((value) => `<option ${value === line.format ? "selected" : ""}>${esc(value)}</option>`).join("")}</select>`
        : esc(line.format);
      const areaCell = editable ? `<input id="area-${esc(line.id)}" class="input" data-line-area="${esc(line.id)}" inputmode="decimal" value="${esc(line.area)}">` : `${qty(line.area)} м²`;
      const priceCell = editable ? `<input id="price-${esc(line.id)}" class="input" data-line-price="${esc(line.id)}" inputmode="decimal" value="${esc(line.price)}" placeholder="1180">` : money(line.price);
      const approvedCell = !showApproved ? "" : `<td>${editApproved
        ? `<input id="approved-${esc(line.id)}" class="input" data-approved="${esc(line.id)}" inputmode="decimal" value="${esc(line.approved || "")}" placeholder="Цена руководителя">`
        : (line.approved ? money(line.approved) : "—")}</td>`;
      const remove = editable && record.lines.length > 1 ? `<button class="link" data-action="remove-line" data-arg="${arg(line.id)}">Удалить</button>` : "";
      return `<tr class="${isActive ? "is-active" : ""}" data-action="select-line" data-arg="${arg(line.id)}"><td>${productCell}</td><td>${nameCell}</td><td>${thickCell}</td><td>${formatCell}</td><td>${areaCell}</td>
        <td>${priceCell}<br><small class="muted">база ${money(line.basePrice)} · ${esc(list.vatLabel)}</small></td>
        <td><div class="ro"><b data-net="${esc(line.id)}">${money(net)}</b></div></td>
        ${approvedCell}<td>${remove}</td></tr>`;
    }).join("");
    const rule = "Итоговая цена по клиенту: себестоимость м² × объём + тара + логистика рейса. Из‑за разной логистики итог у клиентов разный.";
    return `<section class="card"><div class="card-head"><h2>Позиции</h2><span class="card-extra">экономика ниже по всем строкам</span></div>
      <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr>${headers.map((title) => `<th>${title}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="mini">${rule}</p>
      ${editable ? `<button class="add-row btn text" data-action="add-line">+ Добавить позицию</button>` : ""}
    </div></section>`;
  }

  function positionAverage(record, product) {
    const region = objectById(record.objectId)?.region || "";
    const values = offerHistory.filter((item) => item.product === product && item.region === region).map((item) => item.offered);
    if (!values.length) return { avg: null, count: 0, region, text: "—", note: "нет средней" };
    const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
    return { avg, count: values.length, region, text: money(avg), note: `${values.length} набл.` };
  }

  function economyOf(line, record, clientName) {
    const calc = lineTotal(line, record, clientName);
    const baseNet = netOf(numOrNull(line.basePrice), listOf(record).withVat);
    const logisticsPerM2 = calc.logistics && calc.logistics.ok ? calc.logistics.perM2 : null;
    const packPerM2 = calc.area > 0 && calc.packaging != null ? calc.packaging / calc.area : null;
    const fca = calc.costM2 != null && logisticsPerM2 != null ? calc.costM2 - logisticsPerM2 : null;
    const margin = fca != null && packPerM2 != null && baseNet ? (fca - packPerM2 - baseNet) / baseNet : null;
    return Object.assign({}, calc, { baseNet, logisticsPerM2, packPerM2, fca, margin });
  }

  function marginText(value) {
    if (value == null || !Number.isFinite(value)) return "—";
    const percent = value * 100;
    const text = `${percent > 0 ? "+" : ""}${new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(percent)}%`;
    return `<span class="${percent < 0 ? "margin-neg" : "margin-pos"}">${text}</span>`;
  }

  function economyFormula() {
    return `<p class="mini">FCA = цена без НДС − логистика на м². Рентабельность = (FCA − тара на м² − прайс без НДС) / прайс без НДС.</p>`;
  }

  function clientAccent(index) {
    return ["#1a9ad4", "#3c9a62", "#e2a23a", "#7a6ad4", "#b45c7a"][index % 5];
  }

  function metricStack(main, sub, cls) {
    if (main == null || main === "") return `<span class="reason">—</span>`;
    return `<span class="${cls || ""}">${main}</span>${sub ? `<small class="muted">${sub}</small>` : ""}`;
  }

  function economyCard(record) {
    if (!record.lines.length) return "";
    const region = objectById(record.objectId)?.region || "регион не задан";
    const clients = record.clients;
    if (!clients.length) {
      return `<section class="card econ"><div class="card-body">
        <p class="econ-kicker">Экономика позиций</p>
        <p class="empty-clients">Сначала выберите переработчиков стекла.</p>
      </div></section>`;
    }
    const subCols = 4;
    const headClients = clients.map((name, index) => {
      const place = (record.deliveries[name] || defaultDelivery(name)).place || clientCity(name);
      return `<th class="client-head" colspan="${subCols}" style="--client-accent:${clientAccent(index)}"><b>${esc(name)}</b><small>${esc(place)}</small></th>`;
    }).join("");
    const subHeads = clients.map(() => `<th class="sub-head">Тара</th><th class="sub-head">Логистика</th><th class="sub-head">FCA</th><th class="sub-head group-end">Рент.</th>`).join("");
    const totals = clients.map(() => ({ pack: 0, logistics: 0, fcaSum: 0, fcaCount: 0, ok: true }));
    const body = record.lines.map((line, lineIndex) => {
      const stat = positionAverage(record, line.product);
      const cells = clients.map((name, index) => {
        const calc = economyOf(line, record, name);
        if (calc.packaging != null) totals[index].pack += calc.packaging;
        if (calc.logistics && calc.logistics.ok) totals[index].logistics += calc.logistics.tariff;
        else totals[index].ok = false;
        if (calc.fca != null) {
          totals[index].fcaSum += calc.fca;
          totals[index].fcaCount += 1;
        }
        const pack = calc.packaging == null
          ? metricStack(null)
          : metricStack(money(calc.packaging), calc.packPerM2 == null ? "" : `${money(calc.packPerM2)} ₽/м²`);
        const logistics = !calc.logistics || !calc.logistics.ok
          ? `<span class="reason">${esc(calc.reason || "нет тарифа")}</span>`
          : metricStack(money(calc.logistics.tariff), `${money(calc.logisticsPerM2)} ₽/м²`);
        const fca = calc.fca == null
          ? `<span class="reason">не рассчитано</span>`
          : metricStack(money(calc.fca), "₽/м²", "fca-val");
        return `<td class="num-cell">${pack}</td><td class="num-cell">${logistics}</td><td class="num-cell">${fca}</td><td class="num-cell group-end">${marginText(calc.margin)}</td>`;
      }).join("");
      return `<tr>
        <td class="col-product">
          <span class="product-art">Поз. ${lineIndex + 1} · средняя ${stat.text}</span>
          <span class="product-name">${esc(line.product)}</span>
          <span class="product-meta">${esc(line.thickness)} мм · ${esc(line.format)} · ${qty(line.area)} м²</span>
        </td>
        ${cells}
      </tr>`;
    }).join("");
    const foot = totals.map((item) => {
      const avgFca = item.fcaCount ? item.fcaSum / item.fcaCount : null;
      return `<td class="num-cell">${money(item.pack)}</td><td class="num-cell">${item.ok ? money(item.logistics) : "—"}</td><td class="num-cell"><span class="fca-val">${avgFca == null ? "—" : money(avgFca)}</span><small class="muted">средн. FCA</small></td><td class="num-cell group-end"></td>`;
    }).join("");
    return `<section class="card econ"><div class="card-body">
      <p class="econ-kicker">Экономика позиций</p>
      <p class="econ-meta">Средние цены · ${esc(region)}. Сравнение клиентов в одной таблице.</p>
      <div class="table-wrap"><table class="econ-matrix">
        <thead>
          <tr><th class="col-product">Наименование<br><span style="text-transform:none;letter-spacing:0;font-weight:500">Позиция / средняя</span></th>${headClients}</tr>
          <tr><th class="col-product"></th>${subHeads}</tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot><tr><td class="col-product">Итого · ${record.lines.length} поз.</td>${foot}</tr></tfoot>
      </table></div>
      ${economyFormula()}
    </div></section>`;
  }

  function competitorsCard(record, editable) {
    const line = activeLine(record);
    const rows = (record.competitorRows || []).filter((row) => row.lineId === line?.id);
    const body = rows.map((row) => {
      const glasses = competitorGlass[row.maker] || [];
      if (!editable) {
        return `<tr><td>${esc(row.maker)}</td><td>${esc(row.product)}</td><td>${esc(row.thickness)} мм</td><td>${esc(row.format)}</td><td>${money(row.price)}</td><td></td></tr>`;
      }
      return `<tr>
        <td><select class="select" data-comp-maker="${esc(row.id)}">${options(Object.keys(competitorGlass).map((name) => [name, name]), row.maker)}</select></td>
        <td><select class="select" data-comp-product="${esc(row.id)}">${options(glasses.map((name) => [name, name]), row.product)}</select></td>
        <td><select class="select" data-comp-thickness="${esc(row.id)}">${options(THICKNESS.map((value) => [value, value]), String(row.thickness))}</select></td>
        <td><select class="select" data-comp-format="${esc(row.id)}">${options(FORMATS.map((value) => [value, value]), row.format)}</select></td>
        <td><input id="comp-${esc(row.id)}" class="input" data-comp-price="${esc(row.id)}" inputmode="decimal" value="${esc(row.price)}"></td>
        <td><button class="link" data-action="remove-competitor" data-arg="${arg(row.id)}">Удалить</button></td>
      </tr>`;
    }).join("");
    return `<section class="card"><div class="card-head"><h2>Предложения конкурентов</h2><span class="card-extra">${esc(line?.product || "")}</span></div>
      <div class="card-body">${body ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Конкурент</th><th>Стекло конкурента</th><th>Толщина</th><th>Формат</th><th>Цена, ₽/м²</th><th></th></tr></thead><tbody>${body}</tbody></table></div>` : `<p class="muted">Для этой позиции предложений нет.</p>`}
      ${editable ? `<button class="btn text" data-action="add-competitor">+ Добавить конкурента</button>` : ""}</div></section>`;
  }

  function historyCard(record) {
    const events = (record.history || []).map((event) => `<div class="event"><time>${esc(event.at)}</time><b>${esc(event.title)}</b><small>${esc(event.text)}</small></div>`).join("");
    const quote = record.returnComment ? `<p class="quote">«${esc(record.returnComment)}»</p>` : "";
    return `<details class="fold" data-fold="history" ${foldOpen("history", false) ? "open" : ""}><summary>Маршрут и история</summary><div class="fold-body">${quote}<div class="timeline">${events || '<div class="empty">История появится после сохранения.</div>'}</div></div></details>`;
  }

  function openRecord(number) {
    const record = state.records.find((item) => item.number === number);
    ui.errors = [];
    ui.extending = false;
    ui.economy = false;
    ui.moreOpen = false;
    ui.breakdown = "";
    ui.msOpen = "";
    if (!record) {
      toast("Такого согласования нет");
      return;
    }
    location.hash = `#/doc/${encodeURIComponent(number)}`;
    if (!canSee(record)) {
      ui.page = "denied";
      ui.deniedNumber = number;
      ui.currentNumber = "";
      ui.scrollTop = true;
      render();
      return;
    }
    if ((state.role === "approver" || state.role === "demo") && record.unseenByApprover) {
      record.unseenByApprover = false;
      save();
    }
    ui.currentNumber = number;
    ui.activeLineId = record.activeLineId;
    ui.extensionDraft = { due: record.extension?.due || "", comment: record.extension?.comment || "" };
    const status = displayStatus(record);
    if ((record.status === "Новое" || record.status === "На доработку") && canManageRecord(record) && status !== "Архив") {
      ui.editing = deepCopy(record);
      ui.page = "editor";
      ui.dirty = false;
      ui.economy = true;
    } else {
      ui.editing = null;
      ui.page = "decision";
      ui.economy = true;
    }
    ui.scrollTop = true;
    render();
  }

  function validate(record) {
    const errors = [];
    if (!record.objectId) errors.push("Выберите объект из справочника.");
    if (!priceLists[record.priceListId]) errors.push("Выберите базовый прайс.");
    if (!record.periodLocked || record.isNew) {
      if (!record.start || !record.due) errors.push("Укажите один срок реализации.");
      if (record.start && record.due && record.start > record.due) errors.push("Дата начала позже даты окончания.");
    }
    if (!record.clients.length) errors.push("Выберите хотя бы одного переработчика стекла.");
    record.clients.forEach((name) => {
      const delivery = record.deliveries[name];
      const spec = tariffLookup(name, delivery);
      if (!delivery?.pointId || spec.reason?.includes("не выбраны") || spec.reason?.includes("нужна станция") || spec.reason?.includes("нужен город")) {
        errors.push(spec.reason || `${name}: укажите точку доставки.`);
      }
    });
    record.lines.forEach((line, index) => {
      const label = line.product || `строка ${index + 1}`;
      if (!products[line.product]) errors.push(`${label}: выберите продукт.`);
      if (!THICKNESS.includes(String(line.thickness))) errors.push(`${label}: выберите толщину.`);
      if (!FORMATS.includes(line.format)) errors.push(`${label}: выберите формат листа.`);
      if (!(numOrNull(line.area) > 0)) errors.push(`${label}: объём должен быть больше нуля.`);
      if (!(numOrNull(line.price) > 0)) errors.push(`${label}: укажите предлагаемую цену.`);
    });
    (record.competitorRows || []).forEach((row, index) => {
      const glasses = competitorGlass[row.maker] || [];
      if (!glasses.includes(row.product)) errors.push(`Конкурент ${index + 1}: выберите стекло из перечня ${row.maker}.`);
      if (!FORMATS.includes(row.format)) errors.push(`Конкурент ${index + 1}: выберите формат.`);
      if (!(numOrNull(row.price) > 0)) errors.push(`Конкурент ${index + 1}: укажите цену.`);
    });
    if (record.extension && (record.extension.due || record.extension.comment)) {
      if (!record.extension.due) errors.push("Для продления укажите новый срок.");
      else if (record.due && record.extension.due <= record.due) errors.push("Новый срок должен быть позже исходного окончания.");
    }
    return errors;
  }

  function persist(status) {
    const errors = validate(ui.editing);
    ui.errors = errors;
    if (errors.length) {
      render();
      window.scrollTo(0, 0);
      return false;
    }
    const record = deepCopy(ui.editing);
    record.status = status;
    record.periodLocked = true;
    record.isNew = false;
    record.activeLineId = ui.activeLineId || record.activeLineId;
    const index = state.records.findIndex((item) => item.number === record.number);
    if (index >= 0) state.records[index] = record;
    else state.records.unshift(record);
    save();
    ui.editing = deepCopy(record);
    ui.dirty = false;
    ui.currentNumber = record.number;
    return true;
  }

  function applyObject(record, objectId) {
    const object = objectById(objectId);
    record.objectId = objectId;
    if (!object) return;
    record.clients = [...object.processors];
    record.participants = [...object.participants];
    record.deliveries = {};
    record.clients.forEach((name) => { record.deliveries[name] = defaultDelivery(name); });
  }

  function applyPriceList(record, listId) {
    if (record.priceListId === listId) return;
    const hasPrice = record.lines.some((line) => String(line.price).trim() !== "");
    if (hasPrice && !window.confirm("Сменить прайс и пересчитать базовую цену и предложение без НДС в этом черновике?")) return;
    record.priceListId = listId;
    record.lines.forEach((line) => {
      line.basePrice = publishedPrice(line.product, listId, line.thickness);
      line.priceRevision = state.priceBooks.approvedRevision;
      line.frozenNet = null;
    });
  }

  function ensureDelivery(record, name) {
    const currentDelivery = record.deliveries[name] || defaultDelivery(name);
    const branches = clients[name]?.branches || [];
    const kind = currentDelivery.mode === "rail" ? "station" : "city";
    const allowed = branches.filter((item) => item.kind === kind);
    if (!allowed.some((item) => item.id === currentDelivery.pointId)) currentDelivery.pointId = allowed[0]?.id || "";
    currentDelivery.place = currentDelivery.mode === "rail"
      ? (allowed.find((item) => item.id === currentDelivery.pointId)?.label || clientCity(name))
      : (clientCity(name) || allowed[0]?.label || "");
    currentDelivery.plant = currentDelivery.plant || PLANT_DEFAULT;
    if (currentDelivery.packaging == null) currentDelivery.packaging = PACKAGING_DEFAULT;
    record.deliveries[name] = currentDelivery;
  }

  function saveClient(parentName) {
    const name = String(document.getElementById("new-client-name")?.value || ui.clientDraft?.name || "").trim();
    const type = document.getElementById("new-client-type")?.value || ui.clientDraft?.type || "переработчик стекла";
    const city = String(document.getElementById("new-client-city")?.value || ui.clientDraft?.city || "").trim();
    if (!name) return toast("Укажите название клиента");
    if (clients[name]) return toast("Такой клиент уже есть");
    if (!city) return toast("Укажите город");
    const parent = parentName || ui.branchParent || null;
    clients[name] = {
      type,
      region: clients[parent]?.region || "Россия",
      city,
      parent: parent || null,
      branches: [{ id: lower(city).replace(/\s+/g, "-"), kind: "city", label: city }],
    };
    state.clients = deepCopy(clients);
    save();
    ui.clientForm = false;
    ui.branchParent = "";
    ui.client = name;
    ui.page = "client";
    ui.scrollTop = true;
    render();
    toast(parent ? "Филиал создан и подвязан к клиенту" : "Клиент создан");
  }

  function onClick(event) {
    const node = event.target.closest("[data-action]");
    if (!node) return;
    const action = node.dataset.action;
    const value = readArg(node);
    if (action === "select-line") {
      if (event.target.closest("input, select, button, textarea")) return;
      const host = working();
      ui.activeLineId = value;
      if (host) host.activeLineId = value;
      if (ui.page === "editor") ui.dirty = true;
      ui.moreOpen = false;
      render();
      return;
    }
    if (action === "toggle-more") { ui.moreOpen = !ui.moreOpen; render(); return; }
    if (action === "toggle-filters") { ui.filtersOpen = !ui.filtersOpen; render(); return; }
    if (action === "toggle-breakdown") { ui.breakdown = ui.breakdown === value ? "" : value; render(); return; }
    if (action !== "print-kind" && action !== "print-system" && action !== "print-close") ui.moreOpen = false;
    if (action === "registry") return navigate("registry");
    if (action === "clients") return navigate("clients");
    if (action === "wholesale") return navigate("wholesale");
    if (action === "placeholder") {
      ui.page = "placeholder";
      ui.placeholder = value;
      ui.scrollTop = true;
      render();
      return;
    }
    if (action === "tab") {
      ui.page = "registry";
      ui.tab = ["prices-vat", "prices-net", "logistics", "prices"].includes(value) ? value : "agreements";
      render();
      return;
    }
    if (action === "create-client") {
      ui.clientForm = true;
      ui.branchParent = "";
      ui.clientDraft = { name: "", type: "переработчик стекла", city: "" };
      ui.page = "clients";
      render();
      return;
    }
    if (action === "create-branch") {
      ui.branchParent = value;
      ui.clientForm = false;
      ui.clientDraft = { name: "", type: clients[value]?.type || "переработчик стекла", city: "" };
      ui.client = value;
      ui.page = "client";
      render();
      return;
    }
    if (action === "cancel-client") {
      ui.clientForm = false;
      ui.branchParent = "";
      render();
      return;
    }
    if (action === "save-client") return saveClient(value);
    if (action === "reset") {
      if (!window.confirm("Вернуть учебные согласования и стереть локальные правки этого макета?")) return;
      clients = seedClients();
      state = seed();
      save();
      ui = freshUi();
      location.hash = "";
      render();
      toast("Учебные данные восстановлены");
      return;
    }
    if (action === "filter-reset") {
      ui.search = "";
      ui.objectQuery = "";
      ui.clientQuery = "";
      ui.productQuery = "";
      ui.filter = "Все статусы";
      ui.waiting = state.role === "approver";
      ui.filtersOpen = false;
      render();
      return;
    }
    if (action === "create") return createRecord();
    if (action === "open") return openRecord(value);
    if (action === "open-client") {
      ui.client = value;
      ui.page = "client";
      ui.scrollTop = true;
      render();
      return;
    }
    if (action === "edit") {
      const record = current();
      if (!record || !canManageRecord(record)) return toast("Редактирование доступно менеджеру этого документа");
      ui.editing = deepCopy(record);
      ui.page = "editor";
      ui.economy = true;
      ui.dirty = false;
      ui.scrollTop = true;
      render();
      return;
    }
    if (action === "save") return saveDraft();
    if (action === "submit") return submitDraft();
    if (action === "approve") return approveRecord();
    if (action === "return") return openReturn();
    if (action === "add-line") return addLine();
    if (action === "remove-line") return removeLine(value);
    if (action === "add-competitor") return addCompetitor();
    if (action === "remove-competitor") return removeCompetitor(value);
    if (action === "toggle-economy") { ui.economy = !ui.economy; render(); return; }
    if (action === "toggle-extend") { ui.extending = !ui.extending; render(); return; }
    if (action === "toggle-ms") {
      ui.msOpen = ui.msOpen === value ? "" : value;
      ui.msQuery = "";
      render();
      return;
    }
    if (action === "add-client") return addClient(value);
    if (action === "remove-client") return removeClient(value);
    if (action === "add-participant") return addParticipant(value);
    if (action === "remove-participant") return removeParticipant(value);
    if (action === "print") { render(); return openPrint(value === "client" ? "client" : "internal"); }
    if (action === "print-kind") return openPrint(value === "client" ? "client" : "internal");
    if (action === "print-close") { document.getElementById("print").classList.remove("open"); return; }
    if (action === "print-system") {
      document.body.classList.add("printing");
      window.addEventListener("afterprint", () => document.body.classList.remove("printing"), { once: true });
      window.print();
      return;
    }
    if (action === "approve-draft") return approveDraft();
    if (action === "save-extension") return saveExtension();
  }

  function navigate(page) {
    if (ui.dirty && !window.confirm("Есть несохранённые изменения. Уйти со страницы?")) return;
    ui.dirty = false;
    ui.errors = [];
    ui.page = page;
    ui.scrollTop = true;
    if (page === "registry") location.hash = "";
    if (page === "wholesale") location.hash = "#/wholesale";
    if (page === "clients") location.hash = "#/clients";
    render();
  }

  function createRecord() {
    if (!canManage()) return toast("Создание доступно менеджеру");
    const max = Math.max(0, ...state.records.map((record) => Number(String(record.number).replace(/\D/g, "")) || 0));
    const owner = state.role === "manager-sokolov" ? "sokolov" : "orlova";
    const listId = "ru-vat";
    const created = lineDraft("Standart ST Plus", listId, { area: "", price: "", format: "3210 × 2550 мм", basePrice: publishedPrice("Standart ST Plus", listId, "6") });
    ui.editing = {
      number: `ЦР-${String(max + 1).padStart(4, "0")}`,
      owner, objectId: "", priceListId: listId,
      start: "2026-12-01", due: "2027-03-31", comment: "",
      clients: [], participants: [], deliveries: {},
      status: "Новое", revision: 1, periodLocked: false, isNew: true, extension: null,
      unseenByApprover: false, lines: [created], activeLineId: created.id, competitorRows: [], history: [],
    };
    ui.page = "editor";
    ui.economy = true;
    ui.moreOpen = false;
    ui.dirty = false;
    ui.errors = [];
    ui.currentNumber = ui.editing.number;
    ui.activeLineId = created.id;
    ui.scrollTop = true;
    render();
  }

  function saveDraft() {
    if (!ui.editing || !canManageRecord(ui.editing)) return toast("Сохранение доступно менеджеру документа");
    const keep = ui.editing.status === "На доработку" ? "На доработку" : "Новое";
    if (persist(keep)) {
      ui.page = "registry";
      ui.scrollTop = true;
      render();
      toast("Черновик сохранён в этом браузере");
    }
  }

  function submitDraft() {
    if (!ui.editing || !canManageRecord(ui.editing)) return toast("Отправка доступна менеджеру документа");
    const returned = ui.editing.status === "На доработку";
    if (returned) ui.editing.revision = (ui.editing.revision || 1) + 1;
    ui.editing.history = ui.editing.history || [];
    ui.editing.history.unshift({
      at: nowLabel(),
      title: returned ? "Менеджер отправил исправления" : "Отправлено на согласование",
      text: `${managers[ui.editing.owner] || "Менеджер"} · редакция ${ui.editing.revision || 1}`,
    });
    ui.editing.unseenByApprover = true;
    if (persist("На согласовании")) {
      ui.page = "decision";
      ui.editing = null;
      ui.scrollTop = true;
      render();
      toast("Документ поступил руководителю");
    }
  }

  function approveRecord() {
    const record = current();
    if (!record || !canDecide()) return toast("Решение доступно руководителю");
    record.status = "Утверждено";
    record.unseenByApprover = false;
    record.lines.forEach((line) => { line.frozenNet = netOf(numOrNull(line.price), listOf(record).withVat); });
    record.history = record.history || [];
    record.history.unshift({ at: nowLabel(), title: "Цена утверждена", text: `${roleLabel()} · редакция ${record.revision || 1}` });
    save();
    render();
    toast("Цена утверждена");
  }

  function openReturn() {
    if (!canDecide()) return toast("Возврат доступен руководителю");
    const modal = document.getElementById("modal");
    modal.classList.add("open");
    modal.innerHTML = `<div class="modal"><div class="modal-head"><h2>Вернуть на доработку</h2><button class="btn small ghost" data-close-modal>×</button></div>
      <div class="modal-body"><p>Отдельного статуса отказа нет. Документ вернётся менеджеру со статусом «На доработку».</p>
      ${field("Комментарий", `<textarea id="return-comment" class="textarea" maxlength="500"></textarea><div id="return-error" class="error-text"></div>`)}</div>
      <div class="modal-foot"><button class="btn" data-close-modal>Отмена</button><button class="btn primary" id="return-confirm">Вернуть</button></div></div>`;
    modal.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => modal.classList.remove("open")));
    document.getElementById("return-confirm").addEventListener("click", () => {
      const text = document.getElementById("return-comment").value.trim();
      if (!text) {
        document.getElementById("return-error").textContent = "Комментарий обязателен.";
        return;
      }
      const record = current();
      record.status = "На доработку";
      record.returnComment = text;
      record.unseenByApprover = false;
      record.history = record.history || [];
      record.history.unshift({ at: nowLabel(), title: "Возвращено на доработку", text });
      save();
      modal.classList.remove("open");
      render();
      toast("Возвращено на доработку");
    });
  }

  function addLine() {
    if (!ui.editing) return;
    const created = lineDraft("Standart ST Plus", ui.editing.priceListId, { area: "", price: "", basePrice: publishedPrice("Standart ST Plus", ui.editing.priceListId, "6") });
    created.priceRevision = state.priceBooks.approvedRevision;
    ui.editing.lines.push(created);
    ui.editing.activeLineId = created.id;
    ui.activeLineId = created.id;
    ui.dirty = true;
    render();
  }
  function removeLine(id) {
    if (!ui.editing) return;
    ui.editing.lines = ui.editing.lines.filter((line) => line.id !== id);
    ui.editing.competitorRows = (ui.editing.competitorRows || []).filter((row) => row.lineId !== id);
    ui.editing.activeLineId = ui.editing.lines[0]?.id || "";
    ui.activeLineId = ui.editing.activeLineId;
    ui.dirty = true;
    render();
  }
  function addCompetitor() {
    if (!ui.editing) return;
    const line = activeLine(ui.editing);
    const maker = "Larta";
    ui.editing.competitorRows = ui.editing.competitorRows || [];
    ui.editing.competitorRows.push({
      id: "c" + Date.now(),
      lineId: line.id,
      maker,
      product: competitorGlass[maker][0],
      thickness: String(line.thickness || "6"),
      format: line.format || FORMATS[1],
      price: "",
    });
    ui.dirty = true;
    render();
  }
  function removeCompetitor(id) {
    if (!ui.editing) return;
    ui.editing.competitorRows = ui.editing.competitorRows.filter((row) => row.id !== id);
    ui.dirty = true;
    render();
  }
  function addClient(name) {
    const record = ui.editing;
    if (!record || record.clients.includes(name)) return;
    record.clients.push(name);
    record.deliveries[name] = defaultDelivery(name);
    ui.msOpen = "clients";
    ui.dirty = true;
    render();
  }
  function removeClient(name) {
    const record = ui.editing;
    if (!record) return;
    record.clients = record.clients.filter((item) => item !== name);
    delete record.deliveries[name];
    ui.dirty = true;
    render();
  }
  function addParticipant(name) {
    const record = ui.editing;
    if (!record) return;
    record.participants = record.participants || [];
    if (!record.participants.includes(name)) record.participants.push(name);
    ui.msOpen = "participants";
    ui.dirty = true;
    render();
  }
  function removeParticipant(name) {
    if (!ui.editing) return;
    ui.editing.participants = (ui.editing.participants || []).filter((item) => item !== name);
    ui.dirty = true;
    render();
  }
  function saveExtension() {
    const record = current();
    if (!record) return;
    const due = ui.extensionDraft?.due || "";
    const comment = ui.extensionDraft?.comment || "";
    if (!due) return toast("Укажите новый срок");
    if (record.due && due <= record.due) return toast("Новый срок должен быть позже исходного окончания");
    record.extension = { due, comment, at: nowLabel() };
    record.history = record.history || [];
    record.history.unshift({ at: nowLabel(), title: "Запрошено продление", text: `До ${dateText(due)}. Исходный срок сохранён.` });
    save();
    ui.extending = true;
    render();
    toast("Запрос продления сохранён отдельно от исходного срока");
  }
  function approveDraft() {
    const draft = state.priceBooks.draft;
    if (!draft || !canDecide()) return toast("Утверждение прайса доступно руководителю");
    const value = numOrNull(draft.value);
    if (!(value > 0)) return toast("В черновике нет цены");
    state.priceBooks.deltas = state.priceBooks.deltas.filter((item) => !(item.product === draft.product && item.listId === draft.listId));
    state.priceBooks.deltas.push({ product: draft.product, listId: draft.listId, value });
    state.priceBooks.approvedRevision += 1;
    state.priceBooks.history.unshift({ at: nowLabel(), title: `Утверждена редакция ${state.priceBooks.approvedRevision}`, text: `${draft.product}: ${money(value)} ₽/м². Прежние согласования держат свою базу.` });
    state.priceBooks.draft = null;
    save();
    render();
    toast("Новая редакция опубликована для следующих документов");
  }

  function onChange(event) {
    const target = event.target;
    if (target.id === "role") {
      if (ui.dirty && !window.confirm("Сменить роль и закрыть несохранённую форму?")) {
        target.value = state.role;
        return;
      }
      ui.dirty = false;
      const previousRole = state.role;
      const nextRole = target.value;
      if (nextRole === "approver") ui.waiting = true;
      else if (previousRole === "approver") ui.waiting = false;
      state.role = nextRole;
      save();
      if (ui.page === "editor" || ui.page === "decision" || ui.page === "denied") {
        const record = state.records.find((item) => item.number === (ui.editing?.number || ui.currentNumber || ui.deniedNumber));
        if (record) return openRecord(record.number);
        ui.page = "registry";
      }
      render();
      return;
    }
    if (target.id === "status-filter") { ui.filter = target.value; render(); return; }
    if (target.id === "waiting") { ui.waiting = target.checked; render(); return; }
    const record = ui.page === "editor" ? ui.editing : null;
    if (target.id === "object" && record) { applyObject(record, target.value); ui.dirty = true; render(); return; }
    if (target.id === "price-list" && record) { applyPriceList(record, target.value); ui.dirty = true; render(); return; }
    if (target.id === "start" && record) { record.start = target.value; ui.dirty = true; return; }
    if (target.id === "due" && record) { record.due = target.value; ui.dirty = true; return; }
    if (target.id === "extension-due") {
      if (record) { record.extension = record.extension || { due: "", comment: "" }; record.extension.due = target.value; ui.dirty = true; }
      else { ui.extensionDraft = ui.extensionDraft || { due: "", comment: "" }; ui.extensionDraft.due = target.value; }
      return;
    }
    if (target.dataset.lineType && record) {
      const line = record.lines.find((item) => item.id === target.dataset.lineType);
      const next = Object.keys(products).find((name) => products[name].type === target.value);
      if (line && next) { line.product = next; line.thickness = products[next].thickness; line.basePrice = publishedPrice(next, record.priceListId, line.thickness); }
      ui.dirty = true; render(); return;
    }
    if (target.dataset.lineProduct && record) {
      const line = record.lines.find((item) => item.id === target.dataset.lineProduct);
      if (line) { line.product = target.value; line.thickness = products[target.value].thickness; line.basePrice = publishedPrice(target.value, record.priceListId, line.thickness); }
      ui.dirty = true; render(); return;
    }
    if (target.dataset.lineThickness && record) {
      const line = record.lines.find((item) => item.id === target.dataset.lineThickness);
      if (line) {
        line.thickness = target.value;
        line.basePrice = publishedPrice(line.product, record.priceListId, line.thickness);
      }
      ui.dirty = true; render(); return;
    }
    if (target.dataset.lineFormat && record) {
      const line = record.lines.find((item) => item.id === target.dataset.lineFormat);
      if (line) line.format = target.value;
      ui.dirty = true; return;
    }
    if (target.dataset.deliveryMode) {
      const host = record || current();
      if (!host) return;
      host.deliveries[target.dataset.deliveryMode] = host.deliveries[target.dataset.deliveryMode] || defaultDelivery(target.dataset.deliveryMode);
      host.deliveries[target.dataset.deliveryMode].mode = target.value;
      ensureDelivery(host, target.dataset.deliveryMode);
      if (record) ui.dirty = true; else save();
      render(); return;
    }
    if (target.dataset.deliveryPoint) {
      const host = record || current();
      if (!host) return;
      host.deliveries[target.dataset.deliveryPoint].pointId = target.value;
      if (record) ui.dirty = true; else save();
      render(); return;
    }
    if (target.dataset.compMaker && record) {
      const row = record.competitorRows.find((item) => item.id === target.dataset.compMaker);
      if (row) { row.maker = target.value; if (!(competitorGlass[row.maker] || []).includes(row.product)) row.product = competitorGlass[row.maker][0]; }
      ui.dirty = true; render(); return;
    }
    if (target.dataset.compProduct && record) {
      const row = record.competitorRows.find((item) => item.id === target.dataset.compProduct);
      if (row) row.product = target.value;
      ui.dirty = true; render(); return;
    }
    if (target.dataset.compThickness && record) {
      const row = record.competitorRows.find((item) => item.id === target.dataset.compThickness);
      if (row) row.thickness = target.value;
      ui.dirty = true; render(); return;
    }
    if (target.dataset.compFormat && record) {
      const row = record.competitorRows.find((item) => item.id === target.dataset.compFormat);
      if (row) row.format = target.value;
      ui.dirty = true; return;
    }
    if (target.id === "compare-line" || target.id === "economy-line") {
      const host = working();
      ui.activeLineId = target.value;
      if (host) host.activeLineId = target.value;
      if (record) ui.dirty = true;
      render(); return;
    }
  }

  function onInput(event) {
    const target = event.target;
    if (target.id === "new-client-name" || target.id === "new-client-city") {
      ui.clientDraft = ui.clientDraft || {};
      if (target.id === "new-client-name") ui.clientDraft.name = target.value;
      if (target.id === "new-client-city") ui.clientDraft.city = target.value;
      return;
    }
    if (target.id === "search") { ui.search = target.value; render(); return; }
    if (target.id === "client-search") { ui.clientSearch = target.value; render(); return; }
    if (target.id === "filter-object") { ui.objectQuery = target.value; render(); return; }
    if (target.id === "filter-client") { ui.clientQuery = target.value; render(); return; }
    if (target.id === "filter-product") { ui.productQuery = target.value; render(); return; }
    if (target.id === "comment" && ui.editing) { ui.editing.comment = target.value; ui.dirty = true; return; }
    if (target.id === "extension-comment") {
      if (ui.editing) { ui.editing.extension = ui.editing.extension || { due: "", comment: "" }; ui.editing.extension.comment = target.value; ui.dirty = true; }
      else { ui.extensionDraft = ui.extensionDraft || {}; ui.extensionDraft.comment = target.value; }
      return;
    }
    if (target.id === "draft-price" && state.priceBooks.draft) { state.priceBooks.draft.value = target.value; save(); return; }
    if (target.dataset.ms) { ui.msOpen = target.dataset.ms; ui.msQuery = target.value; render(); return; }
    if (target.dataset.linePrice && ui.editing) {
      const line = ui.editing.lines.find((item) => item.id === target.dataset.linePrice);
      if (line) line.price = target.value;
      ui.dirty = true;
      const net = line ? offerNet(line, ui.editing) : null;
      if (ui.economy) { render(); return; }
      const cell = line ? document.querySelector(`[data-net="${CSS.escape(line.id)}"]`) : null;
      if (cell) cell.textContent = money(net);
      return;
    }
    if (target.dataset.lineArea && ui.editing) {
      const line = ui.editing.lines.find((item) => item.id === target.dataset.lineArea);
      if (line) line.area = target.value;
      ui.dirty = true;
      if (ui.economy) render();
      return;
    }
    if (target.dataset.approved) {
      const record = current();
      const line = record?.lines.find((item) => item.id === target.dataset.approved);
      if (!line || !canSetPrice()) return;
      line.approved = target.value;
      save();
      if (ui.economy) render();
      return;
    }
    if (target.dataset.compPrice && ui.editing) {
      const row = ui.editing.competitorRows.find((item) => item.id === target.dataset.compPrice);
      if (row) row.price = target.value;
      ui.dirty = true;
    }
  }

  function openPrint(kind) {
    const record = ui.page === "editor" ? ui.editing : current();
    if (!record || !canSee(record)) return toast("Печатная форма этого согласования вам недоступна");
    const object = objectById(record.objectId);
    const list = listOf(record);
    const internal = kind !== "client";
    const lineRows = record.lines.map((line) => {
      const basis = basisOf(line, record);
      if (!internal) {
        return `<tr><td>${esc(line.product)}<br>${esc(line.thickness)} мм · ${esc(line.format)}</td><td class="num">${qty(line.area)}</td><td class="num">${money(basis.gross)} ${esc(list.vatLabel)}</td><td class="num">${money(basis.net)}</td></tr>`;
      }
      return `<tr><td>${esc(line.product)}<br>${esc(line.thickness)} мм · ${esc(line.format)}</td><td class="num">${qty(line.area)}</td><td class="num">${money(line.basePrice)}</td><td class="num">${money(line.price)}</td><td class="num">${money(offerNet(line, record))}</td><td class="num">${line.approved ? money(line.approved) : "—"}</td></tr>`;
    }).join("");
    const economyRows = internal ? record.lines.flatMap((line) => record.clients.map((name) => {
      const result = deliveryResult(tariffLookup(name, record.deliveries[name]));
      const basis = basisOf(line, record);
      const fca = result.ok && basis.net != null ? basis.net - result.perM2 : null;
      return `<tr><td>${esc(line.product)}</td><td>${esc(name)}</td><td>${esc(result.point || branchOf(name, record.deliveries[name]?.pointId)?.label || "—")}</td><td>${esc(result.mode || transportLabels[record.deliveries[name]?.mode] || "—")}</td><td class="num">${result.ok ? `${money(result.tariff)} ${esc(result.unit)}` : "нет записи"}</td><td class="num">${result.ok ? qty(result.load) : "—"}</td><td class="num">${result.ok ? money(result.perM2) : esc(result.reason)}</td><td class="num">${fca == null ? "не рассчитано" : money(fca)}</td></tr>`;
    })).join("") : "";
    const title = internal ? "Внутренний экземпляр" : "Документ для клиента";
    const heading = internal ? `Согласование проектной цены № ${esc(record.number)}` : `Проектная цена № ${esc(record.number)}`;
    const table = internal
      ? `<table><thead><tr><th>Ассортимент</th><th>Объём, м²</th><th>База</th><th>Предложение ${esc(list.vatLabel)}</th><th>Без НДС</th><th>Утверждено</th></tr></thead><tbody>${lineRows}</tbody></table>
         <h2>Логистика и учебный FCA</h2><p>FCA макета = цена без НДС − доставка. Формула не утверждена. Клиенту этот блок не печатается.</p>
         <table><thead><tr><th>Позиция</th><th>Получатель</th><th>Точка</th><th>Транспорт</th><th>Тариф</th><th>Загрузка, м²</th><th>Доставка, ₽/м²</th><th>FCA макета</th></tr></thead><tbody>${economyRows}</tbody></table>`
      : `<table><thead><tr><th>Ассортимент</th><th>Объём, м²</th><th>Цена</th><th>Без НДС, ₽/м²</th></tr></thead><tbody>${lineRows}</tbody></table>`;
    const root = document.getElementById("print");
    root.className = "print-backdrop open";
    root.innerHTML = `<div class="print-dialog" role="dialog" aria-modal="true"><div class="print-toolbar"><h2>${title}</h2>
      <button class="btn ${internal ? "primary" : ""}" data-action="print-kind" data-arg="internal">Внутренний</button>
      <button class="btn ${internal ? "" : "primary"}" data-action="print-kind" data-arg="client">Для клиента</button>
      <button class="btn" data-action="print-system">Печать</button>
      <button class="btn" data-action="print-close">Закрыть</button></div>
      <article class="sheet"><p><b>${title}</b></p><h1>${heading}</h1>
      <p>Объект: ${esc(object?.name || "—")}${object ? `, ${esc(object.city)}` : ""}</p>
      <p>Получатели: ${esc(record.clients.join(", ") || "—")}</p>
      <p>Срок: ${esc(dateText(record.start))} — ${esc(dateText(record.due))}${record.extension?.due ? `. Запрос продления до ${esc(dateText(record.extension.due))} не заменяет исходный срок.` : ""}</p>
      <p>Прайс: ${esc(list.market)} · ${esc(list.vatLabel)}</p>
      ${record.comment ? `<p>Комментарий: ${esc(record.comment)}</p>` : ""}
      <h2>Ассортимент и цены</h2>${table}
      <p class="mini">Учебные данные. ${internal ? "Внутренний расчёт. FCA макета не является утверждённой формулой." : "Коммерческие условия по объекту, ассортименту и сроку."}</p>
      </article></div>`;
  }

  document.getElementById("app").addEventListener("click", onClick);
  document.getElementById("app").addEventListener("change", onChange);
  document.getElementById("app").addEventListener("input", onInput);
  document.getElementById("print").addEventListener("click", onClick);
  window.addEventListener("beforeunload", (event) => {
    if (!ui.dirty) return;
    event.preventDefault();
    event.returnValue = "";
  });

  const initial = decodeURIComponent(location.hash || "");
  if (initial.startsWith("#/doc/")) openRecord(initial.slice(6));
  else if (initial === "#/wholesale") { ui.page = "wholesale"; render(); }
  else if (initial === "#/prices") { ui.page = "registry"; ui.tab = "prices-vat"; render(); }
  else if (initial === "#/clients") { ui.page = "clients"; render(); }
  else render();

  window.__priceCheck = {
    vat: Math.round((1180 / VAT) * 100) / 100,
    load2000: 100000 / 2000,
    load1600: 100000 / 1600,
  };
})();
