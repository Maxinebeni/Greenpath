import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const IQAIR_API_KEY = Deno.env.get("IQAIR_API_KEY")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

// Kigali neighborhoods to fetch
// IQAir uses "Kigali" as both city and state for Rwanda
const LOCATIONS = [
  { city: "Kigali", state: "Kigali", country: "Rwanda", label: "Kigali City Center" },
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

  try {
    // Check if we already have fresh data from today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data: existing } = await supabase
      .from("aqi_cache")
      .select("*")
      .gte("fetched_at", today.toISOString())
      .limit(1);

    if (existing && existing.length > 0) {
      // Return cached data
      const { data: allCached } = await supabase
        .from("aqi_cache")
        .select("*")
        .gte("fetched_at", today.toISOString());

      return new Response(JSON.stringify({ data: allCached, cached: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch fresh data from IQAir
    const results = [];
    for (const loc of LOCATIONS) {
      const url = `https://api.airvisual.com/v2/city?city=${encodeURIComponent(loc.city)}&state=${encodeURIComponent(loc.state)}&country=${encodeURIComponent(loc.country)}&key=${IQAIR_API_KEY}`;
      console.log("Fetching:", url.replace(IQAIR_API_KEY, "***"));
      const res = await fetch(url);
      const json = await res.json();
      console.log("IQAir response status:", json.status, "message:", json.message || "");

      if (json.status === "success") {
        const pollution = json.data.current.pollution;
        const weather = json.data.current.weather;

        const record = {
          city: loc.label,
          country: loc.country,
          aqi: pollution.aqius,
          main_pollutant: pollution.mainus,
          temperature: weather.tp,
          humidity: weather.hu,
          fetched_at: new Date().toISOString(),
        };

        results.push(record);
      } else {
        console.error("IQAir error:", JSON.stringify(json));
      }
    }

    // Clear old cache and insert new data
    await supabase.from("aqi_cache").delete().lt("fetched_at", today.toISOString());
    if (results.length > 0) {
      await supabase.from("aqi_cache").insert(results);
    }

    return new Response(JSON.stringify({ data: results, cached: false }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
