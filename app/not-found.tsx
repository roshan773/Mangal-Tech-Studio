import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="font-serif text-8xl font-bold text-accent block">
          404
        </span>
        <h1 className="font-serif text-3xl font-bold text-cream">
          Page Not Found<span className="text-accent">.</span>
        </h1>
        <p className="text-sm text-cream/70 font-sans leading-relaxed">
          The studio page you are looking for doesn't exist or has been moved to a new portfolio showcase.
        </p>
        <div className="pt-4 flex justify-center">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
