import { createClient } from "@/lib/supabase/server";
import { HomeLandingSections } from "@/components/home/landing-sections";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex-1">
      <HomeLandingSections user={user} />
    </main>
  );
}
