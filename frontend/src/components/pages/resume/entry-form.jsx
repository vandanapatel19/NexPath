import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parse } from "date-fns";
import { entrySchema } from "@/lib/schema";
import { Sparkles, PlusCircle, X, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import useFetch from "@/hooks/use-fetch";
import { apiImproveWithAI } from "@/lib/api";
import { cn, getButtonClassName } from "@/lib/utils";

const inputBaseStyles =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

const formatDisplayDate = (dateString) => {
  if (!dateString) return "";

  try {
    const date = parse(dateString, "yyyy-MM", new Date());
    return format(date, "MMM yyyy");
  } catch (e) {
    return dateString;
  }
};

export function EntryForm({ type, entries = [], onChange }) {
  const [isAdding, setIsAdding] = useState(false);

  const {
    register,
    handleSubmit: handleValidation,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      title: "",
      organization: "",
      startDate: "",
      endDate: "",
      description: "",
      current: false,
    },
  });

  const current = watch("current");

  const handleAdd = handleValidation((data) => {
    const formattedEntry = {
      ...data,
      startDate: formatDisplayDate(data.startDate),
      endDate: data.current ? "" : formatDisplayDate(data.endDate),
    };

    onChange([...entries, formattedEntry]);
    reset();
    setIsAdding(false);
  });

  const handleDelete = (index) => {
    onChange(entries.filter((_, i) => i !== index));
  };

  const {
    loading: isImproving,
    fn: improveWithAIFn,
    data: improvedContent,
    error: improveError,
  } = useFetch(apiImproveWithAI);

  useEffect(() => {
    if (improvedContent && !isImproving) {
      setValue(
        "description",
        improvedContent.improvedContent || improvedContent
      );
      toast.success("Description improved successfully!");
    }

    if (improveError) {
      toast.error(
        improveError.message || "Failed to improve description"
      );
    }
  }, [improvedContent, improveError, isImproving, setValue]);

  const handleImproveDescription = async () => {
    const description = watch("description");

    if (!description) {
      toast.error("Please enter a description first");
      return;
    }

    await improveWithAIFn({
      current: description,
      type: type.toLowerCase(),
    });
  };

  const inputStyle =
    "bg-[#0B1628] border-[#263B5B] text-blue-50 placeholder:text-slate-400 " +
    "focus-visible:ring-2 focus-visible:ring-blue-500/60" +
    "focus-visible:border-blue-400 transition-colors duration-200";

  const secondaryButtonStyle =
    "border-[#345078] bg-[#152640] text-blue-100 " +
    "hover:bg-[#203A60] hover:text-white hover:border-blue-400 " +
    "transition-all duration-200";

  return (
    <div className="space-y-5">
      {/* Saved entries */}
      <div className="space-y-4">
        {entries.map((item, index) => (
          <div
            key={index}
            className={cn("rounded-xl border bg-card text-card-foreground shadow", "bg-[#111D33] border border-[#263B5B] text-blue-50 rounded-xl shadow-sm shadow-blue-950/20 transition-colors duration-200 hover:border-[#365780]")}
          >
            <div className={cn("flex flex-col space-y-1.5 p-6", "flex flex-row items-center justify-between space-y-0 pb-2")}>
              <div className={cn("font-semibold leading-none tracking-tight", "text-sm font-semibold text-blue-100")}>
                {item.title} @ {item.organization}
              </div>

              <button
                type="button"
                className={getButtonClassName({
                  variant: "outline",
                  size: "icon",
                  className: "border-[#345078] bg-[#152640] text-blue-200 hover:bg-red-950/50 hover:text-red-300 hover:border-red-400 transition-colors duration-200",
                })}
                onClick={() => handleDelete(index)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 pt-0">
              <p className="text-sm text-blue-300">
                {item.current
                  ? `${item.startDate} - Present`
                  : `${item.startDate} - ${item.endDate}`}
              </p>

              <p className="mt-2 text-sm whitespace-pre-wrap text-slate-300">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Add entry form */}
      {isAdding && (
        <div
          className={cn("rounded-xl border bg-card text-card-foreground shadow", "bg-[#0F1B30] border border-[#2B4770] text-blue-50 rounded-xl shadow-lg shadow-blue-950/20 animate-in fade-in-0 duration-200")}
        >
          <div className={cn("flex flex-col space-y-1.5 p-6", "border-b border-[#263B5B]")}>
            <div className={cn("font-semibold leading-none tracking-tight", "text-lg font-semibold text-blue-200")}>
              Add {type}
            </div>
            <p className="text-sm text-slate-400">
              Enter your details below.
            </p>
          </div>

          <div className={cn("p-6 pt-0", "space-y-5 pt-5")}>
            {/* Title and organization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-blue-100">
                  Title / Position
                </label>
                <input
                  placeholder="e.g. Software Developer"
                  className={cn(inputBaseStyles, inputStyle)}
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-sm text-red-400">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-blue-100">
                  Organization / Company
                </label>
                <input
                  placeholder="e.g. ABC Technologies"
                  className={cn(inputBaseStyles, inputStyle)}
                  {...register("organization")}
                />
                {errors.organization && (
                  <p className="text-sm text-red-400">
                    {errors.organization.message}
                  </p>
                )}
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-blue-100">
                  Start Date
                </label>

                <input
                  type="month"
                  className={cn(inputBaseStyles, inputStyle, "[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_invert(1)]")}
                  {...register("startDate")}
                />

                {errors.startDate && (
                  <p className="text-sm text-red-400">
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-blue-100">
                  End Date
                </label>

                <input
                  type="month"
                  className={cn(inputBaseStyles, inputStyle, "[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_invert(1)]")}
                  
                  {...register("endDate")}
                />

                {errors.endDate && (
                  <p className="text-sm text-red-400">
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            {/* Current status */}
            <label
              className="flex items-center gap-3 rounded-lg
                         border border-[#263B5B] bg-[#111D33]
                         px-4 py-3 cursor-pointer
                         hover:border-blue-500/60 transition-colors"
            >
              <input
                type="checkbox"
                id={`current-${type}`}
                className="h-4 w-4 accent-blue-500 cursor-pointer"
                {...register("current", {
                  onChange: (e) => {
                    if (e.target.checked) {
                      setValue("endDate", "");
                    }
                  },
                })}
              />
              <span className="text-sm text-blue-100">
                Currently pursuing / working
              </span>
            </label>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-blue-100">
                Description
              </label>
              <textarea
                placeholder={`Describe your ${type.toLowerCase()}...`}
                className={cn(
                  "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                  `${inputStyle} min-h-32 resize-y`
                )}
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-red-400">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* AI improvement */}
            <button
              type="button"
              className={getButtonClassName({ variant: "outline", size: "sm", className: secondaryButtonStyle })}
              onClick={handleImproveDescription}
              disabled={isImproving || !watch("description")}
            >
              {isImproving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Improving...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2 text-sky-300" />
                  Improve with AI
                </>
              )}
            </button>
          </div>

          {/* Form actions */}
          <div
            className={cn("flex items-center p-6 pt-0", "flex-col-reverse sm:flex-row justify-end gap-3 border-t border-[#263B5B] pt-5")}
          >
            <button
              type="button"
              className={getButtonClassName({ variant: "outline", className: secondaryButtonStyle })}
              onClick={() => {
                reset();
                setIsAdding(false);
              }}
            >
              Cancel
            </button>

            <button
              type="button"
              className={getButtonClassName({ className: "bg-blue-600 text-white border border-blue-500 hover:bg-blue-500 hover:border-sky-400 shadow-sm shadow-blue-950/30 transition-all duration-200" })}
              onClick={handleAdd}
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Entry
            </button>
          </div>
        </div>
      )}

      {/* Add Experience / Education / Project button */}
      {!isAdding && (
        <button
          type="button"
          className={getButtonClassName({ variant: "outline", className: "w-full h-12 rounded-xl bg-[#111D33] text-blue-200 border border-[#2B4770] hover:bg-[#19345A] hover:text-white hover:border-blue-400 shadow-sm shadow-blue-950/10 transition-all duration-300" })}
          onClick={() => setIsAdding(true)}
        >
          <PlusCircle className="h-4 w-4 mr-2 text-sky-300" />
          Add {type}
        </button>
      )}
    </div>
  );
}
