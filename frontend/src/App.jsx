import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/header";
import ProtectedRoute from "./components/protected-route";

// Pages
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";
import InterviewPrepPage from "./pages/InterviewPrepPage";
import MockInterviewPage from "./pages/MockInterviewPage";
import ResumePage from "./pages/ResumePage";
import CoverLetterPage from "./pages/CoverLetterPage";
import NewCoverLetterPage from "./pages/NewCoverLetterPage";
import EditCoverLetterPage from "./pages/EditCoverLetterPage";
import NotFoundPage from "./pages/NotFoundPage";
import ResumeListPage from "./pages/ResumeList";

function App() {
  return (
    <div className="min-h-screen bg-[#080d19] text-foreground flex flex-col justify-between">
      <Header />
      
      <main className="min-h-screen pt-16">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/onboarding"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <OnboardingPage />
                </div>
              }
            />
            <Route
              path="/dashboard"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <DashboardPage />
                </div>
              }
            />
            <Route
              path="/interview"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <InterviewPrepPage />
                </div>
              }
            />
            <Route
              path="/interview/mock"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <MockInterviewPage />
                </div>
              }
            />
            <Route
              path="/resume"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <ResumePage />
                </div>
              }
            />
            <Route
              path="/resume/:id"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <ResumePage />
                </div>
              }
            />
            <Route
              path="/resume-list"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <ResumeListPage />
                </div>
              }
            />
            <Route
              path="/ai-cover-letter"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <CoverLetterPage />
                </div>
              }
            />
            <Route
              path="/ai-cover-letter/new"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <NewCoverLetterPage />
                </div>
              }
            />
            <Route
              path="/ai-cover-letter/:id"
              element={
                <div className="container mx-auto mt-12 mb-20">
                  <EditCoverLetterPage />
                </div>
              }
            />
          </Route>

          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#101A2B",
            color: "#F5F8FF",
            border: "1px solid #29415F",
          },
          success: {
            style: {
              border: "1px solid #16a34a",
            },
          },
          error: {
            style: {
              border: "1px solid #dc2626",
            },
          },
        }}
      />
    </div>
  );
}

export default App;
