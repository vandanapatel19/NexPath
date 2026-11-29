import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import HeroSection from "@/components/hero";
import { features } from "@/data/features";
import { testimonial } from "@/data/testimonial";
import { faqs } from "@/data/faqs";
import { howItWorks } from "@/data/howItWorks";
import { cn, getButtonClassName } from "@/lib/utils";


export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <div className="grid-background"></div>

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-[#080D19]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">
            Powerful Features for Your Career Growth
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Link to={feature.page} key={index} className="block h-full">
                <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "h-full border-2 bg-[#101A2B] hover:border-[#234c94] transition-colors duration-300")}>
                  <div className={cn("p-6 pt-0", "pt-6 text-center flex flex-col items-center")}>
                    <div className="flex flex-col items-center justify-center">
                      {feature.icon}
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-12 md:py-24 bg-[#101A2B]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center justify-center space-y-2">
              <h3 className="text-4xl font-bold">50+</h3>
              <p className="text-muted-foreground">Industries Covered</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <h3 className="text-4xl font-bold">1000+</h3>
              <p className="text-muted-foreground">Interview Questions</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <h3 className="text-4xl font-bold">95%</h3>
              <p className="text-muted-foreground">Success Rate</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <h3 className="text-4xl font-bold">24/7</h3>
              <p className="text-muted-foreground">AI Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-12 md:py-24 bg-[#080D19]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">
              Four simple steps to accelerate your career growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {howItWorks.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 border rounded-2xl bg-[#101A2B] hover:border-[#234c94] p-4 "
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-xl">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-12 md:py-24 bg-[#080D19]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto ">
            {testimonial.map((item, index) => (
              <div key={index} className={cn("rounded-xl border bg-card text-card-foreground shadow", "bg-[#101A2B] hover:border-[#234c94]")}>
                <div className={cn("p-6 pt-0", "pt-6")}>
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="relative h-12 w-12 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.author}
                          className="rounded-full h-12 w-12 object-cover border-2 border-primary/20"
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{item.author}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.role}
                        </p>
                        <p className="text-sm text-primary">
                          {item.company}
                        </p>
                      </div>
                    </div>
                    <blockquote>
                      <p className="text-muted-foreground italic relative">
                        <span className="text-3xl text-primary absolute -top-4 -left-2">
                          &quot;
                        </span>
                        {item.quote}
                        <span className="text-3xl text-primary absolute -bottom-4">
                          &quot;
                        </span>
                      </p>
                    </blockquote>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 bg-[#080D19]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Find answers to common questions about our platform
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="w-full">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const triggerId = `faq-trigger-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={index} className="border-b">
                    <h3 className="flex">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenFaq((current) =>
                            current === index ? null : index
                          )
                        }
                        className="flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[aria-expanded=true]>svg]:rotate-180"
                      >
                    {faq.question}
                        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isOpen}
                      className="overflow-hidden text-sm"
                    >
                      <div className="pb-4 pt-0">{faq.answer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl
            border border-blue-400/20 bg-[#080D19]
           px-6 py-16 text-center md:px-12 md:py-20">

        <div className="pointer-events-none absolute inset-0
               bg-gradient-to-r from-blue-600/10
             via-transparent to-violet-500/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold tracking-widest
                 text-blue-400">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h2 className="text-3xl font-bold tracking-tight
             text-white sm:text-4xl md:text-5xl">
            Ready to accelerate your career?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl
                  text-base leading-7 text-slate-300 md:text-lg">
            Turn your ambitions into action with personalized
            career guidance and a roadmap designed around your goals.
          </p>

          <Link to="/dashboard" className="mt-8 inline-block">
            <button className={getButtonClassName({ className: "bg-[#398BFA] px-6 py-6 text-white hover:bg-blue-500" })}>
              Start Your Career Journey
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </Link>
        </div>
      </section>


      {/* CTA Section
      <section className="w-full ">
        <div className="mx-auto py-24 gradient rounded-lg">
          <div className="flex flex-col items-center justify-center space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter text-primary-foreground sm:text-4xl md:text-5xl">
              Ready to Accelerate Your Career?
            </h2>
            <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl">
              Join thousands of professionals who are advancing their careers
              with AI-powered guidance.
            </p>
            <Link to="/dashboard">
              <button
                className={getButtonClassName({
                  size: "lg",
                  variant: "secondary",
                  className: "h-11 mt-5 animate-bounce",
                })}
              >
                Start Your Journey Today <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </section> */}
    </>
  );
}
