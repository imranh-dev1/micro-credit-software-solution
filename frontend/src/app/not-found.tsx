"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileQuestion, Home } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="flex min-h-svh flex-col bg-background">
      <div className="container mx-auto flex flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
          <FileQuestion className="size-8" aria-hidden="true" />
        </div>

        <p className="font-mono text-sm font-semibold tracking-[0.25em] text-primary">
          404
        </p>

        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          The page you’re looking for doesn’t exist or may have been moved.
          Check the URL, or head back to a safe place.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button render={<Link href="/" />}>
            <Home className="size-4" />
            Go to home
          </Button>

          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            <ArrowLeft className="size-4" />
            Go Back
          </Button>
        </div>
      </div>

      <p className="pb-8 text-center text-xs text-muted-foreground">
        MicroCredit &middot; Dishari Micro Credit Solution
      </p>
    </main>
  );
}