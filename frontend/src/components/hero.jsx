import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { getButtonClassName } from "@/lib/utils";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-x-clip bg-[#080D19] text-white">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-10">
        {/* Left: Hero content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-300 sm:text-sm">
            <Sparkles size={16} />
            AI-POWERED CAREER GUIDANCE
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Your Career.
            <br />
            Your Roadmap.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-400 bg-clip-text text-transparent">
              Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Discover your strengths, identify skill gaps, and build a
            personalized roadmap to achieve your career goals with the
            power of AI.
          </p>

          <div className="mt-8 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row lg:justify-start">
            <Link to="/dashboard">
              <button
                className={getButtonClassName({
                  size: "lg",
                  className:
                    "w-full bg-blue-600 px-6 text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 sm:w-auto",
                })}
              >
                Build My Career Roadmap
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </Link>

            <a href="#features">
              <button
              onClick={()=>{ document.getElementById("features")?.scrollIntoView({
                behavior:"smooth",
                block:"start"
              });
            }}
                className={getButtonClassName({
                  size: "lg",
                  variant: "outline",
                  className:
                    "w-full border-slate-600 bg-transparent px-6 text-white hover:bg-white/20 hover:text-white sm:w-auto",
                })}
              >
                Explore Features
              </button>
            </a>
          </div>

        </div>

        {/* Right: Career illustration */}
        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-blue-600/10 blur-3xl" />

          <div className="overflow-hidden rounded-2xl border border-blue-400/25 bg-slate-900 shadow-2xl shadow-blue-950/40 
          ">
            <img
              src="/banner.jpeg"
              alt="NexPath AI-powered career guidance and personalized career roadmap"
              fetchPriority="high"
              className="block h-auto w-full object-contain"/>
          </div>

          <div className="pointer-events-none absolute -bottom-4 -right-2 hidden rounded-xl border border-blue-400/20 bg-[#101A2B]/95 px-4 py-3 shadow-xl backdrop-blur sm:block md:-right-4">
            <p className="text-xs text-slate-400">Your next step</p>
            <p className="mt-1 text-sm font-semibold text-blue-300">
              Build skills. Grow confidently.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
