import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { apiGetIndustryInsights, apiGetOnboardingStatus } from "@/lib/api";
import DashboardView from "@/components/pages/dashboard/dashboard-view";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    loading: statusLoading,
    fn: getStatusFn,
    data: onboardingStatus,
  } = useFetch(apiGetOnboardingStatus);

  const {
    loading: insightsLoading,
    fn: getInsightsFn,
    data: insights,
  } = useFetch(apiGetIndustryInsights);

  useEffect(() => {
    getStatusFn();
  }, []);

  useEffect(() => {
    if (onboardingStatus) {
      if (!onboardingStatus.isOnboarded) {
        navigate("/onboarding");
      } else {
        getInsightsFn();
      }
    }
  }, [onboardingStatus]);

  const isLoading = statusLoading || insightsLoading;

  return (
    <div className="px-5 bg-[#080D19]">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">Industry Insights</h1>
      </div>

      {isLoading && (
        <BarLoader className="mt-4" width={"100%"} color="gray" />
      )}

      {insights && !isLoading && (
        <div className="container mx-auto">
          <DashboardView insights={insights} />
        </div>
      )}
    </div>
  );
}
