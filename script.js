// ── i18n (English / Nepali) ────────────────────────────────────────────────────
// ┌─────────────────────────────────────────────────────────────────────────────┐
// │  SETUP: paste your Cloudflare Worker URL below once deployed.              │
// │  See cloudflare-worker.js for full instructions.                           │
// │  Leave as "" to show a setup message in the horoscope section.             │
// └─────────────────────────────────────────────────────────────────────────────┘
window.HOROSCOPE_PROXY_URL = "";   // e.g. "https://gham-pani-horo.YOUR-NAME.workers.dev"
const i18n = {
  en: {
    hourly:       "Today's Hourly",
    forecast:     "7-Day Forecast",
    details:      "Today's Details",
    cities:       "Other Cities",
    news:         "Nepal in the News",
    newsAll:      "All",
    horoscope:    "✨ Daily Horoscope",
    horoSubtitle: "Select your zodiac sign",
    searchPlaceholder: "Search city...",
    feelsLike:    "Feels like",
    humidity:     "Humidity",
    wind:         "Wind",
    uvIndex:      "UV Index",
    pressure:     "Pressure",
    sunrise:      "Sunrise",
    sunset:       "Sunset",
    visibility:   "Visibility",
    updatedAt:    "Updated",
    highLabel:    "H",
    lowLabel:     "L",
    condClearSky:      "Clear Sky",
    condMostlyClear:   "Mostly Clear",
    condPartlyCloudy:  "Partly Cloudy",
    condOvercast:      "Overcast",
    condFoggy:         "Foggy",
    condDrizzle:       "Drizzle",
    condRain:          "Rain",
    condSnow:          "Snow",
    condRainShowers:   "Rain Showers",
    condSnowShowers:   "Snow Showers",
    condThunderstorm:  "Thunderstorm",
    geoError:     "Could not get your location.",
    geoUnsupported: "Geolocation not supported by your browser.",
    geoOutsideNepal: "Location outside Nepal. Showing nearest city.",
    searchNotFound: "City not found in Nepal. Try: Kathmandu, Pokhara, Birgunj...",
    uvLow:        "Low", uvModerate: "Moderate", uvHigh: "High",
    uvVeryHigh:   "Very High", uvExtreme: "Extreme",
    groundLevel:  "Ground level",
    relHumidity:  "Relative humidity",
    aboveGround:  "10m above ground",
    localTime:    "Local time",
    apparentTemp: "Apparent temp",
    surfacePressure: "Surface pressure",
    rainfall:     "Rainfall",
    todayTotal:   "Today's total",
    share:        "Share",
    copied:       "Copied!",
    daylight:     "Daylight",
    afterSunset:  "After sunset",
    festivals:       "🎉 Nepal Festivals & Holidays",
    festivalsSubtitle: "Upcoming public holidays and major festivals",
    festToday:       "Today",
    festTomorrow:    "Tomorrow",
    festDaysLeft:    "days",
    monsoon:         "🌧️ Monsoon Tracker",
    monsoonSubtitle: "", // filled dynamically with current BS year
    monsoonActive:   "Monsoon Active",
    monsoonEnds:     "Season ends",
    monsoonStarts:   "Season starts",
    monsoonTotal:    "Season total",
    monsoonAvg:      "Historical avg",
    history:         "📊 Warmer or Cooler Than Usual?",
    historySubtitle: "Today vs 30-year average for",
    histWarmer:      "warmer than usual",
    histCooler:      "cooler than usual",
    histNormal:      "about average",
    aqiMap:          "🌫️ Kathmandu Valley Air Quality",
    aqiSubtitle:     "Live AQI at monitoring stations across the valley",
    pollen:          "🌸 Pollen & Allergy Tracker",
    pollenSubtitle:  "Seasonal risk levels for Kathmandu Valley",
    pollenLow:       "Low",
    pollenMod:       "Moderate",
    pollenHigh:      "High",
    pollenVHigh:     "Very High",
    notifyTitle:     "Get Rain Alerts",
    notifyDesc:      "Notify me when heavy rain is expected in my city",
    notifyEnable:    "Enable",
    notifyEnabled:   "✓ Enabled",
    notifyDenied:    "Blocked by browser",
    notifyUnsupported: "Not supported",
    trekking:        "🏔️ Trekking & Mountain Weather",
    trekkingSubtitle:"Live conditions at Nepal's iconic peaks & base camps",
    trekConditions:  "Conditions",
    trekElev:        "Elevation",
    trekWind:        "Wind",
    trekFeels:       "Feels like",
    radar:           "🛰️ Nepal Rain Radar",
    radarPrecip:     "Rain",
    radarTemp:       "Temperature",
    radarWind:       "Wind",
    radarClouds:     "Clouds",
    horoLoading:  "Reading the stars...",
    horoPowered:  "✨ AI-powered reading",
    horoRefresh:  "↻ New reading",
    horoError:    "Couldn't generate horoscope. Try again.",
    daysSun: "Sun", daysMon: "Mon", daysTue: "Tue", daysWed: "Wed",
    daysThu: "Thu", daysFri: "Fri", daysSat: "Sat",
  },
  np: {
    hourly:       "आजको प्रति घण्टा",
    forecast:     "७ दिनको पूर्वानुमान",
    details:      "आजका विवरण",
    cities:       "अन्य सहरहरू",
    news:         "नेपाल समाचार",
    newsAll:      "सबै",
    horoscope:    "✨ दैनिक राशिफल",
    horoSubtitle: "आफ्नो राशि छान्नुहोस्",
    searchPlaceholder: "सहर खोज्नुहोस्...",
    feelsLike:    "अनुभव",
    humidity:     "आर्द्रता",
    wind:         "हावा",
    uvIndex:      "UV सूचकाङ्क",
    pressure:     "दबाब",
    sunrise:      "सूर्योदय",
    sunset:       "सूर्यास्त",
    visibility:   "दृश्यता",
    updatedAt:    "अपडेट",
    highLabel:    "उच्च",
    lowLabel:     "न्यून",
    condClearSky:      "सफा आकाश",
    condMostlyClear:   "अधिकांश सफा",
    condPartlyCloudy:  "आंशिक बादल",
    condOvercast:      "ढाकिएको आकाश",
    condFoggy:         "कुहिरो",
    condDrizzle:       "झिसमिसे",
    condRain:          "वर्षा",
    condSnow:          "हिमपात",
    condRainShowers:   "वर्षाको झर्को",
    condSnowShowers:   "हिमको झर्को",
    condThunderstorm:  "गर्जनसहित वर्षा",
    geoError:     "स्थान पत्ता लगाउन सकिएन।",
    geoUnsupported: "तपाईंको ब्राउजरले geolocation समर्थन गर्दैन।",
    geoOutsideNepal: "स्थान नेपाल बाहिर छ। नजिकको सहर देखाउँदैछ।",
    searchNotFound: "नेपालमा सहर भेटिएन। प्रयास गर्नुहोस्: काठमाडौं, पोखरा...",
    uvLow:        "कम", uvModerate: "मध्यम", uvHigh: "उच्च",
    uvVeryHigh:   "धेरै उच्च", uvExtreme: "अत्यधिक",
    groundLevel:  "भूस्तर",
    relHumidity:  "सापेक्ष आर्द्रता",
    aboveGround:  "१०मि माथि",
    localTime:    "स्थानीय समय",
    apparentTemp: "प्रत्यक्ष तापक्रम",
    surfacePressure: "सतह दबाब",
    rainfall:     "वर्षा",
    todayTotal:   "आजको कुल",
    share:        "सेयर",
    copied:       "कपि भयो!",
    daylight:     "दिउँसो",
    afterSunset:  "सूर्यास्त पछि",
    festivals:       "🎉 नेपाल चाडपर्व र बिदाहरू",
    festivalsSubtitle: "आगामी सार्वजनिक बिदा र प्रमुख पर्वहरू",
    festToday:       "आज",
    festTomorrow:    "भोलि",
    festDaysLeft:    "दिन",
    monsoon:         "🌧️ मनसुन ट्र्याकर",
    monsoonSubtitle: "", // filled dynamically
    monsoonActive:   "मनसुन सक्रिय",
    monsoonEnds:     "मनसुन सकिन्छ",
    monsoonStarts:   "मनसुन सुरु",
    monsoonTotal:    "यस मौसम कुल",
    monsoonAvg:      "ऐतिहासिक औसत",
    history:         "📊 सामान्यभन्दा गर्म वा चिसो?",
    historySubtitle: "आजको तापक्रम बनाम ३०-वर्षको औसत",
    histWarmer:      "सामान्यभन्दा गर्म",
    histCooler:      "सामान्यभन्दा चिसो",
    histNormal:      "सामान्य",
    aqiMap:          "🌫️ काठमाडौं उपत्यका वायु गुणस्तर",
    aqiSubtitle:     "उपत्यकाका स्टेशनहरूमा लाइभ AQI",
    pollen:          "🌸 पराग र एलर्जी ट्र्याकर",
    pollenSubtitle:  "काठमाडौं उपत्यकाका मौसमी जोखिम",
    pollenLow:       "कम",
    pollenMod:       "मध्यम",
    pollenHigh:      "उच्च",
    pollenVHigh:     "धेरै उच्च",
    notifyTitle:     "वर्षाको सूचना पाउनुहोस्",
    notifyDesc:      "भारी वर्षा हुँदा सूचना पाउन चाहनुहुन्छ?",
    notifyEnable:    "सक्रिय गर्नुहोस्",
    notifyEnabled:   "✓ सक्रिय",
    notifyDenied:    "ब्राउजरले अवरुद्ध गर्यो",
    notifyUnsupported: "समर्थित छैन",
    trekking:        "🏔️ ट्रेकिङ र हिमाल मौसम",
    trekkingSubtitle:"नेपालका प्रमुख हिमाल र बेस क्याम्पको अवस्था",
    trekConditions:  "अवस्था",
    trekElev:        "उचाइ",
    trekWind:        "हावा",
    trekFeels:       "महसुस",
    radar:           "🛰️ नेपाल वर्षा रडार",
    radarPrecip:     "वर्षा",
    radarTemp:       "तापक्रम",
    radarWind:       "हावा",
    radarClouds:     "बादल",
    horoLoading:  "तारा पढ्दैछ...",
    horoPowered:  "✨ AI-संचालित",
    horoRefresh:  "↻ नयाँ पढाइ",
    horoError:    "राशिफल बनाउन सकिएन। पुनः प्रयास गर्नुहोस्।",
    daysSun: "आइत", daysMon: "सोम", daysTue: "मंगल", daysWed: "बुध",
    daysThu: "बिही", daysFri: "शुक्र", daysSat: "शनि",
  }
};

let currentLang = localStorage.getItem("nw_lang") || "en";
function t(key) { return i18n[currentLang][key] || i18n.en[key] || key; }

function applyLanguage() {
  document.documentElement.setAttribute("data-lang", currentLang);
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  const input = document.getElementById("city-search");
  if (input) input.placeholder = t("searchPlaceholder");
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.querySelector(".lang-en").style.display = currentLang === "en" ? "inline" : "none";
    langBtn.querySelector(".lang-np").style.display = currentLang === "np" ? "inline" : "none";
    langBtn.classList.toggle("active", currentLang === "np");
  }
}

// ── City data ─────────────────────────────────────────────────────────────────
const cities = {
  kathmandu:  { name: "Kathmandu",  nameNp: "काठमाडौं",  lat: 27.7172, lon: 85.3240 },
  pokhara:    { name: "Pokhara",    nameNp: "पोखरा",      lat: 28.2096, lon: 83.9856 },
  birgunj:    { name: "Birgunj",    nameNp: "वीरगञ्ज",   lat: 27.0104, lon: 84.8770 },
  bharatpur:  { name: "Bharatpur",  nameNp: "भरतपुर",    lat: 27.6833, lon: 84.4333 },
  lalitpur:   { name: "Lalitpur",   nameNp: "ललितपुर",   lat: 27.6644, lon: 85.3188 },
  biratnagar: { name: "Biratnagar", nameNp: "विराटनगर",  lat: 26.4525, lon: 87.2718 },
  janakpur:   { name: "Janakpur",   nameNp: "जनकपुर",    lat: 26.7288, lon: 85.9289 },
  dharan:     { name: "Dharan",     nameNp: "धरान",      lat: 26.8065, lon: 87.2846 },
  hetauda:    { name: "Hetauda",    nameNp: "हेटौडा",    lat: 27.4167, lon: 85.0333 },
  butwal:     { name: "Butwal",     nameNp: "बुटवल",     lat: 27.7000, lon: 83.4500 },
  nepalgunj:  { name: "Nepalgunj",  nameNp: "नेपालगञ्ज", lat: 28.0500, lon: 81.6167 },
  dhangadhi:  { name: "Dhangadhi",  nameNp: "धनगढी",    lat: 28.6833, lon: 80.6000 },
};

function cityDisplayName(key) {
  const c = cities[key];
  if (!c) return key;
  return currentLang === "np" ? (c.nameNp || c.name) : c.name;
}

// ── Trekking destinations ─────────────────────────────────────────────────────
const treks = [
  { key: "ebc",      name: "Everest Base Camp",    nameNp: "एभरेस्ट बेस क्याम्प",  lat: 28.0026, lon: 86.8528, elev: 5364, icon: "🏔️", region: "Khumbu" },
  { key: "abc",      name: "Annapurna Base Camp",  nameNp: "अन्नपूर्णा बेस क्याम्प",lat: 28.5300, lon: 83.8783, elev: 4130, icon: "🗻", region: "Annapurna" },
  { key: "langtang", name: "Langtang Valley",      nameNp: "लाङटाङ उपत्यका",       lat: 28.2136, lon: 85.5146, elev: 3430, icon: "🌿", region: "Langtang" },
  { key: "gosaikund",name: "Gosainkund Lake",      nameNp: "गोसाइकुण्ड ताल",      lat: 28.0942, lon: 85.4148, elev: 4380, icon: "🏞️", region: "Langtang" },
  { key: "namche",   name: "Namche Bazaar",        nameNp: "नाम्चे बजार",          lat: 27.8069, lon: 86.7139, elev: 3440, icon: "🏘️", region: "Khumbu" },
  { key: "thorong",  name: "Thorong La Pass",      nameNp: "थोरोङ ला पास",        lat: 28.7922, lon: 83.9311, elev: 5416, icon: "❄️", region: "Annapurna" },
  { key: "manang",   name: "Manang",               nameNp: "मनाङ",                  lat: 28.6667, lon: 84.0167, elev: 3519, icon: "⛺", region: "Annapurna" },
  { key: "phedi",    name: "Phedi (Annapurna Start)", nameNp: "फेदी (ट्रेक प्रस्थान)", lat: 28.2440, lon: 83.9700, elev: 1130, icon: "🌊", region: "Annapurna" },
];

