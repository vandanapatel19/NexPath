import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Download, Edit, Loader2, Monitor, Save} from "lucide-react";
import { toast } from "react-hot-toast";
import MDEditor from "@uiw/react-md-editor";
import { apiSaveResume } from "@/lib/api";
import { EntryForm } from "./entry-form";
import useFetch from "@/hooks/use-fetch";
import { useAuth } from "@/context/AuthContext";
import { entriesToMarkdown } from "@/lib/helper";
import { resumeSchema } from "@/lib/schema";
import html2pdf from "html2pdf.js";
import { cn, getButtonClassName } from "@/lib/utils";

const resumeTabs = ["edit", "preview"];

const handleTabKeyDown = (event, setActiveTab) => {
  const currentIndex = resumeTabs.indexOf(event.currentTarget.value);
  let nextIndex;

  switch (event.key) {
    case "ArrowRight":
      nextIndex = (currentIndex + 1) % resumeTabs.length;
      break;
    case "ArrowLeft":
      nextIndex = (currentIndex - 1 + resumeTabs.length) % resumeTabs.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = resumeTabs.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  setActiveTab(resumeTabs[nextIndex]);
  event.currentTarget.parentElement
    ?.querySelector(`[value="${resumeTabs[nextIndex]}"]`)
    ?.focus();
};

const inputBaseStyles =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

const inputStyle =
  "bg-[#0B1628] border-[#263B5B] text-blue-50 " +
  "placeholder:text-slate-400 focus-visible:ring-2 " +
  "focus-visible:ring-blue-500/60 focus-visible:border-blue-400 " +
  "transition-colors duration-200";

const secondaryButtonStyle =
  "bg-[#152640] text-blue-100 border border-[#345078] " +
  "hover:bg-[#203A60] hover:text-white hover:border-blue-400 " +
  "rounded-lg transition-all duration-200";

const primaryButtonStyle =
  "bg-blue-600 text-white border border-blue-500 " +
  "hover:bg-blue-500 hover:border-sky-400 " +
  "rounded-lg shadow-sm transition-all duration-300";

const sectionTitleStyle =
  "text-lg font-semibold text-blue-200";

const errorStyle = "text-sm text-red-400";

export default function ResumeBuilder({ initialContent }) {
  const [activeTab, setActiveTab] = useState("edit");
  const [previewContent, setPreviewContent] = useState(initialContent || "");
  const { user } = useAuth();
  const [resumeMode, setResumeMode] = useState("preview");
  const [isGenerating, setIsGenerating] = useState(false);

  const {control, register, handleSubmit, watch, formState: { errors }} = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      contactInfo: {
        email: user?.email || "",
      },
      summary: "",
      skills: user?.skills?.join(", ") || "",
      experience: [],
      education: [],
      projects: [],
    },
  });

  const {
    loading: isSaving,
    fn: saveResumeFn,
    data: saveResult,
    error: saveError,
  } = useFetch(apiSaveResume);

  const formValues = watch();

  useEffect(() => {
    if (initialContent) {
      setActiveTab("preview");
      setPreviewContent(initialContent);
    }
  }, [initialContent]);

  const getContactMarkdown = () => {
    const { contactInfo } = formValues;
    const parts = [];

    if (contactInfo?.email) parts.push(`📧 ${contactInfo.email}`);
    if (contactInfo?.mobile) parts.push(`📱 ${contactInfo.mobile}`);

    if (contactInfo?.linkedin) {
      parts.push(`💼 [LinkedIn](${contactInfo.linkedin})`);
    }

    if (contactInfo?.twitter) {
      parts.push(`🐦 [Twitter](${contactInfo.twitter})`);
    }

    const userName = user?.name || "Professional";

    return parts.length > 0
      ? `## <div align="center">${userName}</div>\n\n<div align="center">\n\n${parts.join(
          " | "
        )}\n\n</div>`
      : "";
  };

  const getCombinedContent = () => {
    const { summary, skills, experience, education, projects } = formValues;

    return [
      getContactMarkdown(),
      summary && `## Professional Summary\n\n${summary}`,
      skills && `## Skills\n\n${skills}`,
      entriesToMarkdown(experience, "Work Experience"),
      entriesToMarkdown(education, "Education"),
      entriesToMarkdown(projects, "Projects"),
    ]
      .filter(Boolean)
      .join("\n\n");
  };

  useEffect(() => {
    if (activeTab === "edit") {
      const newContent = getCombinedContent();
      setPreviewContent(newContent ? newContent : initialContent || "");
    }
  }, [formValues, activeTab]);

  useEffect(() => {
    if (saveResult && !isSaving) {
      toast.success("Resume saved successfully!");
    }

    if (saveError) {
      toast.error(saveError.message || "Failed to save resume");
    }
  }, [saveResult, saveError, isSaving]);

  const generatePDF = async () => {
    setIsGenerating(true);

    try {
      const element = document.getElementById("resume-pdf");

      if (!element) {
        throw new Error("Resume PDF content was not found.");
      }

      const opt = {
        margin: [15, 15],
        filename: "resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
      };

      await html2pdf().set(opt).from(element).save();
      toast.success("Resume downloaded as PDF!");
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error("Failed to generate PDF");
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = async () => {
    try {
      const formattedContent = previewContent
        .replace(/\n/g, "\n")
        .replace(/\n\s*\n/g, "\n\n")
        .trim();

      await saveResumeFn(formattedContent);
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div
      data-color-mode="light"
      className="space-y-6 text-blue-50"
    >
      {/* Page heading and actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="font-bold gradient-title text-4xl md:text-5xl lg:text-6xl">
          Resume Builder
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={getButtonClassName({ className: primaryButtonStyle })}
            onClick={handleSubmit(onSubmit)}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save
              </>
            )}
          </button>

          <button
            type="button"
            className={getButtonClassName({ className: secondaryButtonStyle })}
            onClick={generatePDF}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Form and Markdown tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Resume editor views"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground bg-[#111D33] border border-[#263B5B] rounded-xl p-1"
        >
          <button
            id="resume-tab-edit"
            type="button"
            role="tab"
            aria-selected={activeTab === "edit"}
            aria-controls="resume-panel-edit"
            tabIndex={activeTab === "edit" ? 0 : -1}
            value="edit"
            onClick={() => setActiveTab("edit")}
            onKeyDown={(event) => handleTabKeyDown(event, setActiveTab)}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-lg text-blue-200 transition-all duration-200 ${
              activeTab === "edit" ? "bg-blue-600 text-white" : ""
            }`}
          >
            Form
          </button>

          <button
            id="resume-tab-preview"
            type="button"
            role="tab"
            aria-selected={activeTab === "preview"}
            aria-controls="resume-panel-preview"
            tabIndex={activeTab === "preview" ? 0 : -1}
            value="preview"
            onClick={() => setActiveTab("preview")}
            onKeyDown={(event) => handleTabKeyDown(event, setActiveTab)}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-lg text-blue-200 transition-all duration-200 ${
              activeTab === "preview" ? "bg-blue-600 text-white" : ""
            }`}
          >
            Markdown
          </button>
        </div>

        {/* Form tab */}
        <div
          id="resume-panel-edit"
          role="tabpanel"
          aria-labelledby="resume-tab-edit"
          tabIndex={0}
          hidden={activeTab !== "edit"}
          className="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

            {/* Contact Information */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Contact Information
              </h3>

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5
                           border border-[#263B5B] rounded-xl
                           bg-[#111D33] shadow-sm shadow-blue-950/20"
              >
                <div className="space-y-2">
                  <label className="text-sm font-medium text-blue-200">
                    Email
                  </label>

                  <input
                    {...register("contactInfo.email")}
                    type="email"
                    placeholder="your@email.com"
                    className={cn(inputBaseStyles, inputStyle)}
                  />

                  {errors.contactInfo?.email && (
                    <p className={errorStyle}>
                      {errors.contactInfo.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-blue-200">
                    Mobile Number
                  </label>

                  <input
                    {...register("contactInfo.mobile")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={cn(inputBaseStyles, inputStyle)}
                  />

                  {errors.contactInfo?.mobile && (
                    <p className={errorStyle}>
                      {errors.contactInfo.mobile.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-blue-200">
                    LinkedIn URL
                  </label>

                  <input
                    {...register("contactInfo.linkedin")}
                    type="url"
                    placeholder="https://linkedin.com/in/your-profile"
                    className={cn(inputBaseStyles, inputStyle)}
                  />

                  {errors.contactInfo?.linkedin && (
                    <p className={errorStyle}>
                      {errors.contactInfo.linkedin.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-blue-200">
                    Twitter/X Profile
                  </label>

                  <input
                    {...register("contactInfo.twitter")}
                    type="url"
                    placeholder="https://twitter.com/your-handle"
                    className={cn(inputBaseStyles, inputStyle)}
                  />

                  {errors.contactInfo?.twitter && (
                    <p className={errorStyle}>
                      {errors.contactInfo.twitter.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Professional Summary */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Professional Summary
              </h3>

              <Controller
                name="summary"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    className={cn(
                      "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                      `${inputStyle} min-h-32 resize-y`
                    )}
                    placeholder="Write a compelling professional summary..."
                  />
                )}
              />

              {errors.summary && (
                <p className={errorStyle}>
                  {errors.summary.message}
                </p>
              )}
            </section>

            {/* Skills */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Skills
              </h3>

              <Controller
                name="skills"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    className={cn(
                      "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                      `${inputStyle} min-h-32 resize-y`
                    )}
                    placeholder="List your key skills..."
                  />
                )}
              />

              {errors.skills && (
                <p className={errorStyle}>
                  {errors.skills.message}
                </p>
              )}
            </section>

            {/* Work Experience */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Work Experience
              </h3>

              <Controller
                name="experience"
                control={control}
                render={({ field }) => (
                  <EntryForm
                    type="Experience"
                    entries={field.value || []}
                    onChange={field.onChange}
                  />
                )}
              />

              {errors.experience && (
                <p className={errorStyle}>
                  {errors.experience.message}
                </p>
              )}
            </section>

            {/* Education */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Education
              </h3>

              <Controller
                name="education"
                control={control}
                render={({ field }) => (
                  <EntryForm
                    type="Education"
                    entries={field.value || []}
                    onChange={field.onChange}
                  />
                )}
              />

              {errors.education && (
                <p className={errorStyle}>
                  {errors.education.message}
                </p>
              )}
            </section>

            {/* Projects */}
            <section className="space-y-4">
              <h3 className={sectionTitleStyle}>
                Projects
              </h3>

              <Controller
                name="projects"
                control={control}
                render={({ field }) => (
                  <EntryForm
                    type="Project"
                    entries={field.value || []}
                    onChange={field.onChange}
                  />
                )}
              />

              {errors.projects && (
                <p className={errorStyle}>
                  {errors.projects.message}
                </p>
              )}
            </section>

            {/* Save button for form users */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className={getButtonClassName({ className: primaryButtonStyle })}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Resume
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Markdown preview tab */}
        <div
          id="resume-panel-preview"
          role="tabpanel"
          aria-labelledby="resume-tab-preview"
          tabIndex={0}
          hidden={activeTab !== "preview"}
          className="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div className="space-y-4">
            <button
              type="button"
              className={getButtonClassName({ variant: "outline", className: secondaryButtonStyle })}
              onClick={() =>
                setResumeMode(
                  resumeMode === "preview" ? "edit" : "preview"
                )
              }
            >
              {resumeMode === "preview" ? (
                <>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Resume
                </>
              ) : (
                <>
                  <Monitor className="h-4 w-4 mr-2" />
                  Show Preview
                </>
              )}
            </button>

            {resumeMode !== "preview" && (
              <div
                className="flex p-3 gap-2 items-center
                           border border-amber-500/50
                           bg-amber-950/20 text-amber-300
                           rounded-lg"
              >
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span className="text-sm">
                  You will lose edited markdown if you update the form data.
                </span>
              </div>
            )}

            <div
              className="border border-[#263B5B] rounded-xl
                         overflow-hidden bg-[#111D33]
                         shadow-sm shadow-blue-950/20"
            >
              <MDEditor
                value={previewContent}
                onChange={(value) => setPreviewContent(value || "")}
                height={800}
                preview={resumeMode}
              />
            </div>
          </div>

          {/* PDF content remains white for a readable resume */}
          <div className="hidden">
            <div
              id="resume-pdf"
              className="p-8 bg-white text-black"
            >
              <MDEditor.Markdown
                source={previewContent}
                style={{
                  background: "white",
                  color: "black",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
