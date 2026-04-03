import { supabase } from "@/lib/supabase";

export default async function PlazaIndex() {
  const { data: sovereigns, error } = await supabase
    .from('sovereigns')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return <p>System Glitch: {error.message}</p>;
  
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
    </div>
  );
}
