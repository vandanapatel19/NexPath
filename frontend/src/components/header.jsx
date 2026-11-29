import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PenBox, LayoutDashboard, FileText, GraduationCap, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getButtonClassName } from "@/lib/utils";

export default function Header() {

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);

  const handleSignOut = () => {
    setProfileMenuOpen(false);
    logout();
    navigate("/");
  };

  useEffect(() => {
    if (profileMenuOpen) {
      profileMenuRef.current
        ?.querySelector('[role="menuitem"]')
        ?.focus();
    }
  }, [profileMenuOpen]);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        profileButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleProfileMenuKeyDown = (event) => {
    const items = profileMenuRef.current?.querySelectorAll('[role="menuitem"]');
    if (!items?.length) return;

    const currentIndex = Array.from(items).indexOf(document.activeElement);
    let nextIndex;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = (currentIndex + 1 + items.length) % items.length;
        break;
      case "ArrowUp":
        nextIndex = (currentIndex - 1 + items.length) % items.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = items.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    items[nextIndex].focus();
  };

  return (
    <header className="fixed top-0 w-full border-b bg-[#080D19] backdrop-blur-md z-50 ">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/">
          <img
            src="/logo.jpeg"
            alt="NexPath Logo"
            className="h-12 py-1 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center space-x-12 ">

          <Link to="/resume-list" className="flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-colors">
            <FileText className="h-4 w-4" />
            Build Resume
          </Link>

          <Link
            to="/ai-cover-letter"
            className="flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-colors"
          >
            <PenBox className="h-4 w-4" />
            Cover Letter
          </Link>

          <Link to="/interview" className="flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-colors">
            <GraduationCap className="h-4 w-4" />
            Interview Prep
          </Link>
        </div>


        {/* Action Buttons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard">
                <button
                  className="hidden md:inline-flex items-center gap-2 hover:text-blue-500 text-white font-medium py-2 px-4"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Industry Insights
                </button>
                <button className={getButtonClassName({
                  variant: "ghost",
                  className: "md:hidden w-10 h-10 p-0",
                })}>
                  <LayoutDashboard className="h-4 w-4" />
                </button>
              </Link>


              {/* User Profile Dropdown */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  ref={profileButtonRef}
                  type="button"
                  aria-label="Profile menu"
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  aria-controls="profile-menu"
                  onClick={() => setProfileMenuOpen((open) => !open)}
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-border overflow-hidden bg-muted focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {user?.imageUrl ? (
                    <img
                      src={user.imageUrl}
                      alt={user.name || "User Avatar"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground font-semibold text-sm">
                      {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                  )}
                </button>
                {profileMenuOpen && (
                  <div
                    id="profile-menu"
                    role="menu"
                    aria-label="Profile menu"
                    onKeyDown={handleProfileMenuKeyDown}
                    className="absolute right-0 top-full z-50 mt-2 w-56 rounded-md border bg-popover p-1 text-popover-foreground shadow-xl"
                  >
                    <div className="px-2 py-1.5">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-semibold leading-none">{user?.name || "User"}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      </div>
                    </div>
                    <div role="separator" className="-mx-1 my-1 h-px bg-muted" />
                    <Link
                      role="menuitem"
                      to="/onboarding"
                      onClick={() => setProfileMenuOpen(false)}
                      className="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                    >
                      <User className="h-4 w-4" />
                      Edit Profile
                    </Link>
                    <Link
                      role="menuitem"
                      to="/dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <div role="separator" className="-mx-1 my-1 h-px bg-muted" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-destructive outline-none transition-colors hover:bg-accent focus:bg-accent"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/sign-in">
                <button className={getButtonClassName({ variant: "outline", className: "bg-blue-950/50 hover:bg-blue-500" })}>Sign In</button>
              </Link>
              <Link to="/sign-up">
                <button className={getButtonClassName({ className: "bg-blue-600 hover:bg-blue-500 text-white" })}>Sign Up</button>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
