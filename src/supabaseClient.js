// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hlsoxcdissykrjuvnrdx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhsc294Y2Rpc3N5a3JqdXZucmR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4NDM2NTMsImV4cCI6MjA2OTQxOTY1M30.yLz-sDEzqakBmTbG-MlnpcMPlYYHyToXNZ16agm1Dog';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