// Trek condition rating based on weather code + wind + temp
function trekCondition(weatherCode, windKmh, tempC, elevM) {
  let score = 100;
  if (weatherCode >= 95) score -= 40;
  else if (weatherCode >= 61) score -= 30;
  else if (weatherCode >= 51) score -= 15;
  else if (weatherCode >= 45) score -= 20;
  if (windKmh > 60) score -= 25;
  else if (windKmh > 40) score -= 15;
  else if (windKmh > 25) score -= 5;
  if (elevM > 4000 && tempC < -10) score -= 20;
  else if (tempC < -5) score -= 10;
  if (score >= 80) return { label: "Excellent", labelNp: "उत्कृष्ट", color: "#22c55e", dot: "🟢" };
  if (score >= 60) return { label: "Good",      labelNp: "राम्रो",   color: "#84cc16", dot: "🟢" };
  if (score >= 40) return { label: "Fair",      labelNp: "ठीकै",    color: "#f59e0b", dot: "🟡" };
  if (score >= 20) return { label: "Poor",      labelNp: "खराब",    color: "#f97316", dot: "🟠" };
  return           { label: "Dangerous",         labelNp: "खतरनाक", color: "#ef4444", dot: "🔴" };
}

function decodeWeatherCode(code) {
  if (code === 0)                  return { labelKey: "condClearSky",     icon: "sunny" };
  if (code === 1)                  return { labelKey: "condMostlyClear",  icon: "sunny" };
  if (code === 2)                  return { labelKey: "condPartlyCloudy", icon: "partly-cloudy" };
  if (code === 3)                  return { labelKey: "condOvercast",     icon: "cloudy" };
  if (code === 45 || code === 48)  return { labelKey: "condFoggy",        icon: "cloudy" };
  if (code >= 51 && code <= 57)    return { labelKey: "condDrizzle",      icon: "rain" };
  if (code >= 61 && code <= 67)    return { labelKey: "condRain",         icon: "rain" };
  if (code >= 71 && code <= 77)    return { labelKey: "condSnow",         icon: "snow" };
  if (code >= 80 && code <= 82)    return { labelKey: "condRainShowers",  icon: "rain" };
  if (code >= 85 && code <= 86)    return { labelKey: "condSnowShowers",  icon: "snow" };
  if (code >= 95 && code <= 99)    return { labelKey: "condThunderstorm", icon: "thunder" };
  return { labelKey: "condPartlyCloudy", icon: "partly-cloudy" };
}
function wxLabel(code) { return t(decodeWeatherCode(code).labelKey); }

const DAYS_KEYS = ["daysSun","daysMon","daysTue","daysWed","daysThu","daysFri","daysSat"];

// ── Unit toggle state ─────────────────────────────────────────────────────────
let useCelsius = true;
function toDisplay(tempC) {
  if (useCelsius) return `${Math.round(tempC)}°C`;
  return `${Math.round(tempC * 9/5 + 32)}°F`;
}
function toDisplayNum(tempC) {
  return useCelsius ? Math.round(tempC) : Math.round(tempC * 9/5 + 32);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmtTime(iso) {
  if (!iso) return "N/A";
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}
function fmtVisibility(metres) {
  if (metres === null || metres === undefined) return "N/A";
  const km = Math.round(metres / 1000);
  return km === 0 ? "< 1 km" : `${km} km`;
}

// ── Wind direction helper ─────────────────────────────────────────────────────
function windDirLabel(deg) {
  if (deg === null || deg === undefined) return "";
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  return dirs[Math.round(deg / 45) % 8];
}

// ── AQI label ─────────────────────────────────────────────────────────────────
function aqiLabel(val) {
  if (val <= 50)  return { label: "Good",           color: "#22c55e" };
  if (val <= 100) return { label: "Moderate",       color: "#f59e0b" };
  if (val <= 150) return { label: "Unhealthy*",     color: "#f97316" };
  if (val <= 200) return { label: "Unhealthy",      color: "#ef4444" };
  if (val <= 300) return { label: "Very Unhealthy", color: "#dc2626" };
  return           { label: "Hazardous",            color: "#7f1d1d" };
}

// ── Fetch weather from Open-Meteo ─────────────────────────────────────────────
async function fetchCityWeather(cityKey, customLat, customLon, customName) {
  const lat  = customLat  !== undefined ? customLat  : cities[cityKey].lat;
  const lon  = customLon  !== undefined ? customLon  : cities[cityKey].lon;
  const name = customName !== undefined ? customName : cities[cityKey].name;

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,` +
    `weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility,uv_index` +
    `&hourly=temperature_2m,weather_code,precipitation_probability,precipitation` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,` +
    `precipitation_probability_max,precipitation_sum,sunrise,sunset` +
    `&timezone=Asia%2FKathmandu&forecast_days=7&forecast_hours=24`;

  const weatherPromise = fetch(url).then(r => {
    if (!r.ok) throw new Error(`Weather API ${r.status}`); return r.json();
  });
  const aqiPromise = fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality` +
    `?latitude=${lat}&longitude=${lon}&current=us_aqi&timezone=Asia%2FKathmandu`
  ).then(r => r.ok ? r.json() : null).catch(() => null);

  const [d, aqiData] = await Promise.all([weatherPromise, aqiPromise]);
  const cur   = d.current;
  const daily = d.daily;
  const wx    = decodeWeatherCode(cur.weather_code);

  const forecast = daily.time.map((dateStr, i) => {
    const date  = new Date(dateStr);
    const month = date.toLocaleDateString("en-US", { month: "short" });
    return {
      dayKey:     DAYS_KEYS[date.getDay()],
      date:       `${month} ${date.getDate()}`,
      highC:      daily.temperature_2m_max[i],
      lowC:       daily.temperature_2m_min[i],
      iconKey:    decodeWeatherCode(daily.weather_code[i]).icon,
      labelKey:   decodeWeatherCode(daily.weather_code[i]).labelKey,
      precip:     daily.precipitation_probability_max?.[i] ?? null,
      precipMm:   daily.precipitation_sum?.[i] ?? null,
    };
  });

  const nowISO = new Date().toISOString().slice(0, 13);
  const hourly = d.hourly;
  const hours  = [];
  for (let i = 0; i < hourly.time.length; i++) {
    if (hourly.time[i] >= nowISO && hours.length < 12) {
      hours.push({
        time:      fmtTime(hourly.time[i] + ":00"),
        tempC:     hourly.temperature_2m[i],
        iconKey:   decodeWeatherCode(hourly.weather_code[i]).icon,
        precip:    hourly.precipitation_probability[i] ?? null,
        precipMm:  hourly.precipitation[i] ?? null,
      });
    }
  }

  return {
    name,
    cityKey,
    tempC:        cur.temperature_2m,
    condLabelKey: wx.labelKey,
    icon:         wx.icon,
    highC:        daily.temperature_2m_max[0],
    lowC:         daily.temperature_2m_min[0],
    feelsLikeC:   cur.apparent_temperature,
    humidity:     cur.relative_humidity_2m,
    wind:         Math.round(cur.wind_speed_10m),
    windDir:      cur.wind_direction_10m ?? null,
    visibility:   fmtVisibility(cur.visibility),
    uv:           cur.uv_index != null ? Math.round(cur.uv_index) : (daily.uv_index_max ? Math.round(daily.uv_index_max[0]) : "N/A"),
    pressure:     Math.round(cur.surface_pressure),
    sunrise:      fmtTime(daily.sunrise?.[0]),
    sunset:       fmtTime(daily.sunset?.[0]),
    precipMmToday: daily.precipitation_sum?.[0] ?? null,
    precipProbToday: daily.precipitation_probability_max?.[0] ?? null,
    aqi:          aqiData?.current?.us_aqi ?? null,
    updatedAt:    new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }),
    forecast,
    hours,
  };
}

// ── Cache ─────────────────────────────────────────────────────────────────────
const cache    = {};
const CACHE_MS = 10 * 60 * 1000;

async function getWeather(cityKey) {
  const now = Date.now();
  if (cache[cityKey] && now - cache[cityKey].timestamp < CACHE_MS) return cache[cityKey].data;
  const data = await fetchCityWeather(cityKey);
  cache[cityKey] = { data, timestamp: now };
  return data;
}

// ── SVG icons ─────────────────────────────────────────────────────────────────
const icons = {
  sunny:          `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="12" fill="#f59e0b"/><path d="M32 6v6m0 40v6M6 32h6m40 0h6M13.6 13.6l4.2 4.2m22.4 22.4l4.2 4.2M13.6 50.4l4.2-4.2m22.4-22.4l4.2-4.2" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/></svg>`,
  "partly-cloudy":`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="10" fill="#f59e0b"/><path d="M42 48a10 10 0 0 0 0-20h-2a12 12 0 1 0-22 4h-2a10 10 0 0 0 0 20h26z" fill="#94a3b8"/></svg>`,
  cloudy:         `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M48 42a10 10 0 0 0 0-20h-2a12 12 0 1 0-22 4h-2a10 10 0 0 0 0 20h26z" fill="#94a3b8"/></svg>`,
  rain:           `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44 36a10 10 0 0 0 0-20h-2a12 12 0 1 0-22 4h-2a10 10 0 0 0 0 20h26z" fill="#94a3b8"/><path d="M20 46l-2 8M30 46l-2 8M40 46l-2 8" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  thunder:        `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44 32a10 10 0 0 0 0-20h-2a12 12 0 1 0-22 4h-2a10 10 0 0 0 0 20h26z" fill="#64748b"/><path d="M30 36l-6 10h8l-2 10 10-12h-8l4-8" fill="#f59e0b"/></svg>`,
  snow:           `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44 34a10 10 0 0 0 0-20h-2a12 12 0 1 0-22 4h-2a10 10 0 0 0 0 20h26z" fill="#cbd5e1"/><circle cx="20" cy="46" r="2" fill="#e2e8f0"/><circle cx="32" cy="52" r="2" fill="#e2e8f0"/><circle cx="44" cy="46" r="2" fill="#e2e8f0"/><circle cx="26" cy="44" r="1.5" fill="#e2e8f0"/><circle cx="38" cy="44" r="1.5" fill="#e2e8f0"/></svg>`,
  // ── Night variants ─────────────────────────────────────────────────────────
  moon:           `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38 12a20 20 0 1 0 14 34A16 16 0 0 1 38 12z" fill="#c4b5fd"/><circle cx="50" cy="16" r="2" fill="#e9d5ff" opacity="0.8"/><circle cx="44" cy="8"  r="1.5" fill="#e9d5ff" opacity="0.6"/><circle cx="56" cy="22" r="1"   fill="#e9d5ff" opacity="0.5"/></svg>`,
  "partly-cloudy-night": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26 20a12 12 0 1 0 10 22A10 10 0 0 1 26 20z" fill="#c4b5fd"/><path d="M42 48a10 10 0 0 0 0-20h-2a12 12 0 0 0-2 .2A10 10 0 0 1 36 48h6z" fill="#94a3b8"/></svg>`,
};

// Returns true when it is currently night time in Nepal (before sunrise or after sunset)
function isNightTime(data) {
  const nst = getNepalTime();
  const hh  = nst.getHours();
  // Use actual sunrise/sunset if available from weather data, else fall back to fixed window
  if (data && data.sunrise && data.sunset) {
    const parseTime = str => {
      const m = str.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!m) return null;
      let h = parseInt(m[1]); const min = parseInt(m[2]);
      if (m[3].toUpperCase() === "PM" && h !== 12) h += 12;
      if (m[3].toUpperCase() === "AM" && h === 12) h = 0;
      return h + min / 60;
    };
    const rise = parseTime(data.sunrise);
    const set  = parseTime(data.sunset);
    if (rise !== null && set !== null) return hh + nst.getMinutes()/60 < rise || hh + nst.getMinutes()/60 >= set;
  }
  return hh < 6 || hh >= 19;
}

function getIcon(key, weatherData) {
  const night = isNightTime(weatherData || null);
  if (night) {
    if (key === "sunny")         return icons["moon"];
    if (key === "partly-cloudy") return icons["partly-cloudy-night"];
  }
  return icons[key] || icons["partly-cloudy"];
}

// ── DOM refs ──────────────────────────────────────────────────────────────────
const citySelect       = document.getElementById("city-select");
const currentWeatherEl = document.getElementById("current-weather");
const forecastGrid     = document.getElementById("forecast-grid");
const hourlyGrid       = document.getElementById("hourly-grid");
const detailsGrid      = document.getElementById("details-grid");
const citiesGrid       = document.getElementById("cities-grid");
const searchInput      = document.getElementById("city-search");
const searchBtn        = document.getElementById("search-btn");
const geoBtn           = document.getElementById("geo-btn");
const langToggle       = document.getElementById("lang-toggle");
const unitToggle       = document.getElementById("unit-toggle");
const backToTop        = document.getElementById("back-to-top");

let currentCity = localStorage.getItem("nw_lastcity") || "kathmandu";
let currentData = null;

