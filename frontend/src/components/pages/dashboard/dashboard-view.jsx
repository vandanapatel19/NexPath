import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { BriefcaseBusiness, LineChart, TrendingUp, TrendingDown, Brain, CalendarDays, ChartNoAxesCombined, Sparkles, Activity } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { cn, getBadgeClassName } from "@/lib/utils";

const skillDocumentationUrls = {
  react: "https://react.dev/",
  "react.js": "https://react.dev/",
  reactjs: "https://react.dev/",
  "next.js": "https://nextjs.org/docs",
  nextjs: "https://nextjs.org/docs",
  javascript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  typescript: "https://www.typescriptlang.org/docs/",
  "node.js": "https://nodejs.org/docs/latest/api/",
  nodejs: "https://nodejs.org/docs/latest/api/",
  express: "https://expressjs.com/",
  "express.js": "https://expressjs.com/",
  mongodb: "https://www.mongodb.com/docs/",
  mongoose: "https://mongoosejs.com/docs/",
  html: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  html5: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  css: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  css3: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  tailwind: "https://tailwindcss.com/docs",
  "tailwind css": "https://tailwindcss.com/docs",
  tailwindcss: "https://tailwindcss.com/docs",
  python: "https://docs.python.org/3/",
  java: "https://docs.oracle.com/en/java/",
  spring: "https://docs.spring.io/spring-framework/reference/",
  "spring boot": "https://docs.spring.io/spring-boot/docs/current/reference/html/",
  kotlin: "https://kotlinlang.org/docs/home.html",
  go: "https://go.dev/doc/",
  golang: "https://go.dev/doc/",
  rust: "https://doc.rust-lang.org/",
  "c#": "https://learn.microsoft.com/en-us/dotnet/csharp/",
  "c++": "https://cplusplus.com/doc/",
  php: "https://www.php.net/manual/",
  ruby: "https://www.ruby-lang.org/en/documentation/",
  rails: "https://guides.rubyonrails.org/",
  "ruby on rails": "https://guides.rubyonrails.org/",
  django: "https://docs.djangoproject.com/",
  flask: "https://flask.palletsprojects.com/",
  redux: "https://redux.js.org/",
  graphql: "https://graphql.org/learn/",
  docker: "https://docs.docker.com/",
  kubernetes: "https://kubernetes.io/docs/",
  kubectl: "https://kubernetes.io/docs/reference/kubectl/",
  aws: "https://docs.aws.amazon.com/",
  "amazon web services": "https://docs.aws.amazon.com/",
  azure: "https://learn.microsoft.com/en-us/azure/",
  "google cloud": "https://cloud.google.com/docs",
  gcp: "https://cloud.google.com/docs",
  git: "https://git-scm.com/doc",
  github: "https://docs.github.com/",
  postgresql: "https://www.postgresql.org/docs/",
  postgres: "https://www.postgresql.org/docs/",
  mysql: "https://dev.mysql.com/doc/",
  sqlite: "https://www.sqlite.org/docs.html",
  redis: "https://redis.io/docs/",
  "rest api": "https://www.rfc-editor.org/rfc/rfc9110",
  "rest apis": "https://www.rfc-editor.org/rfc/rfc9110",
  linux: "https://www.kernel.org/doc/html/latest/",
  terraform: "https://developer.hashicorp.com/terraform/docs",
  ansible: "https://docs.ansible.com/",
  nginx: "https://nginx.org/en/docs/",
  vite: "https://vite.dev/guide/",
  jest: "https://jestjs.io/docs/getting-started",
  vitest: "https://vitest.dev/guide/",
  playwright: "https://playwright.dev/docs/intro",
  selenium: "https://www.selenium.dev/documentation/",
};

