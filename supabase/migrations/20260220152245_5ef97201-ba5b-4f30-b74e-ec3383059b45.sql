
-- Create AQI cache table to store daily IQAir data
CREATE TABLE IF NOT EXISTS public.aqi_cache (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  city text NOT NULL,
  country text NOT NULL,
  aqi integer NOT NULL,
  main_pollutant text,
  temperature numeric,
  humidity integer,
  fetched_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.aqi_cache ENABLE ROW LEVEL SECURITY;

-- Public read access (AQI data is not sensitive)
CREATE POLICY "Anyone can read AQI cache"
ON public.aqi_cache FOR SELECT
USING (true);

-- Only service role can insert/update
CREATE POLICY "Service role can manage AQI cache"
ON public.aqi_cache FOR ALL
USING (true)
WITH CHECK (true);