// ── Skeleton loader ───────────────────────────────────────────────────────────
function showLoading() {
  currentWeatherEl.innerHTML = `
    <div class="weather-main">
      <div class="skeleton" style="width:80px;height:80px;border-radius:50%"></div>
      <div class="weather-info">
        <div class="skeleton" style="width:140px;height:56px;border-radius:8px"></div>
        <div class="skeleton" style="width:110px;height:20px;border-radius:6px;margin-top:8px"></div>
      </div>
    </div>`;
  forecastGrid.innerHTML = Array(5).fill(`
    <div class="forecast-card">
      <div class="skeleton" style="width:36px;height:14px;border-radius:4px;margin:0 auto 8px"></div>
      <div class="skeleton" style="width:30px;height:10px;border-radius:4px;margin:0 auto 10px"></div>
      <div class="skeleton" style="width:40px;height:40px;border-radius:50%;margin:0 auto 10px"></div>
      <div class="skeleton" style="width:60px;height:16px;border-radius:4px;margin:0 auto"></div>
    </div>`).join("");
  detailsGrid.innerHTML = Array(8).fill(`
    <div class="detail-card">
      <div class="skeleton" style="width:70px;height:12px;border-radius:4px;margin-bottom:10px"></div>
      <div class="skeleton" style="width:90px;height:28px;border-radius:6px;margin-bottom:8px"></div>
      <div class="skeleton" style="width:60px;height:12px;border-radius:4px"></div>
    </div>`).join("");
  if (hourlyGrid) hourlyGrid.innerHTML = Array(6).fill(`
    <div class="hourly-card">
      <div class="skeleton" style="width:44px;height:12px;border-radius:4px;margin:0 auto 8px"></div>
      <div class="skeleton" style="width:32px;height:32px;border-radius:50%;margin:0 auto 8px"></div>
      <div class="skeleton" style="width:36px;height:16px;border-radius:4px;margin:0 auto"></div>
    </div>`).join("");
}

// ── Dynamic hero background ───────────────────────────────────────────────────
function setHeroBg(icon, data) {
  const heroBg = document.querySelector(".hero-bg");
  // Resolve to night icon key if needed
  const night = isNightTime(data || null);
  let resolvedIcon = icon;
  if (night && icon === "sunny")         resolvedIcon = "moon";
  if (night && icon === "partly-cloudy") resolvedIcon = "partly-cloudy-night";
  const gradients = {
    "sunny":                "linear-gradient(135deg, #1a3a5c 0%, #2d6a9f 50%, #f59e0b44 100%)",
    "partly-cloudy":        "linear-gradient(135deg, #1e3a5f 0%, #0f172a 60%, #1e293b 100%)",
    "cloudy":               "linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 100%)",
    "rain":                 "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    "thunder":              "linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 50%, #16213e 100%)",
    "snow":                 "linear-gradient(135deg, #c8d6df 0%, #a8c8d8 50%, #dce8f0 100%)",
    "moon":                 "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)",
    "partly-cloudy-night":  "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #312e81 100%)",
  };
  heroBg.style.background = gradients[resolvedIcon] || gradients["partly-cloudy"];
}

// ── Render current weather ────────────────────────────────────────────────────
function renderCurrentWeather(data) {
  setHeroBg(data.icon, data);
  const aqiInfo = data.aqi !== null ? aqiLabel(data.aqi) : null;
  const displayName = currentLang === "np"
    ? (data.cityKey && cities[data.cityKey]?.nameNp) || data.name
    : data.name;

  currentWeatherEl.innerHTML = `
    <div class="weather-main">
      <div class="weather-icon">${getIcon(data.icon, data)}</div>
      <div class="weather-info">
        <h1>${toDisplay(data.tempC)}</h1>
        <div class="condition">${t(data.condLabelKey)}</div>
        ${aqiInfo ? `<div class="aqi-badge" style="background:${aqiInfo.color}22;border-color:${aqiInfo.color}55;color:${aqiInfo.color}">
          AQI ${data.aqi} · ${aqiInfo.label}
        </div>` : ""}
      </div>
    </div>
    <div class="weather-meta">
      <span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18m-6-6l6 6 6-6"/></svg>
        ${t("highLabel")}: ${toDisplayNum(data.highC)}°&nbsp;&nbsp;${t("lowLabel")}: ${toDisplayNum(data.lowC)}°
      </span>
      <span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
        ${t("feelsLike")} ${toDisplay(data.feelsLikeC)}
      </span>
      <span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
        ${displayName}, Nepal
      </span>
      <span class="updated-time">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        ${t("updatedAt")} ${data.updatedAt}
      </span>
      <button class="share-btn" id="share-weather-btn" title="Share weather">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        ${t("share")}
      </button>
    </div>`;

  document.getElementById("share-weather-btn")?.addEventListener("click", () => shareWeather(data));
}

