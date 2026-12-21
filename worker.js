// Cloudflare Worker for hamptonchase.net.
// Serves the static site (Workers Static Assets) and a same-origin /api/weather
// endpoint so visitors' browsers never have to contact third-party weather APIs
// (which corporate firewalls, proxies and ad blockers often block).

const LAT = "33.9112";
const LON = "-84.5649";
const FORECAST_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=" + LAT + "&longitude=" + LON +
  "&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
  "&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FNew_York&forecast_days=4";
const ALERTS_URL = "https://api.weather.gov/alerts/active?point=" + LAT + "," + LON;
const CF = { cacheTtl: 600, cacheEverything: true };

async function upstreamJSON(url, headers) {
  const res = await fetch(url, { headers, cf: CF, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

async function weather() {
  const [fc, al] = await Promise.allSettled([
    upstreamJSON(FORECAST_URL),
    upstreamJSON(ALERTS_URL, {
      Accept: "application/geo+json",
      "User-Agent": "hamptonchase.net (hamptonchase@gmail.com)",
    }),
  ]);
  if (fc.status !== "fulfilled" || !fc.value || !fc.value.current || !fc.value.daily) {
    return new Response(JSON.stringify({ error: "forecast unavailable" }), {
      status: 502,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  const body = {
    forecast: fc.value,
    // null when the alerts service could not be reached; the forecast still succeeds.
    alerts: al.status === "fulfilled" ? al.value : null,
    fetchedAt: new Date().toISOString(),
  };
  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=600",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/weather" || url.pathname === "/api/weather/") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
      }
      return weather();
    }
    return env.ASSETS.fetch(request);
  },
};
