
-- Fix: Remove the overly broad ALL policy, replace with specific service-role-appropriate policies
DROP POLICY IF EXISTS "Service role can manage AQI cache" ON public.aqi_cache;

-- Insert/update will be done via service role key in edge functions (bypasses RLS)
-- No additional policies needed since service role bypasses RLS