// ── Share weather ─────────────────────────────────────────────────────────────
async function shareWeather(data) {
  const night = isNightTime(data);
  const emoji = night ? "🌙" : data.icon === "rain" ? "🌧️" : data.icon === "thunder" ? "⛈️" : data.icon === "snow" ? "❄️" : data.icon === "cloudy" ? "☁️" : "☀️";
  const displayName = currentLang === "np"
    ? (data.cityKey && cities[data.cityKey]?.nameNp) || data.name
    : data.name;
  const text = `${emoji} ${displayName}, Nepal\n${toDisplay(data.tempC)} · ${t(data.condLabelKey)}\nH: ${toDisplayNum(data.highC)}° L: ${toDisplayNum(data.lowC)}° · 💨 ${data.wind} km/h\n\n🌐 Nepal Weather · घाम पानी`;

  const btn = document.getElementById("share-weather-btn");
  if (navigator.share) {
    try {
      await navigator.share({ title: `Weather in ${displayName}`, text });
      return;
    } catch (e) { /* user cancelled or API unavailable */ }
  }
  // Fallback: copy to clipboard
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> ${t("copied")}`;
      setTimeout(() => { btn.innerHTML = orig; }, 2000);
    }
  } catch (e) {
    console.warn("Clipboard write failed:", e);
  }
}


function renderHourly(data) {
  if (!hourlyGrid) return;
  if (!data.hours || data.hours.length === 0) {
    hourlyGrid.innerHTML = `<p class="no-hourly">Hourly data unavailable</p>`;
    return;
  }
  hourlyGrid.innerHTML = data.hours.map(h => `
    <div class="hourly-card">
      <div class="h-time">${h.time}</div>
      <div class="h-icon">${getIcon(h.iconKey, currentData)}</div>
      <div class="h-temp">${toDisplayNum(h.tempC)}°</div>
      ${h.precip !== null ? `<div class="h-precip">💧${h.precip}%</div>` : ""}
      ${h.precipMm !== null && h.precipMm > 0 ? `<div class="h-precip-mm">${h.precipMm.toFixed(1)}mm</div>` : ""}
    </div>`).join("");
}

// ── Render 5-day forecast ─────────────────────────────────────────────────────
function renderForecast(data) {
  forecastGrid.innerHTML = data.forecast.map(day => {
    const precipLine = (() => {
      if (day.precipMm !== null && day.precipMm > 0 && day.precip !== null) {
        return `<div class="f-precip">💧 ${day.precip}% · ${day.precipMm.toFixed(1)}mm</div>`;
      }
      if (day.precip !== null) return `<div class="f-precip">💧 ${day.precip}%</div>`;
      return "";
    })();
    return `
    <div class="forecast-card">
      <div class="day">${t(day.dayKey)}</div>
      <div class="f-date">${day.date}</div>
      <div class="f-icon">${getIcon(day.iconKey, null)}</div>
      <div class="f-temps">
        <span class="high">${toDisplayNum(day.highC)}°</span>
        <span class="low">${toDisplayNum(day.lowC)}°</span>
      </div>
      ${precipLine}
    </div>`;
  }).join("");
}

// ── Render details ────────────────────────────────────────────────────────────
function renderDetails(data) {
  const uvVal   = data.uv;
  const uvLabel = uvVal >= 11 ? t("uvExtreme") : uvVal >= 8 ? t("uvVeryHigh") : uvVal >= 6 ? t("uvHigh") : uvVal >= 3 ? t("uvModerate") : t("uvLow");
  const dirLabel = data.windDir !== null ? windDirLabel(data.windDir) : "";
  const windVal  = dirLabel ? `${data.wind} km/h ${dirLabel}` : `${data.wind} km/h`;
  const precipDetail = data.precipMmToday !== null && data.precipMmToday > 0
    ? `${data.precipMmToday.toFixed(1)} mm`
    : (data.precipProbToday !== null ? `${data.precipProbToday}% chance` : "0 mm");

  // Build sunrise/sunset arc card
  const sunArcCard = (() => {
    const parseT = str => {
      if (!str || str === "N/A") return null;
      const m = str.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!m) return null;
      let h = parseInt(m[1]); const min = parseInt(m[2]);
      if (m[3].toUpperCase() === "PM" && h !== 12) h += 12;
      if (m[3].toUpperCase() === "AM" && h === 12) h = 0;
      return h * 60 + min;
    };
    const nst     = getNepalTime();
    const nowMins = nst.getHours() * 60 + nst.getMinutes();
    const rise    = parseT(data.sunrise);
    const set     = parseT(data.sunset);
    if (rise === null || set === null) return null;
    const total   = set - rise;
    const elapsed = Math.min(Math.max(nowMins - rise, 0), total);
    const pct     = Math.round((elapsed / total) * 100);
    const isDay   = nowMins >= rise && nowMins <= set;
    const icon    = isDay ? "☀️" : "🌙";
    // SVG arc: semi-circle from left to right
    const angle   = (elapsed / total) * 180;
    const rad     = (angle - 180) * Math.PI / 180;
    const cx = 60, cy = 50, r = 38;
    const px = cx + r * Math.cos(rad);
    const py = cy + r * Math.sin(rad);
    return `
    <div class="detail-card sun-arc-card">
      <div class="label">🌅 ${t("sunrise")} · 🌇 ${t("sunset")}</div>
      <svg viewBox="0 0 120 60" class="sun-arc-svg">
        <path d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="4" stroke-linecap="round"/>
        <path d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="rgba(245,158,11,0.25)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${Math.PI * r}" stroke-dashoffset="${Math.PI * r * (1 - elapsed/total)}"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${isDay ? "#f59e0b" : "#c4b5fd"}" />
        <text x="${cx-r - 2}" y="${cy + 14}" font-size="8" fill="currentColor" opacity="0.6" text-anchor="middle">${data.sunrise}</text>
        <text x="${cx+r + 2}" y="${cy + 14}" font-size="8" fill="currentColor" opacity="0.6" text-anchor="middle">${data.sunset}</text>
      </svg>
      <div class="sun-arc-meta">
        <span>${icon} ${isDay ? `${t("daylight")}: ${Math.round(total/60)}h ${total%60}m` : t("afterSunset")}</span>
        <span style="color:var(--accent)">${pct}%</span>
      </div>
    </div>`;
  })();

  const details = [
    { label: t("humidity"),   value: `${data.humidity}%`,       sub: t("relHumidity"),      icon: "💧" },
    { label: t("wind"),       value: windVal,                   sub: t("aboveGround"),       icon: "💨" },
    { label: t("uvIndex"),    value: uvVal,                     sub: uvLabel,               icon: "☀️" },
    { label: t("pressure"),   value: `${data.pressure} hPa`,   sub: t("surfacePressure"),   icon: "🌡️" },
    { label: t("visibility"), value: data.visibility,           sub: t("groundLevel"),       icon: "👁️" },
    { label: t("feelsLike"),  value: toDisplay(data.feelsLikeC),sub: t("apparentTemp"),      icon: "🌡️" },
    { label: t("rainfall"),   value: precipDetail,              sub: t("todayTotal"),        icon: "🌧️" },
  ];
  detailsGrid.innerHTML = (sunArcCard || "") + details.map(d => `
    <div class="detail-card">
      <div class="label">${d.icon} ${d.label}</div>
      <div class="value">${d.value}</div>
      <div class="sub">${d.sub}</div>
    </div>`).join("");
}

// ── Render other cities ───────────────────────────────────────────────────────
function renderOtherCities(activeKey, cachedOnly = false) {
  const cityKeys = Object.keys(cities).filter(k => k !== activeKey);
  citiesGrid.innerHTML = cityKeys.map(key => {
    const cached = cache[key]?.data;
    const dispName = currentLang === "np" ? (cities[key].nameNp || cities[key].name) : cities[key].name;
    if (cached) {
      return `
        <div class="city-card" data-city="${key}">
          <div class="left">
            <div class="c-icon">${getIcon(cached.icon, cached)}</div>
            <span class="name">${dispName}</span>
          </div>
          <div class="right">
            <div class="temp">${toDisplayNum(cached.tempC)}°</div>
            <div class="c-condition">${t(cached.condLabelKey)}</div>
          </div>
        </div>`;
    }
    return `
      <div class="city-card loading-card" data-city="${key}">
        <div class="left">
          <div class="c-icon skeleton" style="width:36px;height:36px;border-radius:50%"></div>
          <span class="name">${dispName}</span>
        </div>
        <div class="right">
          <div class="skeleton" style="width:40px;height:20px;border-radius:4px"></div>
        </div>
      </div>`;
  }).join("");

  document.querySelectorAll(".city-card").forEach(card => {
    card.addEventListener("click", () => {
      citySelect.value = card.dataset.city;
      selectCity(card.dataset.city);
    });
  });

  if (!cachedOnly) {
    cityKeys.forEach((key, i) => {
      if (!cache[key]) {
        setTimeout(() => {
          getWeather(key).then(() => {
            if (currentCity !== key) renderOtherCities(currentCity, true);
          }).catch(() => {});
        }, i * 400);
      }
    });
  }
}

// ── Error banner ──────────────────────────────────────────────────────────────
function showError(msg) {
  currentWeatherEl.innerHTML = `
    <div class="error-banner">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <span>${msg}</span>
    </div>`;
}

// ── Rain / flood alert banner ─────────────────────────────────────────────────
function renderRainAlert(data) {
  // Remove any existing alert
  const existing = document.getElementById("rain-alert-banner");
  if (existing) existing.remove();

  const prob  = data.precipProbToday ?? 0;
  const mm    = data.precipMmToday   ?? 0;

  // Show alert when probability ≥ 70% OR expected rain ≥ 10 mm
  if (prob < 70 && mm < 10) return;

  let level, emoji, msg, msgNp, color;
  if (mm >= 50 || prob >= 90) {
    level = "extreme"; emoji = "🚨";
    color = "#dc2626";
    msg   = `Extreme rain alert: ${mm > 0 ? mm.toFixed(1) + " mm expected, " : ""}${prob}% probability. Risk of flooding and landslides — avoid river areas and hillsides.`;
    msgNp = `भारी वर्षाको चेतावनी: ${mm > 0 ? mm.toFixed(1) + " मिमि अपेक्षित, " : ""}${prob}% सम्भावना। बाढी र पहिरोको जोखिम — नदी र पहाडी क्षेत्र नजानुहोस्।`;
  } else if (mm >= 20 || prob >= 80) {
    level = "high"; emoji = "⚠️";
    color = "#f97316";
    msg   = `Heavy rain warning: ${mm > 0 ? mm.toFixed(1) + " mm expected, " : ""}${prob}% probability. Take an umbrella and be cautious on roads.`;
    msgNp = `भारी वर्षाको सूचना: ${mm > 0 ? mm.toFixed(1) + " मिमि अपेक्षित, " : ""}${prob}% सम्भावना। छाता लिनुहोस्, सडकमा सावधान रहनुहोस्।`;
  } else {
    level = "moderate"; emoji = "🌧️";
    color = "#38bdf8";
    msg   = `Rain likely today: ${mm > 0 ? mm.toFixed(1) + " mm expected, " : ""}${prob}% probability. Carry an umbrella.`;
    msgNp = `आज वर्षा हुने सम्भावना: ${mm > 0 ? mm.toFixed(1) + " मिमि अपेक्षित, " : ""}${prob}% सम्भावना। छाता लिनु बुद्धिमानी।`;
  }

  const banner = document.createElement("div");
  banner.id = "rain-alert-banner";
  banner.className = "rain-alert-banner";
  banner.style.setProperty("--alert-color", color);
  banner.innerHTML = `
    <span class="rain-alert-icon">${emoji}</span>
    <span class="rain-alert-msg">${currentLang === "np" ? msgNp : msg}</span>
    <button class="rain-alert-close" aria-label="Dismiss" onclick="this.closest('.rain-alert-banner').remove()">✕</button>`;

  // Insert above the hero section
  const hero = document.querySelector(".hero-weather");
  hero.parentNode.insertBefore(banner, hero);
}


async function selectCity(key) {
  currentCity = key;
  localStorage.setItem("nw_lastcity", key);
  // Remove any stale custom search option when navigating to a named city
  citySelect.querySelectorAll("option[data-custom='true']").forEach(o => o.remove());
  showLoading();
  window.scrollTo({ top: 0, behavior: "smooth" });
  try {
    const data  = await getWeather(key);
    currentData = data;
    document.title = `${data.name} — Nepal Weather · घाम पानी`;
    citySelect.value = key;
    renderCurrentWeather(data);
    renderHourly(data);
    renderForecast(data);
    renderDetails(data);
    renderRainAlert(data);
    renderOtherCities(key, true);
    const cityCoords = cities[key];
    if (cityCoords) renderHistoricalComparison(cityCoords.lat, cityCoords.lon, data.name);
    checkRainNotification(data);
  } catch (err) {
    console.error(err);
    showError("Couldn't load weather. Check your connection and try again.");
  }
}

// ── HIGH PRIORITY #2: Geolocation ─────────────────────────────────────────────
// Find nearest city from lat/lon
function nearestCity(lat, lon) {
  let bestKey = "kathmandu", bestDist = Infinity;
  for (const [key, c] of Object.entries(cities)) {
    const d = Math.hypot(c.lat - lat, c.lon - lon);
    if (d < bestDist) { bestDist = d; bestKey = key; }
  }
  return bestKey;
}

// ── Google Maps Geocoding API key ─────────────────────────────────────────────
// Optional but recommended: gives much better place names for Nepal towns.
// Get a free key at https://console.cloud.google.com → Enable "Geocoding API"
// Then set it here:
window.GOOGLE_MAPS_KEY = "";   // e.g. "AIzaSy..."

// Reverse geocode lat/lon → human place name
// Tries Google Maps first (if key set), falls back to Nominatim (free, no key)
async function reverseGeocode(lat, lon) {
  // ── Strategy 1: Google Maps Geocoding API ──────────────────────────────────
  const gmKey = window.GOOGLE_MAPS_KEY;
  if (gmKey) {
    try {
      const r = await Promise.race([
        fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${gmKey}&language=en&result_type=locality|sublocality|administrative_area_level_3`),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000))
      ]);
      if (r.ok) {
        const d = await r.json();
        if (d.status === "OK" && d.results?.length) {
          // Pick the most specific useful result
          const best = d.results[0];
          // Extract locality or sublocality component
          const comp = best.address_components?.find(c =>
            c.types.includes("locality") ||
            c.types.includes("sublocality") ||
            c.types.includes("administrative_area_level_3") ||
            c.types.includes("administrative_area_level_2")
          );
          const name = comp?.long_name || best.formatted_address?.split(",")[0]?.trim();
          if (name) return name;
        }
      }
    } catch (e) {
      console.warn("[Geo] Google Maps geocoding failed:", e.message);
    }
  }

  // ── Strategy 2: Nominatim (OpenStreetMap) — free, no key needed ───────────
  try {
    const r = await Promise.race([
      fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=12&addressdetails=1`,
        { headers: { "Accept-Language": "en" } }
      ),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000))
    ]);
    if (r.ok) {
      const d = await r.json();
      const name =
        d.address?.city        ||
        d.address?.town        ||
        d.address?.village     ||
        d.address?.suburb      ||
        d.address?.county      ||
        d.display_name?.split(",")[0]?.trim();
      if (name) return name;
    }
  } catch (e) {
    console.warn("[Geo] Nominatim reverse geocoding failed:", e.message);
  }

  return "My Location";
}

// Nepal bounding box (loose)
function isInNepal(lat, lon) {
  return lat >= 26.3 && lat <= 30.5 && lon >= 79.5 && lon <= 88.2;
}

async function handleGeoLocation() {
  if (!navigator.geolocation) {
    showError(t("geoUnsupported"));
    return;
  }
  geoBtn.classList.add("loading");
  geoBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude: lat, longitude: lon } = pos.coords;
      geoBtn.classList.remove("loading");
      geoBtn.disabled = false;

      if (!isInNepal(lat, lon)) {
        const nearest = nearestCity(lat, lon);
        showError(t("geoOutsideNepal"));
        setTimeout(() => selectCity(nearest), 2000);
        return;
      }

      // Use exact GPS coordinates — reverse-geocode for a readable place name
      showLoading();
      window.scrollTo({ top: 0, behavior: "smooth" });
      try {
        const placeName = await reverseGeocode(lat, lon);

        const customKey = `geo_${lat.toFixed(4)}_${lon.toFixed(4)}`;
        let customOpt = citySelect.querySelector(`option[value="${customKey}"]`);
        if (!customOpt) {
          customOpt = document.createElement("option");
          customOpt.value = customKey;
          customOpt.dataset.custom = "true";
          citySelect.appendChild(customOpt);
        }
        customOpt.textContent = `📍 ${placeName}`;
        citySelect.value = customKey;
        currentCity = customKey;

        const data = await fetchCityWeather(null, lat, lon, placeName);
        data.cityKey = null;
        currentData = data;
        document.title = `${placeName} — Nepal Weather · घाम पानी`;
        renderCurrentWeather(data);
        renderHourly(data);
        renderForecast(data);
        renderDetails(data);
        renderRainAlert(data);
        renderOtherCities(currentCity, true);
        renderHistoricalComparison(lat, lon, placeName);
        checkRainNotification(data);
      } catch (err) {
        console.error(err);
        showError("Couldn't load weather for your location.");
      }
    },
    (err) => {
      geoBtn.classList.remove("loading");
      geoBtn.disabled = false;
      console.warn("Geo error:", err);
      showError(t("geoError") + " " + err.message);
    },
    { timeout: 10000, enableHighAccuracy: false }
  );
}

geoBtn.addEventListener("click", handleGeoLocation);

// ── Theme toggle (light / dark) ───────────────────────────────────────────────
const themeToggle  = document.getElementById("theme-toggle");
const themeIconDark  = themeToggle?.querySelector(".theme-icon-dark");
const themeIconLight = themeToggle?.querySelector(".theme-icon-light");

let currentTheme = localStorage.getItem("nw_theme") || "dark";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeIconDark)  themeIconDark.style.display  = theme === "dark"  ? "inline" : "none";
  if (themeIconLight) themeIconLight.style.display = theme === "light" ? "inline" : "none";
  if (themeToggle) themeToggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  // Update browser chrome color on mobile
  const metaTheme = document.querySelector("meta[name='theme-color']");
  if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#f0f4f8" : "#0f172a");
}

applyTheme(currentTheme);

themeToggle?.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  localStorage.setItem("nw_theme", currentTheme);
  applyTheme(currentTheme);
  if (currentData) setHeroBg(currentData.icon, currentData);
});

// ── Unit toggle ───────────────────────────────────────────────────────────────
unitToggle.addEventListener("click", () => {
  useCelsius = !useCelsius;
  unitToggle.textContent = useCelsius ? "°C / °F" : "°F / °C";
  unitToggle.classList.toggle("fahrenheit", !useCelsius);
  if (currentData) {
    renderCurrentWeather(currentData);
    renderHourly(currentData);
    renderForecast(currentData);
    renderDetails(currentData);
    renderOtherCities(currentCity, true);
    // Re-render history with correct unit
    const coords = cities[currentCity];
    if (coords) renderHistoricalComparison(coords.lat, coords.lon, currentData.name);
    else if (currentData.cityKey === null && currentData._lat) {
      renderHistoricalComparison(currentData._lat, currentData._lon, currentData.name);
    }
  }
  if (trekCache.data) renderTrekCards(trekCache.data);
});

// ── HIGH PRIORITY #1: Language toggle ─────────────────────────────────────────
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "np" : "en";
  localStorage.setItem("nw_lang", currentLang);
  applyLanguage();
  // Re-render everything with new language
  if (currentData) {
    renderCurrentWeather(currentData);
    renderHourly(currentData);
    renderForecast(currentData);
    renderDetails(currentData);
    renderRainAlert(currentData);
    renderOtherCities(currentCity, true);
  }
  if (trekCache.data) renderTrekCards(trekCache.data);
  updateNepalClock();
  renderFestivalCalendar();
  renderMonsoonTracker();
  renderPollenTracker();
  renderAQIStations();
  initNotifyButton();
  // Update section headings
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
});

// ── Back to top ───────────────────────────────────────────────────────────────
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 400);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ── HIGH PRIORITY #3: Search with geocoding fallback ─────────────────────────
async function geocodeNepalCity(query) {
  // First try local match
  const lower = query.toLowerCase().trim();
  const localMatch = Object.keys(cities).find(key =>
    cities[key].name.toLowerCase().includes(lower) ||
    cities[key].nameNp?.includes(query) ||
    key.includes(lower)
  );
  if (localMatch) return { type: "local", key: localMatch };

  // Strategy 1: Google Geocoding API (if key set) — better results for Nepal
  const gmKey = window.GOOGLE_MAPS_KEY;
  if (gmKey) {
    try {
      const r = await Promise.race([
        fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query + ", Nepal")}&key=${gmKey}&language=en&components=country:NP`),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000))
      ]);
      if (r.ok) {
        const d = await r.json();
        if (d.status === "OK" && d.results?.length) {
          const place = d.results[0];
          const lat   = place.geometry.location.lat;
          const lon   = place.geometry.location.lng;
          const comp  = place.address_components?.find(c =>
            c.types.includes("locality") ||
            c.types.includes("sublocality") ||
            c.types.includes("administrative_area_level_3")
          );
          const name = comp?.long_name || place.formatted_address.split(",")[0].trim();
          if (!isInNepal(lat, lon)) return null;
          return { type: "custom", lat, lon, name };
        }
      }
    } catch (e) {
      console.warn("[Search] Google geocoding failed:", e.message);
    }
  }

  // Strategy 2: Nominatim (free fallback)
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + ", Nepal")}&format=json&limit=3&countrycodes=np`;
    const res  = await fetch(url, { headers: { "Accept-Language": "en" } });
    if (!res.ok) throw new Error("Nominatim error");
    const data = await res.json();
    if (data && data.length > 0) {
      const place = data[0];
      const lat   = parseFloat(place.lat);
      const lon   = parseFloat(place.lon);
      const name  = place.display_name.split(",")[0].trim();
      if (!isInNepal(lat, lon)) return null;
      return { type: "custom", lat, lon, name };
    }
  } catch (e) {
    console.warn("[Search] Nominatim geocoding failed:", e);
  }
  return null;
}

async function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) return;

  searchBtn.disabled = true;
  searchInput.disabled = true;
  searchBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

  const result = await geocodeNepalCity(query);

  searchBtn.disabled = false;
  searchInput.disabled = false;
  searchBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
  searchInput.value = "";

  if (!result) {
    showError(t("searchNotFound"));
    setTimeout(() => selectCity(currentCity), 3000);
    return;
  }

  if (result.type === "local") {
    citySelect.value = result.key;
    selectCity(result.key);
  } else {
    // Custom geocoded location — inject a temporary option so the dropdown
    // reflects the active city instead of showing a stale previous value.
    const customKey = `custom_${result.name}`;
    let customOpt = citySelect.querySelector(`option[value="${customKey}"]`);
    if (!customOpt) {
      customOpt = document.createElement("option");
      customOpt.value = customKey;
      customOpt.dataset.custom = "true";
      citySelect.appendChild(customOpt);
    }
    customOpt.textContent = result.name;
    citySelect.value = customKey;

    currentCity = customKey;
    showLoading();
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      const data = await fetchCityWeather(null, result.lat, result.lon, result.name);
      data.cityKey = null;
      currentData  = data;
      document.title = `${result.name} — Nepal Weather · घाम पानी`;
      renderCurrentWeather(data);
      renderHourly(data);
      renderForecast(data);
      renderDetails(data);
      renderRainAlert(data);
      renderOtherCities(currentCity, true);
      renderHistoricalComparison(result.lat, result.lon, result.name);
      checkRainNotification(data);
    } catch (err) {
      console.error(err);
      showError("Couldn't load weather for this location.");
    }
  }
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", e => { if (e.key === "Enter") { hideSuggestions(); handleSearch(); } });
citySelect.addEventListener("change", e => selectCity(e.target.value));

// ── Search autocomplete ───────────────────────────────────────────────────────
const suggestionsEl = document.getElementById("search-suggestions");

function showSuggestions(query) {
  if (!query || query.length < 1) { hideSuggestions(); return; }
  const lower = query.toLowerCase();
  const matches = Object.entries(cities).filter(([key, c]) =>
    c.name.toLowerCase().startsWith(lower) ||
    c.nameNp?.startsWith(query) ||
    c.name.toLowerCase().includes(lower)
  ).slice(0, 6);

  if (!matches.length) { hideSuggestions(); return; }

  suggestionsEl.innerHTML = matches.map(([key, c]) => `
    <div class="suggestion-item" data-key="${key}">
      <span class="sug-name">${c.name}</span>
      <span class="sug-np">${c.nameNp || ""}</span>
    </div>`).join("");
  suggestionsEl.classList.add("visible");

  suggestionsEl.querySelectorAll(".suggestion-item").forEach(item => {
    item.addEventListener("mousedown", e => {
      e.preventDefault();
      const key = item.dataset.key;
      searchInput.value = "";
      hideSuggestions();
      citySelect.value = key;
      selectCity(key);
    });
  });
}

function hideSuggestions() {
  suggestionsEl.classList.remove("visible");
  suggestionsEl.innerHTML = "";
}

searchInput.addEventListener("input", () => showSuggestions(searchInput.value.trim()));
searchInput.addEventListener("blur", () => setTimeout(hideSuggestions, 150));
searchInput.addEventListener("focus", () => { if (searchInput.value.trim()) showSuggestions(searchInput.value.trim()); });

// ── PROXY HELPER ──────────────────────────────────────────────────────────────
// Tries proxies in parallel batches — first success wins, so one slow/dead proxy
// doesn't block the whole news section. Falls back to sequential if needed.
const PROXY_LAST_FAIL = {};   // tracks recently failed proxies to deprioritise them
const PROXY_FAIL_TTL  = 5 * 60 * 1000;   // ignore a failed proxy for 5 min

async function fetchViaProxy(targetUrl) {
  const withTimeout = (promise, ms) =>
    Promise.race([promise, new Promise((_, r) => setTimeout(() => r(new Error("timeout")), ms))]);

  const enc = encodeURIComponent(targetUrl);

  // Each proxy is [id, fetcher]. id is used for failure tracking.
  const proxies = [
    ["allorigins", async () => {
      const r = await withTimeout(fetch(`https://api.allorigins.win/get?url=${enc}`), 7000);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      if (!j.contents || j.contents.length < 100) throw new Error("empty");
      return j.contents;
    }],
    ["corsproxy.io", async () => {
      const r = await withTimeout(fetch(`https://corsproxy.io/?${enc}`), 7000);
      if (!r.ok) throw new Error(r.status);
      const t = await r.text();
      if (!t || t.length < 100) throw new Error("empty");
      return t;
    }],
    ["codetabs", async () => {
      const r = await withTimeout(fetch(`https://api.codetabs.com/v1/proxy/?quest=${enc}`), 7000);
      if (!r.ok) throw new Error(r.status);
      const t = await r.text();
      if (!t || t.length < 100) throw new Error("empty");
      return t;
    }],
    ["thingproxy", async () => {
      const r = await withTimeout(fetch(`https://thingproxy.freeboard.io/fetch/${targetUrl}`), 7000);
      if (!r.ok) throw new Error(r.status);
      const t = await r.text();
      if (!t || t.length < 100) throw new Error("empty");
      return t;
    }],
    ["jsonp.afeld", async () => {
      const r = await withTimeout(fetch(`https://jsonp.afeld.me/?url=${enc}`), 7000);
      if (!r.ok) throw new Error(r.status);
      const t = await r.text();
      if (!t || t.length < 100) throw new Error("empty");
      return t;
    }],
  ];

  const now = Date.now();
  // Sort: recently-failed proxies go to the back
  const sorted = [...proxies].sort(([idA], [idB]) => {
    const aFail = PROXY_LAST_FAIL[idA] || 0;
    const bFail = PROXY_LAST_FAIL[idB] || 0;
    const aRecent = (now - aFail) < PROXY_FAIL_TTL;
    const bRecent = (now - bFail) < PROXY_FAIL_TTL;
    return aRecent === bRecent ? 0 : aRecent ? 1 : -1;
  });

  // Race the top 2 healthy proxies first for speed
  const top2 = sorted.slice(0, 2);
  const result = await Promise.any(top2.map(([id, fn]) =>
    fn().catch(e => { PROXY_LAST_FAIL[id] = Date.now(); throw e; })
  )).catch(() => null);

  if (result) return result;

  // Fall back to remaining proxies sequentially
  for (const [id, fn] of sorted.slice(2)) {
    try { return await fn(); }
    catch { PROXY_LAST_FAIL[id] = Date.now(); }
  }

  throw new Error("All proxies failed for: " + targetUrl);
}

