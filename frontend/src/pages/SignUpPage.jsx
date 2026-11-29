import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { Loader2, UserPlus } from "lucide-react";
import { cn, getButtonClassName } from "@/lib/utils";

const inputBaseStyles =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      toast.success("Account created successfully!");
      navigate("/onboarding");
    } catch (error) {
      toast.error(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4 pt-12">
       <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "w-full max-w-md border border-blue-500/30 bg-[#081324] shadow-2xl")}>
        <div className={cn("flex flex-col space-y-1.5 p-6", "space-y-1 text-center")}>
          <div className={cn("font-semibold leading-none tracking-tight", "text-3xl font-bold gradient-title")}>
            Create Account
          </div>
          <div className="text-sm text-muted-foreground">
            Join NexPath to unlock AI-powered career growth tools
          </div>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Full Name</label>
              <input
                className={cn(inputBaseStyles, "hover:border-blue-500/30 focus:border-blue-500/10 focus:ring-2 focus:ring-blue-500/60 focus-visible:outline-none")}
                id="name"
                type="text"
                placeholder="Alex Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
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
              <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
              <input
                className={cn(inputBaseStyles, "hover:border-blue-500/30 focus:border-blue-500/10 focus:ring-2 focus:ring-blue-500/60 focus-visible:outline-none")}
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
            </div>
            <button type="submit" className={getButtonClassName({ className: "w-full bg-blue-600 border hover:border-blue-500 hover:bg-blue-500 text-white" })} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Create Account
                </>
              )}
            </button>
          </form>
        </div>
        <div className={cn("flex items-center p-6 pt-0", "flex justify-center border-t pt-4")}>
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/sign-in" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
