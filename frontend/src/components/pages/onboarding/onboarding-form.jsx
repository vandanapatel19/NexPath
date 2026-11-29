import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import useFetch from "@/hooks/use-fetch";
import { onboardingSchema } from "@/lib/schema";
import { apiUpdateProfile } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { cn, getButtonClassName } from "@/lib/utils";


const OnboardingForm = ({ industries }) => {
  const navigate = useNavigate();
  const { user, updateUserLocal } = useAuth();
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  const {
    loading: updateLoading,
    fn: updateUserFn,
    data: updateResult,
  } = useFetch(apiUpdateProfile);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      experience: user?.experience ? String(user.experience) : "",
      skills: user?.skills?.join(", ") || "",
      bio: user?.bio || "",
    },
  });
  const industryValue = watch("industry") || "";
  const subIndustryValue = watch("subIndustry") || "";

  const onSubmit = async (values) => {
    try {
      const formattedIndustry = `${values.industry}-${values.subIndustry
        .toLowerCase()
        .replace(/ /g, "-")}`;

      const res = await updateUserFn({
        ...values,
        industry: formattedIndustry,
      });

      if (res?.user) {
        updateUserLocal(res.user);
      }
    } catch (error) {
      console.error("Onboarding error:", error);
    }
  };

  useEffect(() => {
    if (updateResult?.success && !updateLoading) {
      toast.success("Profile completed successfully!");
      navigate("/dashboard");
    }
  }, [updateResult, updateLoading, navigate]);

  const watchIndustry = watch("industry");

  return (
    <div className="flex items-center justify-center bg-[#080D19] py-6">
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "w-full max-w-lg mt-6 mx-2 border-border shadow-xl bg-[#0c1222]")}>
        <div className="flex flex-col space-y-1.5 p-6">
          <div className={cn("font-semibold leading-none tracking-tight", "gradient-title text-4xl font-bold ")}>
            Complete Your Profile
          </div>
          <div className="text-sm text-muted-foreground">
            Select your industry to get personalized career insights and
            recommendations.
          </div>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="industry" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Industry</label>
              <select
                id="industry"
                value={industryValue}
                className="flex h-9 w-full items-center justify-between bg-[#080D19] border border-blue-500/20 hover:border-blue-500/40 rounded-sm p-1 pl-2 text-sm"
                onChange={(event) => {
                  const value = event.target.value;
                  setValue("industry", value, { shouldValidate: true });
                  setSelectedIndustry(
                    industries.find((ind) => ind.id === value)
                  );
                  setValue("subIndustry", "", { shouldValidate: true });
                }}
              >
                <option value="" disabled>Select an industry</option>
                <optgroup label="Industries">
                  {industries.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.name}
                    </option>
                  ))}
                </optgroup>
              </select>
              {errors.industry && (
                <p className="text-sm text-red-500">
                  {errors.industry.message}
                </p>
              )}
            </div>

            {watchIndustry && (
              <div className="space-y-2">
                <label htmlFor="subIndustry" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Specialization</label>
                <select
                  id="subIndustry"
                  value={subIndustryValue}
                  className="flex h-9 w-full items-center justify-between bg-[#080D19] border border-blue-500/20 hover:border-blue-500/40 rounded-sm p-1 pl-2 text-sm"
                  onChange={(event) =>
                      setValue("subIndustry", event.target.value, {
                        shouldValidate: true,
                      })
                  }
                >
                  <option value="" disabled>Select your specialization</option>
                  <optgroup label="Specializations">
                      {selectedIndustry?.subIndustries.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                  </optgroup>
                </select>
                {errors.subIndustry && (
                  <p className="text-sm text-red-500">
                    {errors.subIndustry.message}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="experience" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Years of Experience</label>
              <input
                id="experience"
                type="number"
                min="0"
                max="50"
                placeholder="Enter years of experience"
                className="flex h-9 w-full items-center justify-between bg-[#080D19] border border-blue-500/20 hover:border-blue-500/40 rounded-sm p-1 pl-2"
                {...register("experience")}
              />
              {errors.experience && (
                <p className="text-sm text-red-500">
                  {errors.experience.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="skills" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Skills</label>
              <input
                id="skills"
                placeholder="e.g., Python, JavaScript, Project Management"
               className="flex h-9 w-full items-center justify-between bg-[#080D19] border border-blue-500/20 hover:border-blue-500/40 rounded-sm p-1 pl-2"
                {...register("skills")}
              />
              <p className="text-sm text-muted-foreground">
                Separate multiple skills with commas
              </p>
              {errors.skills && (
                <p className="text-sm text-red-500">{errors.skills.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="bio" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Professional Bio</label>
              <textarea
                id="bio"
                placeholder="Tell us about your professional background..."
                className="h-32 flex w-full items-center justify-between bg-[#080D19] border border-blue-500/20 hover:border-blue-500/40 rounded-sm p-1 pl-2"
                {...register("bio")}
              />
              {errors.bio && (
                <p className="text-sm text-red-500">{errors.bio.message}</p>
              )}
            </div>

            <button type="submit" className={getButtonClassName({ className: "w-full bg-blue-600 border hover:border-blue-400 hover:bg-blue-600 text-white text-sm" })} disabled={updateLoading}>
              {updateLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Complete Profile"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingForm;
