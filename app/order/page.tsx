"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { orderFormSchema, OrderFormValues } from "@/lib/validation";
import { buildWhatsAppOrderMessage } from "@/lib/utils";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

function OrderFormContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";
  const preselectedPlan = searchParams.get("plan") || "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      fullName: "",
      whatsapp: "",
      email: "",
      service: preselectedService ? preselectedService : "studio",
      plan: preselectedPlan ? preselectedPlan : "growth",
      approxImages: "10-20 images",
      photoLink: "",
      message: "",
      honeypot: "",
      consent: true,
    },
  });

  useEffect(() => {
    if (preselectedService) {
      setValue("service", preselectedService);
    }
    if (preselectedPlan) {
      setValue("plan", preselectedPlan);
    }
  }, [preselectedService, preselectedPlan, setValue]);

  const watchedValues = watch();

  const onSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      // Post strictly to server Route Handler: /api/contact
      // (The server injects WEB3FORMS_ACCESS_KEY so it NEVER leaks to the browser)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        setSubmitSuccess(
          json.message ||
            "Order received! Our creative lead will review your photos and message you on WhatsApp shortly."
        );
        reset();
      } else {
        setSubmitError(
          json.message ||
            "Could not process your order at this time. Please message us directly on WhatsApp."
        );
      }
    } catch {
      setSubmitError(
        "A network error occurred while submitting. Please check your connection or send your order via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    const encoded = buildWhatsAppOrderMessage({
      fullName: watchedValues.fullName || "Prospective Client",
      whatsapp: watchedValues.whatsapp || "",
      service: watchedValues.service,
      plan: watchedValues.plan,
      approxImages: watchedValues.approxImages,
      photoLink: watchedValues.photoLink || "Will provide via chat",
      message: watchedValues.message,
    });
    window.open(`https://wa.me/${siteConfig.whatsapp.rawNumber}?text=${encoded}`, "_blank");
  };

  return (
    <div className="py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            START YOUR TRANSFORMATION
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-cream tracking-tight">
            Order Studio Visuals<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/75 font-sans leading-relaxed">
            Fill out the details below with a link to your raw phone photos (Google Drive, Dropbox, or WeTransfer). We'll inspect them and confirm your project on WhatsApp.
          </p>
        </div>

        {/* Success Alert */}
        {submitSuccess && (
          <div className="bg-forest-surface p-6 sm:p-8 rounded-card border border-accent/40 text-cream space-y-3 shadow-xl">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
              <h3 className="font-serif font-bold text-lg text-cream">
                Order Received Successfully!
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-cream/80 pl-9 font-sans leading-relaxed">
              {submitSuccess}
            </p>
            <div className="pl-9 pt-2">
              <button
                type="button"
                onClick={() => setSubmitSuccess(null)}
                className="text-xs text-accent underline hover:text-cream font-medium"
              >
                Submit another product order
              </button>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {submitError && (
          <div className="bg-red-950/60 p-5 rounded-card border border-red-500/40 text-red-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm font-sans space-y-1">
              <strong className="block font-semibold">Submission Notice</strong>
              <span>{submitError}</span>
            </div>
          </div>
        )}

        {/* Main Form Box */}
        <div className="bg-forest-surface/80 rounded-card border border-cream/15 p-6 sm:p-10 shadow-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Hidden honeypot field for bot protection */}
            <input
              type="text"
              {...register("honeypot")}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* Row 1: Name & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  Full Name <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Roshan Pakhre"
                  {...register("fullName")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream placeholder-cream/30 focus:border-accent focus:outline-none transition-colors"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-400">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  WhatsApp Number (Indian) <span className="text-accent">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 99748 32889"
                  {...register("whatsapp")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream placeholder-cream/30 focus:border-accent focus:outline-none transition-colors"
                />
                {errors.whatsapp && (
                  <p className="text-xs text-red-400">{errors.whatsapp.message}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email & Approx Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  Email Address <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  placeholder="name@yourbrand.com"
                  {...register("email")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream placeholder-cream/30 focus:border-accent focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p className="text-xs text-red-400">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  Approx Number of Images <span className="text-accent">*</span>
                </label>
                <select
                  {...register("approxImages")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream focus:border-accent focus:outline-none transition-colors"
                >
                  <option value="5 images (Starter)">5 images (Starter)</option>
                  <option value="10-20 images (Growth)">10-20 images (Growth)</option>
                  <option value="50 images (Catalogue)">50 images (Catalogue)</option>
                  <option value="50+ Bulk Catalogue">50+ Bulk Catalogue</option>
                </select>
                {errors.approxImages && (
                  <p className="text-xs text-red-400">{errors.approxImages.message}</p>
                )}
              </div>
            </div>

            {/* Row 3: Service & Plan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  Service Preferred <span className="text-accent">*</span>
                </label>
                <select
                  {...register("service")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream focus:border-accent focus:outline-none transition-colors"
                >
                  <option value="studio">Studio-Style Product Images</option>
                  <option value="lifestyle">Lifestyle & Contextual Scenes</option>
                  <option value="marketplace">Marketplace-Ready (White BG)</option>
                  <option value="social">Social Media Creatives</option>
                  <option value="bulk">Bulk Catalogue Processing</option>
                  <option value="webdesign">Website Design & Development</option>
                </select>
                {errors.service && (
                  <p className="text-xs text-red-400">{errors.service.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                  Select Plan <span className="text-accent">*</span>
                </label>
                <select
                  {...register("plan")}
                  className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream focus:border-accent focus:outline-none transition-colors"
                >
                  <option value="starter">Starter Plan (₹499)</option>
                  <option value="growth">Growth Plan (₹1,799 - Most Chosen)</option>
                  <option value="catalogue">Catalogue Plan (₹3,999)</option>
                  <option value="custom">Custom / Bulk Catalogue</option>
                </select>
                {errors.plan && (
                  <p className="text-xs text-red-400">{errors.plan.message}</p>
                )}
              </div>
            </div>

            {/* Photos Drive Link */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                Link to Product Photos (Drive / Dropbox / WeTransfer) <span className="text-accent">*</span>
              </label>
              <input
                type="url"
                placeholder="https://drive.google.com/drive/folders/..."
                {...register("photoLink")}
                className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream placeholder-cream/30 focus:border-accent focus:outline-none transition-colors font-mono text-xs"
              />
              <p className="text-[11px] text-cream/50">
                Tip: Create a folder on Google Drive, upload phone photos, and paste the link here with "Anyone with link can view" access.
              </p>
              {errors.photoLink && (
                <p className="text-xs text-red-400">{errors.photoLink.message}</p>
              )}
            </div>

            {/* Creative Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-cream/90 block">
                Creative Notes or Special Requests (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your brand aesthetic, favorite background colors, podium preferences, or target platforms..."
                {...register("message")}
                className="w-full bg-forest-darkest/80 border border-cream/20 rounded-md px-3.5 py-2.5 text-sm text-cream placeholder-cream/30 focus:border-accent focus:outline-none transition-colors"
              />
            </div>

            {/* Consent Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-cream/80 select-none">
                <input
                  type="checkbox"
                  {...register("consent")}
                  className="mt-0.5 rounded border-cream/30 text-accent focus:ring-accent"
                />
                <span>
                  I confirm that I own or hold commercial permission to use these product photographs and brand trademarks.
                </span>
              </label>
              {errors.consent && (
                <p className="text-xs text-red-400 mt-1">{errors.consent.message}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Order...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>

              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#25D366] hover:bg-[#20ba59] text-forest-darkest shadow-sm transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Order Instantly on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

        {/* Security & Confidentiality Guarantee */}
        <div className="flex items-center justify-center gap-2 text-xs text-cream/60 text-center font-sans">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>Your files and images are kept 100% confidential and never published without written consent.</span>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-cream/60">
          Loading order intake desk...
        </div>
      }
    >
      <OrderFormContent />
    </Suspense>
  );
}
