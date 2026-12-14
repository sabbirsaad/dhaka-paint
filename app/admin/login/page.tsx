import LoginForm from "@/components/admin/LoginForm";
import { getBrand } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const safe = next && next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";
  return (
    <div className="login-wrap">
      <LoginForm next={safe} brand={getBrand()} />
    </div>
  );
}