// ── NEWS SECTION ──────────────────────────────────────────────────────────────
const newsGrid = document.getElementById("news-grid");
const newsTabs = document.querySelectorAll(".news-tab");

const SOURCE_LOGOS = {
  "Online Khabar":    "🟢",
  "The Rising Nepal": "🔵",
  "Himalayan Times":  "🔴",
  "Ekantipur":        "🟣",
  "Setopati":         "🟠",
};

const RSS_SOURCES = {
  all: [
    { name: "Online Khabar",    url: "https://english.onlinekhabar.com/feed" },
    { name: "The Rising Nepal", url: "https://risingnepaldaily.com/feed",    fallback: "https://risingnepaldaily.com/rss" },
    { name: "Himalayan Times",  url: "https://thehimalayantimes.com/feed" },
    { name: "Ekantipur",        url: "https://ekantipur.com/rss" },
    { name: "Setopati",         url: "https://www.setopati.com/feed" },
  ],
  onlinekhabar: [
    { name: "Online Khabar",    url: "https://english.onlinekhabar.com/feed" },
  ],
  rising: [
    { name: "The Rising Nepal", url: "https://risingnepaldaily.com/feed",    fallback: "https://risingnepaldaily.com/rss" },
    { name: "Ekantipur",        url: "https://ekantipur.com/rss" },
  ],
  himalayan: [
    { name: "Himalayan Times",  url: "https://thehimalayantimes.com/feed" },
    { name: "Setopati",         url: "https://www.setopati.com/feed" },
  ],
};

const NEWS_CACHE_MS = 15 * 60 * 1000;
let newsCache = {};

function timeAgo(dateStr) {
  const diff  = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);
  if (currentLang === "np") {
    if (days > 0)  return `${toNepaliDigits(days)} दिन अघि`;
    if (hours > 0) return `${toNepaliDigits(hours)} घण्टा अघि`;
    if (mins > 0)  return `${toNepaliDigits(mins)} मिनेट अघि`;
    return "भर्खरै";
  }
  if (days > 0)  return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0)  return `${mins}m ago`;
  return "Just now";
}

function parseRSS(xmlText, sourceName) {
  const parser = new DOMParser();
  const xml    = parser.parseFromString(xmlText, "text/xml");
  if (xml.querySelector("parsererror")) return [];
  const items  = Array.from(xml.querySelectorAll("item")).slice(0, 6);
  return items.map(item => {
    const title   = item.querySelector("title")?.textContent?.trim() || "";
    const url     = item.querySelector("link")?.textContent?.trim() || item.querySelector("guid")?.textContent?.trim() || "#";
    const desc    = item.querySelector("description")?.textContent?.replace(/<[^>]*>/g, "").trim() || "";
    const pubDate = item.querySelector("pubDate")?.textContent?.trim() || "";
    const media   = item.querySelector("content")?.getAttribute("url")
                  || item.querySelector("enclosure")?.getAttribute("url")
                  || item.querySelector("thumbnail")?.getAttribute("url")
                  || (() => { const m = item.querySelector("description")?.textContent?.match(/src="([^"]+\.(jpg|jpeg|png|webp))"/i); return m ? m[1] : null; })();
    return { title, url, description: desc.slice(0, 130), image: media || null, publishedAt: pubDate, source: { name: sourceName } };
  }).filter(a => a.title.length > 3);
}

function showNewsLoading() {
  newsGrid.innerHTML = Array(6).fill(`
    <div class="news-card">
      <div class="skeleton" style="width:100%;height:150px;border-radius:8px;margin-bottom:12px"></div>
      <div class="skeleton" style="width:60%;height:12px;border-radius:4px;margin-bottom:8px"></div>
      <div class="skeleton" style="width:100%;height:18px;border-radius:4px;margin-bottom:6px"></div>
      <div class="skeleton" style="width:80%;height:18px;border-radius:4px;margin-bottom:12px"></div>
      <div class="skeleton" style="width:40%;height:12px;border-radius:4px"></div>
    </div>`).join("");
}

function renderNews(articles) {
  if (!articles || articles.length === 0) {
    newsGrid.innerHTML = `<div class="news-empty"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10l6 6v8a2 2 0 0 1-2 2z"/></svg><p>No articles right now. Try another source.</p></div>`;
    return;
  }
  newsGrid.innerHTML = articles.map(article => {
    const logo = SOURCE_LOGOS[article.source?.name] || "📰";
    const img  = article.image ? `<img class="news-img" src="${article.image}" alt="" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : "";
    const placeholder = `<div class="news-img-placeholder" ${article.image ? 'style="display:none"' : ""}><span style="font-size:2rem">${logo}</span><span style="font-size:0.75rem;margin-top:4px">${article.source?.name || ""}</span></div>`;
    return `
      <a class="news-card" href="${article.url}" target="_blank" rel="noopener noreferrer">
        <div class="news-img-wrap">${img}${placeholder}</div>
        <div class="news-body">
          <div class="news-meta">
            <span class="news-source">${logo} ${article.source?.name || "Unknown"}</span>
            <span class="news-time">${article.publishedAt ? timeAgo(article.publishedAt) : ""}</span>
          </div>
          <h3 class="news-title">${article.title}</h3>
          <p class="news-desc">${article.description || ""}</p>
        </div>
      </a>`;
  }).join("");
}

async function fetchRSS(source) {
  const urls = [source.url, source.fallback].filter(Boolean);

  for (const url of urls) {
    // Strategy 1: rss2json.com free API — no CORS issues, very reliable
    try {
      const r = await Promise.race([
        fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}&count=6`),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 8000))
      ]);
      if (r.ok) {
        const j = await r.json();
        if (j.status === "ok" && j.items?.length) {
          return j.items.map(item => ({
            title:       item.title?.trim() || "",
            url:         item.link || "#",
            description: (item.description || "").replace(/<[^>]*>/g, "").trim().slice(0, 130),
            image:       item.thumbnail || item.enclosure?.link || null,
            publishedAt: item.pubDate || "",
            source:      { name: source.name },
          })).filter(a => a.title.length > 3);
        }
      }
    } catch (e) { console.warn("rss2json failed:", source.name, url, e.message); }

    // Strategy 2: direct fetch
    try {
      const r = await Promise.race([
        fetch(url),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000))
      ]);
      if (r.ok) {
        const text = await r.text();
        const parsed = parseRSS(text, source.name);
        if (parsed.length) return parsed;
      }
    } catch (e) { console.warn("Direct fetch failed:", source.name, url, e.message); }
  }

  // Strategy 3: CORS proxy chain fallback on primary URL
  try {
    const text = await fetchViaProxy(source.url);
    return parseRSS(text, source.name);
  } catch (e) { console.warn("Proxy failed:", source.name, e.message); }

  return [];
}

async function fetchNews(tabKey) {
  const now = Date.now();
  if (newsCache[tabKey] && now - newsCache[tabKey].timestamp < NEWS_CACHE_MS) {
    renderNews(newsCache[tabKey].articles); return;
  }
  showNewsLoading();
  const sources = RSS_SOURCES[tabKey] || RSS_SOURCES.all;
  try {
    const results  = await Promise.allSettled(sources.map(s => fetchRSS(s)));
    const articles = results.filter(r => r.status === "fulfilled" && r.value.length > 0)
      .flatMap(r => r.value).sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)).slice(0, 9);
    if (articles.length === 0) throw new Error("No articles");
    newsCache[tabKey] = { articles, timestamp: now };
    renderNews(articles);
  } catch(err) {
    console.error("News error:", err);
    const errMsg = currentLang === "np" ? "अहिले समाचार लोड गर्न सकिएन।" : "Couldn't load news right now.";
    const retryLabel = currentLang === "np" ? "↻ पुनः प्रयास" : "↻ Retry";
    newsGrid.innerHTML = `<div class="news-empty"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><p>${errMsg}</p><button onclick="fetchNews('${tabKey}')" style="margin-top:0.75rem;background:var(--accent);color:#0f172a;border:none;padding:0.4rem 1rem;border-radius:6px;cursor:pointer;font-size:0.85rem;font-weight:600;">${retryLabel}</button></div>`;
  }
}

newsTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    newsTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    fetchNews(tab.dataset.source);
  });
});

// ── HIGH PRIORITY #4: AI-POWERED HOROSCOPE via Claude API ─────────────────────
const zodiacBtns      = document.querySelectorAll(".zodiac-btn");
const horoscopeResult = document.getElementById("horoscope-result");

