import React from "react";
import { Link } from "react-router-dom";
import { getButtonClassName } from "@/lib/utils";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-6xl font-bold gradient-title mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-gray-400 mb-8">
        Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/">
        <button className={getButtonClassName()}>Return Home</button>
      </Link>
    </div>
  );
}
