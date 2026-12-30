"use client";

import { useState } from "react";

type ShareArticleProps = {
  title?: string;
  url?: string;
  description?: string;
  [key: string]: unknown;
};

export default function ShareArticle({
  title = "Devomatic",
  url,
  description = "Read this article on Devomatic.",
}: ShareArticleProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (url) return url;

    if (typeof window !== "undefined") {
      return window.location.href;
    }

    return "";
  };

  const share = async () => {
    const shareUrl = getShareUrl();

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: shareUrl,
        });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      await copyLink();
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Could not copy article link.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="rounded-full border border-current/20 px-5 py-2 text-sm transition hover:opacity-70"
      >
        Share article
      </button>

      <button
        type="button"
        onClick={copyLink}
        className="rounded-full border border-current/20 px-5 py-2 text-sm transition hover:opacity-70"
      >
        {copied ? "Link copied!" : "Copy link"}
      </button>
    </div>
  );
}