const zodiacDates = {
  aries: "Mar 21–Apr 19", taurus: "Apr 20–May 20", gemini: "May 21–Jun 20",
  cancer: "Jun 21–Jul 22", leo: "Jul 23–Aug 22", virgo: "Aug 23–Sep 22",
  libra: "Sep 23–Oct 22", scorpio: "Oct 23–Nov 21", sagittarius: "Nov 22–Dec 21",
  capricorn: "Dec 22–Jan 19", aquarius: "Jan 20–Feb 18", pisces: "Feb 19–Mar 20",
};
const zodiacColors = {
  aries: "#ef4444", taurus: "#22c55e", gemini: "#f59e0b", cancer: "#38bdf8",
  leo: "#f97316", virgo: "#a3e635", libra: "#e879f9", scorpio: "#dc2626",
  sagittarius: "#fb923c", capricorn: "#64748b", aquarius: "#06b6d4", pisces: "#818cf8",
};

let horoscopeCache = {};
const HORO_CACHE_MS = 60 * 60 * 1000;

function showHoroscopeLoading() {
  horoscopeResult.innerHTML = `
    <div class="horoscope-card">
      <div class="horo-top">
        <div class="skeleton" style="width:56px;height:56px;border-radius:50%"></div>
        <div style="flex:1">
          <div class="skeleton" style="width:120px;height:22px;border-radius:6px;margin-bottom:8px"></div>
          <div class="skeleton" style="width:90px;height:13px;border-radius:4px"></div>
        </div>
      </div>
      <div style="margin-top:1rem;color:var(--text-secondary);font-size:0.85rem;display:flex;align-items:center;gap:0.5rem">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        ${t("horoLoading")}
      </div>
    </div>`;
}

async function generateHoroscopeWithClaude(sign, period) {
  const label    = sign.charAt(0).toUpperCase() + sign.slice(1);
  const isNepali = currentLang === "np";
  const langNote = isNepali ? "Write the horoscope entirely in Nepali (Devanagari script)." : "Write in English.";
  const dateNote = `Today is ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.`;
  const periodLabel = { daily: "today", weekly: "this week", monthly: "this month" }[period] || "today";

  const prompt = `You are a warm, insightful astrologer specializing in Nepal. Write a ${period} horoscope for ${label} (${zodiacDates[sign]}) for ${periodLabel}.

${dateNote} ${langNote}

Include guidance about: love/relationships, career/finances, health/wellbeing, and a lucky tip relevant to Nepal (could mention mountains, festivals, seasons). Keep it positive yet realistic, 3-4 sentences. Do NOT include any preamble, just the horoscope text itself.`;

  // ── API calls go through a server-side proxy so the key is never in the browser.
  // Deploy cloudflare-worker.js to Cloudflare Workers and set HOROSCOPE_PROXY_URL below.
  // While unset, the feature shows a helpful setup message instead of crashing.
  const HOROSCOPE_PROXY_URL = window.HOROSCOPE_PROXY_URL || "";
  if (!HOROSCOPE_PROXY_URL) {
    return "Horoscope service not configured yet. Deploy cloudflare-worker.js to Cloudflare Workers, then add: <script>window.HOROSCOPE_PROXY_URL='https://your-worker.workers.dev'</script> in index.html.";
  }

  const response = await fetch(HOROSCOPE_PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt })
  });

  if (!response.ok) throw new Error(`Proxy ${response.status}`);
  const data = await response.json();
  return data.text?.trim() || "Stars are aligned in your favor today.";
}

function renderHoroscope(sign, text, period) {
  const color  = zodiacColors[sign] || "#38bdf8";
  const label  = sign.charAt(0).toUpperCase() + sign.slice(1);
  const symbol = document.querySelector(`.zodiac-btn[data-sign="${sign}"]`)?.textContent.split(" ")[0] || "✨";

  horoscopeResult.innerHTML = `
    <div class="horoscope-card" style="--sign-color:${color}">
      <div class="horo-top">
        <div class="horo-symbol">${symbol}</div>
        <div class="horo-identity">
          <h3>${label}</h3>
          <span class="horo-dates">${zodiacDates[sign] || ""}</span>
        </div>
        <div class="horo-period-tabs">
          <button class="horo-tab ${period==="daily"?"active":""}" data-period="daily">Daily</button>
          <button class="horo-tab ${period==="weekly"?"active":""}" data-period="weekly">Weekly</button>
          <button class="horo-tab ${period==="monthly"?"active":""}" data-period="monthly">Monthly</button>
        </div>
      </div>
      <p class="horo-text">${text}</p>
      <div class="horo-footer">
        <span>${t("horoPowered")}</span>
        <span class="horo-refresh" id="horo-refresh">${t("horoRefresh")}</span>
      </div>
    </div>`;

  document.querySelectorAll(".horo-tab").forEach(tab => {
    tab.addEventListener("click", () => fetchHoroscope(sign, tab.dataset.period, true));
  });
  document.getElementById("horo-refresh").addEventListener("click", () => {
    delete horoscopeCache[`${sign}_${period}`];
    fetchHoroscope(sign, period, true);
  });
}

async function fetchHoroscope(sign, period = "daily", forceScroll = false) {
  const cacheKey = `${sign}_${period}_${currentLang}`;
  const now = Date.now();
  if (horoscopeCache[cacheKey] && now - horoscopeCache[cacheKey].timestamp < HORO_CACHE_MS) {
    renderHoroscope(sign, horoscopeCache[cacheKey].text, period);
    return;
  }
  showHoroscopeLoading();
  if (forceScroll) horoscopeResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  try {
    const horoText = await generateHoroscopeWithClaude(sign, period);
    horoscopeCache[cacheKey] = { text: horoText, timestamp: now };
    renderHoroscope(sign, horoText, period);
  } catch(err) {
    console.error("Horoscope error:", err);
    horoscopeResult.innerHTML = `
      <div class="horoscope-card">
        <div class="horo-empty">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <p>${t("horoError")}</p>
        </div>
      </div>`;
  }
}

zodiacBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    zodiacBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const sign = btn.dataset.sign;
    localStorage.setItem("nw_sign", sign);
    fetchHoroscope(sign, "daily", true);
  });
});

const savedSign = localStorage.getItem("nw_sign");
if (savedSign) {
  const savedBtn = document.querySelector(`.zodiac-btn[data-sign="${savedSign}"]`);
  if (savedBtn) { savedBtn.classList.add("active"); fetchHoroscope(savedSign, "daily"); }
}

// ── NEPAL TIME & BIKRAM SAMBAT DATE ──────────────────────────────────────────
function getNepalTime() {
  const now       = new Date();
  const utcMs     = now.getTime() + now.getTimezoneOffset() * 60000;
  const nstOffset = (5 * 60 + 45) * 60000;
  return new Date(utcMs + nstOffset);
}

// Convert ASCII digits to Devanagari numerals (०१२३४५६७८९)
function toNepaliDigits(str) {
  return String(str).replace(/[0-9]/g, d => "०१२३४५६७८९"[d]);
}

const BS_MONTHS = ["Baisakh","Jestha","Ashadh","Shrawan","Bhadra","Ashwin","Kartik","Mangsir","Poush","Magh","Falgun","Chaitra"];
const BS_MONTHS_NP = ["बैशाख","जेठ","असार","श्रावण","भदौ","आश्विन","कार्तिक","मंसिर","पौष","माघ","फाल्गुन","चैत्र"];

const BS_DATA = [
  [2078, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [2079, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [2080, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [2081, 31, 31, 32, 31, 31, 30, 30, 30, 30, 29, 29, 31],
  [2082, 31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [2083, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [2084, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [2085, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [2086, 31, 31, 32, 31, 31, 30, 30, 29, 30, 29, 30, 30],
];

const REF_AD = new Date(2026, 4, 29);
const REF_BS = { year: 2083, month: 2, day: 15 };

function getBSDaysInMonth(year, month) {
  const row = BS_DATA.find(r => r[0] === year);
  return row ? row[month] : 30;
}

function adToBS(adDate) {
  const adMid  = new Date(adDate.getFullYear(), adDate.getMonth(), adDate.getDate());
  const refMid = new Date(REF_AD.getFullYear(), REF_AD.getMonth(), REF_AD.getDate());
  let daysLeft = Math.round((adMid - refMid) / 86400000);
  let { year: bsYear, month: bsMonth, day: bsDay } = REF_BS;

  if (daysLeft >= 0) {
    while (daysLeft > 0) {
      const mDays = getBSDaysInMonth(bsYear, bsMonth) - bsDay;
      if (daysLeft <= mDays) { bsDay += daysLeft; daysLeft = 0; }
      else { daysLeft -= (mDays + 1); bsDay = 1; bsMonth++; if (bsMonth > 12) { bsMonth = 1; bsYear++; } }
    }
  } else {
    daysLeft = Math.abs(daysLeft);
    while (daysLeft > 0) {
      if (daysLeft < bsDay) { bsDay -= daysLeft; daysLeft = 0; }
      else { daysLeft -= bsDay; bsMonth--; if (bsMonth < 1) { bsMonth = 12; bsYear--; } bsDay = getBSDaysInMonth(bsYear, bsMonth); }
    }
  }
  return { year: bsYear, month: bsMonth, day: bsDay };
}

function updateNepalClock() {
  const nst    = getNepalTime();
  const timeEl = document.getElementById("nepal-time");
  const adEl   = document.getElementById("nepal-date-ad");
  const bsEl   = document.getElementById("nepal-date-bs");
  if (!timeEl) return;

  const hh   = nst.getHours();
  const mm   = String(nst.getMinutes()).padStart(2, "0");
  const ss   = String(nst.getSeconds()).padStart(2, "0");
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12  = hh % 12 || 12;

  if (currentLang === "np") {
    // Proper Nepali time-of-day labels
    let npAmpm;
    if (hh >= 4 && hh < 12)       npAmpm = "बिहान";   // 4am–12pm: morning
    else if (hh >= 12 && hh < 16) npAmpm = "दिउँसो";  // 12pm–4pm: afternoon
    else if (hh >= 16 && hh < 20) npAmpm = "साँझ";    // 4pm–8pm: evening
    else                           npAmpm = "राति";    // 8pm–4am: night
    timeEl.textContent = `${toNepaliDigits(h12)}:${toNepaliDigits(mm)}:${toNepaliDigits(ss)} ${npAmpm}`;
  } else {
    timeEl.textContent = `${h12}:${mm}:${ss} ${ampm}`;
  }

  adEl.textContent = nst.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });

  const bs = adToBS(nst);
  const monthNames = currentLang === "np" ? BS_MONTHS_NP : BS_MONTHS;
  if (currentLang === "np") {
    // Full Devanagari: १५ जेठ २०८२ BS
    bsEl.textContent = `${toNepaliDigits(bs.day)} ${monthNames[bs.month - 1]} ${toNepaliDigits(bs.year)} BS`;
  } else {
    bsEl.textContent = `${bs.day} ${monthNames[bs.month - 1]} ${bs.year} BS`;
  }
}

// ── TREKKING & MOUNTAIN WEATHER ───────────────────────────────────────────────
const trekGrid = document.getElementById("trek-grid");
const TREK_CACHE_MS = 30 * 60 * 1000;
let trekCache = {};

function renderTrekSkeleton() {
  if (!trekGrid) return;
  trekGrid.innerHTML = Array(8).fill(`
    <div class="trek-card">
      <div class="skeleton" style="width:80%;height:14px;border-radius:4px;margin-bottom:10px"></div>
      <div class="skeleton" style="width:50%;height:28px;border-radius:4px;margin-bottom:8px"></div>
      <div class="skeleton" style="width:65%;height:12px;border-radius:4px;margin-bottom:6px"></div>
      <div class="skeleton" style="width:40%;height:12px;border-radius:4px"></div>
    </div>`).join("");
}

async function fetchTrekWeather() {
  if (!trekGrid) return;
  const now = Date.now();
  if (trekCache.data && now - trekCache.ts < TREK_CACHE_MS) {
    renderTrekCards(trekCache.data);
    return;
  }
  renderTrekSkeleton();

  // Batch all trek locations in one call each (Open-Meteo has no batch endpoint)
  const results = await Promise.allSettled(treks.map(async trek => {
    const url = `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${trek.lat}&longitude=${trek.lon}` +
      `&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum` +
      `&timezone=Asia%2FKathmandu&forecast_days=3`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error");
    const d = await res.json();
    const cur = d.current;
    const daily = d.daily;
    // Build 3-day mini forecast
    const miniForecast = daily.time.map((dateStr, i) => ({
      dayKey:  DAYS_KEYS[new Date(dateStr).getDay()],
      highC:   daily.temperature_2m_max[i],
      lowC:    daily.temperature_2m_min[i],
      icon:    decodeWeatherCode(daily.weather_code[i]).icon,
      precip:  daily.precipitation_probability_max[i] ?? null,
    }));
    return {
      trek,
      tempC:       cur.temperature_2m,
      feelsC:      cur.apparent_temperature,
      windKmh:     Math.round(cur.wind_speed_10m),
      humidity:    cur.relative_humidity_2m,
      weatherCode: cur.weather_code,
      highC:       daily.temperature_2m_max[0],
      lowC:        daily.temperature_2m_min[0],
      precipProb:  daily.precipitation_probability_max[0] ?? null,
      precipMm:    daily.precipitation_sum[0] ?? null,
      cond:        trekCondition(cur.weather_code, cur.wind_speed_10m, cur.temperature_2m, trek.elev),
      miniForecast,
    };
  }));

  const data = results
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);

  trekCache = { data, ts: now };
  renderTrekCards(data);
}

function renderTrekCards(data) {
  if (!trekGrid) return;
  if (!data.length) {
    trekGrid.innerHTML = `<p style="color:var(--text-secondary);padding:1rem">Could not load trekking data.</p>`;
    return;
  }
  trekGrid.innerHTML = data.map(d => {
    const { trek, tempC, feelsC, windKmh, weatherCode, highC, lowC, precipProb, precipMm, cond, miniForecast } = d;
    const name    = currentLang === "np" ? trek.nameNp : trek.name;
    const wxl     = t(decodeWeatherCode(weatherCode).labelKey);
    const elevStr = trek.elev >= 1000 ? `${(trek.elev / 1000).toFixed(1)}km` : `${trek.elev}m`;
    const precipStr = precipMm > 0
      ? `💧 ${precipProb}% · ${precipMm.toFixed(1)}mm`
      : precipProb !== null ? `💧 ${precipProb}%` : "";
    const tempDisp  = toDisplayNum(tempC);
    const highDisp  = toDisplayNum(highC);
    const lowDisp   = toDisplayNum(lowC);
    const unitLabel = useCelsius ? "C" : "F";

    const miniHTML = miniForecast ? miniForecast.map((f, i) => `
      <div class="trek-mini-day">
        <div class="trek-mini-label">${i === 0 ? (currentLang === "np" ? "आज" : "Today") : t(f.dayKey)}</div>
        <div class="trek-mini-icon">${getIcon(f.icon, null)}</div>
        <div class="trek-mini-temps">${toDisplayNum(f.highC)}°<span>/${toDisplayNum(f.lowC)}°</span></div>
        ${f.precip !== null ? `<div class="trek-mini-precip">💧${f.precip}%</div>` : ""}
      </div>`).join("") : "";

    return `
    <div class="trek-card">
      <div class="trek-card-top">
        <span class="trek-icon">${trek.icon}</span>
        <div class="trek-meta">
          <div class="trek-name">${name}</div>
          <div class="trek-region">${trek.region} · ${elevStr}</div>
        </div>
        <span class="trek-cond-dot" title="${cond.label}" style="color:${cond.color}">●</span>
      </div>
      <div class="trek-temp">${tempDisp}°<span class="trek-unit">${unitLabel}</span></div>
      <div class="trek-wx">${wxl}</div>
      <div class="trek-details">
        <span>H: ${highDisp}° L: ${lowDisp}°</span>
        <span>💨 ${windKmh} km/h</span>
        ${precipStr ? `<span>${precipStr}</span>` : ""}
      </div>
      ${miniHTML ? `<div class="trek-mini-forecast">${miniHTML}</div>` : ""}
      <div class="trek-cond-bar" style="--cond-color:${cond.color}">
        <span class="trek-cond-label">${currentLang === "np" ? cond.labelNp : cond.label} ${currentLang === "np" ? "अवस्था" : "conditions"}</span>
      </div>
    </div>`;
  }).join("");
}

// ── RADAR MAP TAB SWITCHER ────────────────────────────────────────────────────
const radarIframe = document.getElementById("radar-iframe");
const radarTabs   = document.querySelectorAll(".radar-tab");

const RADAR_LAYERS = {
  precipitation: "rain",
  temperature:   "temp",
  wind:          "wind",
  clouds:        "clouds",
};

if (radarIframe && radarTabs.length) {
  radarTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      radarTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const layer = RADAR_LAYERS[tab.dataset.layer] || "rain";
      radarIframe.src = `https://embed.windy.com/embed2.html?lat=28.0&lon=84.0&detailLat=27.7&detailLon=85.3&width=650&height=450&zoom=6&level=surface&overlay=${layer}&product=ecmwf&menu=&message=true&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1`;
    });
  });
}