const getSkillDocumentationUrl = (skill) => {
  const normalizedSkill = String(skill || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  return (
    skillDocumentationUrls[normalizedSkill] ||
    `https://www.google.com/search?q=${encodeURIComponent(`${skill} official documentation`)}`
  );
};

const DashboardView = ({ insights }) => {
  if (!insights) return null;

  const salaryData = (insights.salaryRanges || []).map((range) => ({
    name: range.role,
    min: range.min >= 1000 ? range.min / 1000 : range.min,
    max: range.max >= 1000 ? range.max / 1000 : range.max,
    median:
      range.median >= 1000 ? range.median / 1000 : range.median,
  }));

  const getDemandInfo = (level) => {
    switch (level?.toLowerCase()) {
      case "high":
        return {
          color: "bg-emerald-400",
          text: "text-green-400",
          progress: 90,
        };
      case "medium":
        return {
          color: "bg-amber-400",
          text: "text-blue-400",
          progress: 60,
        };
      case "low":
        return {
          color: "bg-rose-400",
          text: "text-red-400",
          progress: 30,
        };
      default:
        return {
          color: "bg-slate-500",
          text: "text-slate-400",
          progress: 0,
        };
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook?.toLowerCase()) {
      case "positive":
        return {
          icon: TrendingUp,
          color: "text-green-400",
          background: "bg-green-400/10",
        };
      case "neutral":
        return {
          icon: LineChart,
          color: "text-blue-400",
          background: "bg-blue-400/10",
        };
      case "negative":
        return {
          icon: TrendingDown,
          color: "text-red-400",
          background: "bg-red-400/10",
        };
      default:
        return {
          icon: LineChart,
          color: "text-slate-400",
          background: "bg-slate-400/10",
        };
    }
  };

  const outlook = getMarketOutlookInfo(insights.marketOutlook);
  const OutlookIcon = outlook.icon;
  const demand = getDemandInfo(insights.demandLevel);

  const growthRate = Number(insights.growthRate || 0);
  const growthProgress = Math.min(100, Math.max(0, growthRate));

  const lastUpdatedDate = insights.lastUpdated
    ? format(new Date(insights.lastUpdated), "dd MMM yyyy")
    : "Recently";

  const nextUpdateDistance = insights.nextUpdate
    ? formatDistanceToNow(new Date(insights.nextUpdate), {
      addSuffix: true,
    })
    : "soon";

  const cardClass =
    "h-full rounded-2xl border border-[#233B5C] bg-[#080D19] text-[#F5F8FF] shadow-lg shadow-black/10 transition-colors duration-200 hover:border-blue-400/40";

  const iconBoxClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl";

  return (
    <div className="min-w-0 space-y-6 text-[#ebecef]">

      {/* Page metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">
            Explore market trends, salaries, and in-demand skills.
          </p>
        </div>

        <span
          className={getBadgeClassName({
            variant: "outline",
            className:
              "gap-1.5 rounded-full border-[#29415F] bg-[#101A2B] px-3 py-1.5 text-xs text-slate-300",
          })}
        >
          <CalendarDays className="h-3.5 w-3.5 text-blue-400" />
          Updated {lastUpdatedDate}
        </span>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Market outlook */}
        <div className={cardClass}>
          <div className={cn("flex flex-col space-y-1.5 p-6", "flex flex-row items-center justify-between space-y-0 pb-3")}>
            <div className={cn("font-semibold leading-none tracking-tight", "text-sm font-medium text-slate-300")}>
              Market Outlook
            </div>
            <div className={`${iconBoxClass} ${outlook.background}`}>
              <OutlookIcon className={`h-5 w-5 ${outlook.color}`} />
            </div>
          </div>
          <div className="p-6 pt-0">
            <p className="text-2xl font-bold capitalize tracking-tight">
              {insights.marketOutlook || "Positive"}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Next update {nextUpdateDistance}
            </p>
          </div>
        </div>

        {/* Industry growth */}
        <div className={cardClass}>
          <div className={cn("flex flex-col space-y-1.5 p-6", "flex flex-row items-center justify-between space-y-0 pb-3")}>
            <div className={cn("font-semibold leading-none tracking-tight", "text-sm font-medium text-slate-300")}>
              Industry Growth
            </div>
            <div className={`${iconBoxClass} bg-blue-400/10`}>
              <ChartNoAxesCombined className="h-5 w-5 text-blue-400" />
            </div>
          </div>
          <div className="p-6 pt-0">
            <p className="text-2xl font-bold tracking-tight">
              {growthRate.toFixed(1)}%
            </p>
            <div
              role="progressbar"
              aria-label="Industry growth"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={growthProgress}
              className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-700"
            >
              <div
                className="h-full w-full flex-1 bg-blue-400 transition-all"
                style={{ transform: `translateX(-${100 - (growthProgress || 0)}%)` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Reported growth indicator
            </p>
          </div>
        </div>

        {/* Demand level */}
        <div className={cardClass}>
          <div className={cn("flex flex-col space-y-1.5 p-6", "flex flex-row items-center justify-between space-y-0 pb-3")}>
            <div className={cn("font-semibold leading-none tracking-tight", "text-sm font-medium text-slate-300")}>
              Demand Level
            </div>
            <div className={`${iconBoxClass} bg-emerald-400/10`}>
              <BriefcaseBusiness className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div className="p-6 pt-0">
            <p className={`text-2xl font-bold ${demand.text}`}>
              {insights.demandLevel || "Medium"}
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full rounded-full transition-all ${demand.color}`}
                style={{ width: `${demand.progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Industry demand indicator
            </p>
          </div>
        </div>

        {/* Top skills */}
        <div className={cardClass}>
          <div className={cn("flex flex-col space-y-1.5 p-6", "flex flex-row items-center justify-between space-y-0 pb-3")}>
            <div className={cn("font-semibold leading-none tracking-tight", "text-sm font-medium text-slate-300")}>
              Top Skills
            </div>
            <div className={`${iconBoxClass} bg-violet-400/10`}>
              <Brain className="h-5 w-5 text-violet-400" />
            </div>
          </div>
          <div className="p-6 pt-0">
            <div className="flex flex-wrap gap-2">
              {(insights.topSkills || []).length > 0 ? (
                insights.topSkills.map((skill) => (
                  <span
                    key={skill}
                    className={getBadgeClassName({
                      variant: "secondary",
                      className:
                        "border border-violet-400/15 bg-violet-400/10 text-violet-200 hover:bg-violet-400/15",
                    })}
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No skills available yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Salary chart */}
      <div className={cardClass}>
        <div className={cn("flex flex-col space-y-1.5 p-6", "gap-2 sm:flex-row sm:items-center sm:justify-between")}>
          <div className="space-y-1.5">
            <div className="font-semibold leading-none tracking-tight text-lg font-semibold">
              Salary Ranges by Role
            </div>
            <div className={cn("text-sm text-muted-foreground", "text-slate-400")}>
              Minimum, median, and maximum salary benchmarks.
            </div>
          </div>
          <span
            className={getBadgeClassName({
              variant: "outline",
              className: "w-fit border-[#29415F] bg-[#14223A] text-slate-300",
            })}
          >
            Salary comparison
          </span>
        </div>

        <div className={cn("p-6 pt-0", "min-w-0 pt-2")}>
          {salaryData.length > 0 ? (
            <div className="h-[320px] w-full sm:h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={salaryData}
                  margin={{ top: 12, right: 12, left: 0, bottom: 8 }}
                  barGap={5}
                  barCategoryGap="24%"
                >
                  <CartesianGrid
                    stroke="#26374F"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#A7B5CA", fontSize: 12 }}
                    axisLine={{ stroke: "#34445C" }}
                    tickLine={false}
                    tickMargin={10}
                  />
                  <YAxis
                    tick={{ fill: "#91A4BE", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickMargin={8}
                    width={48}
                  />
                  <Tooltip
                    cursor={{ fill: "#398BFA", fillOpacity: 0.07 }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;

                      return (
                        <div className="rounded-xl border border-[#29415F] bg-[#0B1322] p-4 shadow-xl">
                          <p className="mb-3 font-semibold text-white">
                            {label}
                          </p>
                          {payload.map((item) => (
                            <div
                              key={item.dataKey}
                              className="mb-1 flex items-center justify-between gap-6 text-sm"
                            >
                              <span style={{ color: item.color }}>
                                {item.name}
                              </span>
                              <span className="font-medium text-slate-100">
                                {Number(item.value).toLocaleString()}
                              </span>
                            </div>
                          ))}
                          <p className="mt-2 text-xs text-slate-400">
                            Values in thousands; confirm currency and units.
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    height={36}
                    wrapperStyle={{
                      color: "#B8C5D9",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="min"
                    name="Minimum"
                    fill="#64748B"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={38}
                  />
                  <Bar
                    dataKey="median"
                    name="Median"
                    fill="#3B82F6"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={38}
                  />
                  <Bar
                    dataKey="max"
                    name="Maximum"
                    fill="#93C5FD"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={38}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-56 flex-col items-center justify-center gap-3 text-center">
              <LineChart className="h-8 w-8 text-slate-500" />
              <p className="text-sm text-slate-400">
                Salary data is not available yet.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Trends and recommended skills */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

        <div className={cardClass}>
          <div className="flex flex-col space-y-1.5 p-6">
            <div className="flex items-center gap-3">
              <div className={`${iconBoxClass} bg-violet-400/10`}>
                <Sparkles className="h-5 w-5 text-violet-400" />
              </div>
              <div>
                <div className="font-semibold leading-none tracking-tight text-base">
                  Recommended Skills
                </div>
                <div className={cn("text-sm text-muted-foreground", "mt-1 text-slate-400")}>
                  Skills to consider developing
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 pt-0">
            <div className="flex flex-wrap gap-3">
              {(insights.recommendedSkills || []).length > 0 ? (
                insights.recommendedSkills.map((skill) => (
                  <a
                    key={skill}
                    href={getSkillDocumentationUrl(skill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-[80px] w-80 flex-col items-start justify-center gap-2.5 rounded-xl border border-[#35496A] bg-gradient-to-br from-[#172B47] to-[#101D32] px-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:from-[#1D385C] hover:to-[#142743] hover:shadow-lg hover:shadow-blue-500/10 m-1"
                  >
                    <span className="text-sm font-semibold text-slate-10">
                      {skill}
                    </span>

                    <span className="flex items-center gap-1 text-[11px] font-medium text-blue-400 transition-colors group-hover:text-blue-300 group-hover:underline">
                      Explore Documentation
                      <span className="transition-transform group-hover:translate-x-1">
                        ↗
                      </span>
                    </span>
                  </a>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No recommended skills available yet.
                </p>
              )}
            </div>
          </div>

        </div>
         <div className={cardClass}>
          <div className="flex flex-col space-y-1.5 p-6">
            <div className="flex items-center gap-3">
              <div className={`${iconBoxClass} bg-blue-400/10`}>
                <Activity className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <div className="font-semibold leading-none tracking-tight text-base">
                  Key Industry Trends
                </div>
                <div className={cn("text-sm text-muted-foreground", "mt-1 text-slate-400")}>
                  Current trends shaping the industry
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 pt-0">
            {(insights.keyTrends || []).length > 0 ? (
              <ul className="space-y-4">
                {insights.keyTrends.map((trend, index) => (
                  <li
                    key={`${trend}-${index}`}
                    className="flex items-start gap-3 text-sm text-slate-200"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-400" />
                    <span>{trend}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">
                No industry trends available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
