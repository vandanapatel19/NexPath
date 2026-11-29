import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { Loader2, LogIn } from "lucide-react";
import { cn, getButtonClassName } from "@/lib/utils";

const inputBaseStyles =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4 pt-12">
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "w-full max-w-md border border-blue-500/30 bg-[#081324] shadow-2xl")}>
        <div className={cn("flex flex-col space-y-1.5 p-6", "space-y-1 text-center")}>
          <div className={cn("font-semibold leading-none tracking-tight", "text-3xl font-bold gradient-title")}>
            Sign In
          </div>
          <div className="text-sm text-muted-foreground">
            Enter your credentials to access your career dashboard
          </div>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2 ">
              <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
              <input
                className={cn(inputBaseStyles, "hover:border-blue-500/30 focus:border-blue-500/10 focus:ring-2 focus:ring-blue-500/60 focus-visible:outline-none")}
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
              </div>
              <input
               className={cn(inputBaseStyles, "hover:border-blue-500/30 focus:border-blue-500/10 focus:ring-2 focus:ring-blue-500/60 focus-visible:outline-none")}
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className={getButtonClassName({ className: "w-full bg-blue-600 border hover:border-blue-500 hover:bg-blue-500 text-white" })} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>
        <div className={cn("flex items-center p-6 pt-0", "flex justify-center border-t pt-4")}>
          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link to="/sign-up" className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