// ══════════════════════════════════════════════════════════════════════════════
// ── 1. NEPAL FESTIVAL & HOLIDAY CALENDAR ──────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
const FESTIVALS = [
  // Fixed BS dates converted to approximate AD — stored as {bsMonth, bsDay, name, nameNp, type}
  // type: "public" | "festival" | "religious"
  { month:1,  day:1,  name:"Nepali New Year (Baisakh 1)",      nameNp:"नयाँ वर्ष (बैशाख १)",          type:"public",   icon:"🎊" },
  { month:1,  day:11, name:"Ubhauli (Kirat Festival)",          nameNp:"उभौली पर्व",                    type:"festival", icon:"🌱" },
  { month:2,  day:15, name:"Buddha Jayanti",                    nameNp:"बुद्ध जयन्ती",                  type:"public",   icon:"☸️" },
  { month:3,  day:15, name:"Sithinakha",                        nameNp:"सिठिनखः",                       type:"festival", icon:"🌊" },
  { month:4,  day:1,  name:"Monsoon Season Begins",             nameNp:"मनसुन सुरु",                    type:"festival", icon:"🌧️" },
  { month:5,  day:15, name:"Ghanta Karna",                      nameNp:"घण्टाकर्ण",                     type:"festival", icon:"🔔" },
  { month:5,  day:18, name:"Gai Jatra",                         nameNp:"गाईजात्रा",                     type:"festival", icon:"🐄" },
  { month:5,  day:29, name:"Krishna Janmashtami",               nameNp:"कृष्ण जन्माष्टमी",              type:"religious",icon:"🦚" },
  { month:6,  day:1,  name:"Indra Jatra",                       nameNp:"इन्द्रजात्रा",                  type:"festival", icon:"⚡" },
  { month:6,  day:15, name:"Constitution Day",                  nameNp:"संविधान दिवस",                  type:"public",   icon:"📜" },
  { month:7,  day:1,  name:"Ghatasthapana (Dashain begins)",    nameNp:"घटस्थापना (दशैँ)",              type:"public",   icon:"🏮" },
  { month:7,  day:10, name:"Vijaya Dashami",                    nameNp:"विजया दशमी",                    type:"public",   icon:"🎆" },
  { month:7,  day:29, name:"Kojagrat Purnima",                  nameNp:"कोजाग्रत पूर्णिमा",             type:"religious",icon:"🌕" },
  { month:8,  day:1,  name:"Tihar / Deepawali (Kaag Tihar)",    nameNp:"तिहार (काग)",                   type:"public",   icon:"🪔" },
  { month:8,  day:3,  name:"Laxmi Puja (Tihar)",                nameNp:"लक्ष्मी पूजा (तिहार)",          type:"public",   icon:"✨" },
  { month:8,  day:5,  name:"Bhai Tika",                         nameNp:"भाइटीका",                       type:"public",   icon:"❤️" },
  { month:8,  day:15, name:"Chhath Parwa",                      nameNp:"छठ पर्व",                       type:"public",   icon:"🌅" },
  { month:9,  day:1,  name:"Yomari Punhi",                      nameNp:"योमरी पुन्हि",                  type:"festival", icon:"🍡" },
  { month:9,  day:29, name:"Udhauli (Kirat Festival)",          nameNp:"उधौली पर्व",                    type:"festival", icon:"🍂" },
  { month:10, day:1,  name:"Sonam Lhosar (Tamang New Year)",    nameNp:"सोनाम ल्होसार",                 type:"festival", icon:"🎋" },
  { month:10, day:15, name:"National Unity Day",                nameNp:"राष्ट्रिय एकता दिवस",           type:"public",   icon:"🇳🇵" },
  { month:11, day:7,  name:"Maha Shivaratri",                   nameNp:"महाशिवरात्रि",                  type:"public",   icon:"🔱" },
  { month:11, day:15, name:"Gyalpo Lhosar (Tibetan New Year)",  nameNp:"ग्याल्पो ल्होसार",              type:"festival", icon:"🐉" },
  { month:12, day:1,  name:"Holi (Fagu Purnima)",               nameNp:"होली",                          type:"public",   icon:"🎨" },
  { month:12, day:7,  name:"Ghode Jatra",                       nameNp:"घोडेजात्रा",                    type:"festival", icon:"🐎" },
];

function renderFestivalCalendar() {
  const grid = document.getElementById("festival-grid");
  if (!grid) return;

  const now = getNepalTime();
  const bs  = adToBS(now);

  // Convert a BS {month, day} to total days from BS year start for comparison
  function bsDayOfYear(month, day) {
    // Use fixed 30-day months for comparison purposes (accurate within ±2 days)
    return (month - 1) * 30 + day;
  }

  const todayDoy = bsDayOfYear(bs.month, bs.day);

  const upcoming = FESTIVALS.map(f => {
    let diff = bsDayOfYear(f.month, f.day) - todayDoy;
    if (diff < 0) diff += 365; // wrap to next year
    return { ...f, diff };
  }).sort((a, b) => a.diff - b.diff).slice(0, 8);

  grid.innerHTML = upcoming.map(f => {
    const name  = currentLang === "np" ? f.nameNp : f.name;
    let badge, badgeClass;
    if (f.diff === 0)      { badge = t("festToday");    badgeClass = "today"; }
    else if (f.diff === 1) { badge = t("festTomorrow"); badgeClass = "tomorrow"; }
    else                   { badge = `${f.diff} ${t("festDaysLeft")}`; badgeClass = f.diff <= 7 ? "soon" : "upcoming"; }

    const typeColor = { public:"#38bdf8", festival:"#f59e0b", religious:"#a78bfa" }[f.type] || "#94a3b8";
    return `
      <div class="festival-card" style="--fest-color:${typeColor}">
        <div class="fest-icon">${f.icon}</div>
        <div class="fest-info">
          <div class="fest-name">${name}</div>
          <div class="fest-date">${currentLang === "np" ? BS_MONTHS_NP[f.month-1] : BS_MONTHS[f.month-1]} ${currentLang === "np" ? toNepaliDigits(f.day) : f.day}</div>
        </div>
        <span class="fest-badge fest-${badgeClass}">${badge}</span>
      </div>`;
  }).join("");
}

// ══════════════════════════════════════════════════════════════════════════════
// ── 2. MONSOON TRACKER ────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
// Nepal monsoon: approx Jun 13 – Sep 23 (Ashadh 1 – Ashwin 7 in BS)
// Historical avg rainfall for Kathmandu during monsoon: ~1200mm
const MONSOON_START_BS = { month: 3, day: 1  }; // Ashadh 1
const MONSOON_END_BS   = { month: 6, day: 15 }; // Ashwin 15
const MONSOON_HIST_MM  = 1200;

async function renderMonsoonTracker() {
  const body = document.getElementById("monsoon-body");
  if (!body) return;

  const now = getNepalTime();
  const bs  = adToBS(now);

  // Update subtitle dynamically with current BS year
  const subtitleEl = document.querySelector(".monsoon-subtitle");
  if (subtitleEl) {
    const yearStr = currentLang === "np" ? toNepaliDigits(bs.year) : bs.year;
    subtitleEl.textContent = currentLang === "np"
      ? `${yearStr} को मनसुन प्रगति बनाम ऐतिहासिक औसत`
      : `${bs.year} season progress vs historical average`;
  }
  const bsDOY = (m, d) => (m - 1) * 30 + d;
  const curVal   = bsDOY(bs.month, bs.day);
  const startVal = bsDOY(MONSOON_START_BS.month, MONSOON_START_BS.day);
  const endVal   = bsDOY(MONSOON_END_BS.month, MONSOON_END_BS.day);
  const isMonsoon = curVal >= startVal && curVal <= endVal;
  const daysTotal = endVal - startVal;
  const daysElapsed = isMonsoon ? Math.max(0, curVal - startVal) : 0;
  const pct = isMonsoon ? Math.min(100, Math.round((daysElapsed / daysTotal) * 100)) : 0;

  // Fetch cumulative precipitation for this monsoon season from Open-Meteo
  let totalMm = null;
  try {
    // Start date of current monsoon season in AD (approx June 13 current year)
    const year = now.getFullYear();
    const startAD = `${year}-06-13`;
    const todayAD = now.toISOString().slice(0,10);
    if (isMonsoon && todayAD >= startAD) {
      const r = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240` +
        `&daily=precipitation_sum&timezone=Asia%2FKathmandu` +
        `&start_date=${startAD}&end_date=${todayAD}`
      );
      if (r.ok) {
        const d = await r.json();
        totalMm = d.daily?.precipitation_sum?.reduce((a, b) => a + (b || 0), 0) || 0;
        totalMm = Math.round(totalMm);
      }
    }
  } catch(e) { console.warn("Monsoon rain fetch failed", e); }

  const mNames = currentLang === "np" ? BS_MONTHS_NP : BS_MONTHS;
  const statusLabel = isMonsoon ? t("monsoonActive") :
    curVal < startVal ? `${t("monsoonStarts")}: ${mNames[MONSOON_START_BS.month-1]} ${MONSOON_START_BS.day}` :
    `${t("monsoonEnds")}: next ${mNames[MONSOON_START_BS.month-1]} ${MONSOON_START_BS.day}`;

  const progressColor = pct < 33 ? "#38bdf8" : pct < 66 ? "#22c55e" : "#f59e0b";

  body.innerHTML = `
    <div class="monsoon-card">
      <div class="monsoon-status">
        <span class="monsoon-dot" style="background:${isMonsoon ? "#22c55e" : "#64748b"}"></span>
        <span class="monsoon-label">${statusLabel}</span>
        ${isMonsoon ? `<span class="monsoon-pct">${pct}% ${currentLang==="np" ? "पूरा" : "complete"}</span>` : ""}
      </div>
      ${isMonsoon ? `
      <div class="monsoon-progress-wrap">
        <div class="monsoon-progress-track">
          <div class="monsoon-progress-fill" style="width:${pct}%;background:${progressColor}"></div>
        </div>
        <div class="monsoon-progress-labels">
          <span>${currentLang==="np" ? BS_MONTHS_NP[MONSOON_START_BS.month-1] : BS_MONTHS[MONSOON_START_BS.month-1]} ${MONSOON_START_BS.day}</span>
          <span>${daysElapsed} / ${daysTotal} ${currentLang==="np" ? "दिन" : "days"}</span>
          <span>${currentLang==="np" ? BS_MONTHS_NP[MONSOON_END_BS.month-1] : BS_MONTHS[MONSOON_END_BS.month-1]} ${MONSOON_END_BS.day}</span>
        </div>
      </div>
      <div class="monsoon-stats">
        ${totalMm !== null ? `
        <div class="monsoon-stat">
          <div class="monsoon-stat-val">${totalMm} mm</div>
          <div class="monsoon-stat-label">${t("monsoonTotal")}</div>
        </div>
        <div class="monsoon-stat">
          <div class="monsoon-stat-val">${MONSOON_HIST_MM} mm</div>
          <div class="monsoon-stat-label">${t("monsoonAvg")}</div>
        </div>
        <div class="monsoon-stat">
          <div class="monsoon-stat-val" style="color:${totalMm >= MONSOON_HIST_MM * (pct/100) ? "#22c55e" : "#f97316"}">
            ${totalMm >= MONSOON_HIST_MM * (pct/100) ? "▲" : "▼"} ${Math.abs(Math.round(totalMm - MONSOON_HIST_MM * (pct/100)))} mm
          </div>
          <div class="monsoon-stat-label">${currentLang==="np" ? "औसतसँग भिन्नता" : "vs expected"}</div>
        </div>` : ""}
      </div>` : ""}
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// ── 3. HISTORICAL WEATHER COMPARISON ─────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
async function renderHistoricalComparison(lat, lon, cityName) {
  const body = document.getElementById("history-body");
  const nameEl = document.getElementById("history-city-name");
  if (!body) return;
  if (nameEl) nameEl.textContent = cityName || "Kathmandu";

  body.innerHTML = `<div class="history-loading"><div class="skeleton" style="height:120px;border-radius:10px"></div></div>`;

  try {
    const now    = getNepalTime();
    const year   = now.getFullYear();
    const mm     = String(now.getMonth() + 1).padStart(2, "0");
    const dd     = String(now.getDate()).padStart(2, "0");
    const today  = `${year}-${mm}-${dd}`;

    // Fetch 30-year historical average for same day (1991–2020)
    const histUrl = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}` +
      `&start_date=1991-${mm}-${dd}&end_date=2020-${mm}-${dd}` +
      `&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKathmandu`;

    const [histRes, todayRes] = await Promise.all([
      fetch(histUrl),
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKathmandu` +
        `&start_date=${today}&end_date=${today}`)
    ]);

    if (!histRes.ok || !todayRes.ok) throw new Error("API error");
    const histData  = await histRes.json();
    const todayData = await todayRes.json();

    const histMaxArr = histData.daily?.temperature_2m_max?.filter(v => v !== null) || [];
    const histMinArr = histData.daily?.temperature_2m_min?.filter(v => v !== null) || [];
    const avgMax = histMaxArr.length ? Math.round(histMaxArr.reduce((a,b) => a+b,0) / histMaxArr.length * 10)/10 : null;
    const avgMin = histMinArr.length ? Math.round(histMinArr.reduce((a,b) => a+b,0) / histMinArr.length * 10)/10 : null;

    const todMax = todayData.daily?.temperature_2m_max?.[0];
    const todMin = todayData.daily?.temperature_2m_min?.[0];

    if (avgMax === null || todMax === null) throw new Error("No data");

    const diffMax = Math.round((todMax - avgMax) * 10) / 10;
    const diffMin = Math.round((todMin - avgMin) * 10) / 10;
    const avgDiff = Math.round((diffMax + diffMin) / 2 * 10) / 10;

    // Apply unit conversion for display (diff is always in °C for comparison logic)
    const displayDiff = useCelsius ? Math.abs(avgDiff) : Math.abs(Math.round(avgDiff * 9/5 * 10)/10);
    const unitSuffix  = useCelsius ? "C" : "F";

    const color = avgDiff > 1 ? "#ef4444" : avgDiff < -1 ? "#38bdf8" : "#22c55e";
    const label = avgDiff > 1 ? t("histWarmer") : avgDiff < -1 ? t("histCooler") : t("histNormal");
    const arrow = avgDiff > 0 ? "▲" : avgDiff < 0 ? "▼" : "●";

    const barMax = 5;
    const barW = Math.min(100, Math.abs(avgDiff) / barMax * 100);

    body.innerHTML = `
      <div class="history-card">
        <div class="history-verdict" style="color:${color}">
          ${arrow} ${displayDiff}°${unitSuffix} ${label}
        </div>
        <div class="history-bar-wrap">
          <div class="history-bar-track">
            <div class="history-bar-center"></div>
            <div class="history-bar-fill" style="width:${barW}%;background:${color};${avgDiff >= 0 ? "left:50%" : "right:50%;"}"></div>
          </div>
          <div class="history-bar-labels">
            <span>${currentLang==="np" ? "चिसो" : "Cooler"}</span>
            <span>${currentLang==="np" ? "औसत" : "Average"}</span>
            <span>${currentLang==="np" ? "गर्म" : "Warmer"}</span>
          </div>
        </div>
        <div class="history-stats">
          <div class="history-stat">
            <div class="history-stat-row">
              <span>${currentLang==="np" ? "आज उच्च" : "Today High"}</span>
              <span style="font-weight:600">${toDisplayNum(todMax)}°</span>
            </div>
            <div class="history-stat-row muted">
              <span>${currentLang==="np" ? "३०-वर्ष औसत" : "30yr avg"}</span>
              <span>${toDisplayNum(avgMax)}°</span>
            </div>
          </div>
          <div class="history-stat">
            <div class="history-stat-row">
              <span>${currentLang==="np" ? "आज न्यून" : "Today Low"}</span>
              <span style="font-weight:600">${toDisplayNum(todMin)}°</span>
            </div>
            <div class="history-stat-row muted">
              <span>${currentLang==="np" ? "३०-वर्ष औसत" : "30yr avg"}</span>
              <span>${toDisplayNum(avgMin)}°</span>
            </div>
          </div>
        </div>
        <div class="history-note">${currentLang==="np" ? "स्रोत: Open-Meteo Archive (1991–2020)" : "Source: Open-Meteo Archive 1991–2020"}</div>
      </div>`;
  } catch(e) {
    body.innerHTML = `<p style="color:var(--text-secondary);padding:1rem;font-size:0.875rem">Historical data unavailable right now.</p>`;
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// ── 4. KATHMANDU VALLEY AQI STATIONS ─────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
const AQI_STATIONS = [
  { name: "Ratnapark",      nameNp: "रत्नपार्क",      lat: 27.7041, lon: 85.3145 },
  { name: "Pulchowk",       nameNp: "पुल्चोक",        lat: 27.6777, lon: 85.3175 },
  { name: "Kirtipur",       nameNp: "कीर्तिपुर",       lat: 27.6765, lon: 85.2789 },
  { name: "Bhaktapur",      nameNp: "भक्तपुर",        lat: 27.6722, lon: 85.4298 },
  { name: "Boudha",         nameNp: "बौद्ध",           lat: 27.7215, lon: 85.3621 },
  { name: "Thankot",        nameNp: "थानकोट",          lat: 27.7004, lon: 85.2006 },
];

async function renderAQIStations() {
  const grid = document.getElementById("aqi-stations-grid");
  if (!grid) return;
  grid.innerHTML = AQI_STATIONS.map(s =>
    `<div class="aqi-station-card skeleton" id="aqi-${s.name.toLowerCase().replace(/\s/g,'-')}">
      <div class="aqi-st-name">${currentLang==="np" ? s.nameNp : s.name}</div>
      <div class="aqi-st-val">—</div>
    </div>`
  ).join("");

  const results = await Promise.allSettled(AQI_STATIONS.map(s =>
    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${s.lat}&longitude=${s.lon}&current=us_aqi,pm2_5&timezone=Asia%2FKathmandu`)
      .then(r => r.ok ? r.json() : null).catch(() => null)
  ));

  results.forEach((res, i) => {
    const s    = AQI_STATIONS[i];
    const id   = `aqi-${s.name.toLowerCase().replace(/\s/g,'-')}`;
    const card = document.getElementById(id);
    if (!card) return;

    const aqi  = res.status === "fulfilled" && res.value ? res.value.current?.us_aqi : null;
    const pm25 = res.status === "fulfilled" && res.value ? res.value.current?.pm2_5 : null;
    const info = aqi !== null ? aqiLabel(aqi) : null;
    const name = currentLang === "np" ? s.nameNp : s.name;

    card.classList.remove("skeleton");
    card.style.setProperty("--aqi-color", info?.color || "#64748b");
    card.innerHTML = `
      <div class="aqi-st-name">${name}</div>
      <div class="aqi-st-val" style="color:${info?.color || "var(--text-secondary)"}">${aqi ?? "—"}</div>
      <div class="aqi-st-label">${info?.label || ""}</div>
      ${pm25 !== null ? `<div class="aqi-st-pm">PM2.5: ${Math.round(pm25)} µg/m³</div>` : ""}`;
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// ── 5. POLLEN & ALLERGY TRACKER ───────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
// Based on Kathmandu Valley seasonal pollen research
const POLLEN_DATA = [
  // Each entry: BS months (1-12), pollen type, risk level (0=low,1=mod,2=high,3=vhigh)
  { name: "Tree Pollen",    nameNp: "रुखको पराग",       icon: "🌳",
    risk: [1,2,3,3,2,1,0,0,0,0,1,1], // peak Chaitra-Baisakh (Mar-May) },
    triggers: "Oak, Alder, Birch" },
  { name: "Grass Pollen",   nameNp: "घाँसको पराग",      icon: "🌿",
    risk: [0,1,2,3,3,2,1,1,1,1,0,0], // peak Jestha-Ashadh (May-Jun)
    triggers: "Timothy, Ryegrass" },
  { name: "Weed Pollen",    nameNp: "झारको पराग",       icon: "🌾",
    risk: [0,0,1,1,2,2,3,3,2,1,0,0], // peak monsoon season
    triggers: "Mugwort, Ragweed" },
  { name: "Mold / Spores",  nameNp: "ढुसी / बीजाणु",   icon: "🍄",
    risk: [0,0,1,1,2,3,3,3,2,1,0,0], // peak monsoon
    triggers: "Aspergillus, Alternaria" },
];

function renderPollenTracker() {
  const body = document.getElementById("pollen-body");
  if (!body) return;

  const now     = getNepalTime();
  const bs      = adToBS(now);
  const monthIdx = bs.month - 1; // 0-indexed

  const riskLabels = [t("pollenLow"), t("pollenMod"), t("pollenHigh"), t("pollenVHigh")];
  const riskColors = ["#22c55e", "#f59e0b", "#f97316", "#ef4444"];

  // Overall risk = max of all current risks
  const overall = Math.max(...POLLEN_DATA.map(p => p.risk[monthIdx]));

  body.innerHTML = `
    <div class="pollen-card">
      <div class="pollen-overall">
        <div class="pollen-overall-label">${currentLang==="np" ? "समग्र जोखिम" : "Overall Risk"}</div>
        <div class="pollen-overall-val" style="color:${riskColors[overall]}">${riskLabels[overall]}</div>
        <div class="pollen-overall-month">${currentLang==="np" ? BS_MONTHS_NP[monthIdx] : BS_MONTHS[monthIdx]}</div>
      </div>
      <div class="pollen-items">
        ${POLLEN_DATA.map(p => {
          const risk  = p.risk[monthIdx];
          const label = riskLabels[risk];
          const color = riskColors[risk];
          const barW  = [15, 40, 70, 100][risk];
          const name  = currentLang === "np" ? p.nameNp : p.name;
          return `
          <div class="pollen-item">
            <div class="pollen-item-top">
              <span>${p.icon} ${name}</span>
              <span class="pollen-risk-badge" style="color:${color};border-color:${color}33">${label}</span>
            </div>
            <div class="pollen-bar-track">
              <div class="pollen-bar-fill" style="width:${barW}%;background:${color}"></div>
            </div>
            <div class="pollen-triggers">${p.triggers}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="pollen-tip">
        ${overall >= 2
          ? `⚠️ ${currentLang==="np" ? "उच्च पराग मौसम — एलर्जी भएकाहरूले मास्क लगाउनु सुझाइन्छ।" : "High pollen season — allergy sufferers should consider wearing a mask outdoors."}`
          : `✅ ${currentLang==="np" ? "पराग स्तर सामान्य छ।" : "Pollen levels are manageable this month."}`}
      </div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// ── 6. PUSH NOTIFICATIONS ─────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function initNotifyButton() {
  const btn = document.getElementById("notify-btn");
  if (!btn) return;

  if (!("Notification" in window)) {
    btn.textContent = t("notifyUnsupported");
    btn.disabled = true;
    return;
  }
  // Restore persisted state
  if (localStorage.getItem("nw_notify") === "granted") window._notifyEnabled = true;

  if (Notification.permission === "granted") {
    btn.textContent = t("notifyEnabled");
    btn.classList.add("enabled");
    btn.disabled = true;
    return;
  }
  if (Notification.permission === "denied") {
    btn.textContent = t("notifyDenied");
    btn.disabled = true;
    return;
  }

  btn.addEventListener("click", async () => {
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      btn.textContent = t("notifyEnabled");
      btn.classList.add("enabled");
      btn.disabled = true;
      // Show a confirmation notification
      new Notification("घाम पानी · Nepal Weather", {
        body: "Rain alerts are now enabled. We'll notify you when heavy rain is expected.",
        icon: "./favicon.png",
      });
      // Schedule a check whenever weather data updates
      window._notifyEnabled = true;
      localStorage.setItem("nw_notify", "granted");
    } else {
      btn.textContent = t("notifyDenied");
      btn.disabled = true;
    }
  });
}

// Call notification check after weather loads
function checkRainNotification(data) {
  if (!window._notifyEnabled || Notification.permission !== "granted") return;
  const prob = data.precipProbToday ?? 0;
  const mm   = data.precipMmToday   ?? 0;
  if (prob >= 80 || mm >= 20) {
    new Notification(`🌧️ Heavy Rain Alert — ${data.name}`, {
      body: `${mm > 0 ? mm.toFixed(1) + "mm expected, " : ""}${prob}% probability today. Carry an umbrella!`,
      icon: "./favicon.png",
      tag:  "rain-alert",
    });
  }
}


applyLanguage();
updateNepalClock();
setInterval(updateNepalClock, 1000);
document.getElementById("footer-year").textContent = new Date().getFullYear();
citySelect.value = currentCity;
selectCity(currentCity);
fetchNews("all");
fetchTrekWeather();
renderFestivalCalendar();
renderMonsoonTracker();
renderPollenTracker();
renderAQIStations();
initNotifyButton();
