"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import leoReactionImg from "@/public/images/leo-reaction.jpg";
import { getReaction } from "@/lib/reactions";
import { buildXShareIntentUrl, copyToClipboard } from "@/lib/share";
import {
  BrandMark,
  CheckIcon,
  CopyIcon,
  UsersIcon,
  XLogoIcon,
} from "@/components/Icons";

const noopSubscribe = () => () => {};
const getOriginSnapshot = () => window.location.origin;

const VISITOR_REFRESH_INTERVAL_MS = 60_000;
const visitorNumberFormatter = new Intl.NumberFormat("en-US");

interface VisitorApiResponse {
  count?: number | null;
}

let initialVisitPromise: Promise<number | null> | null = null;

function registerHomeVisitOnce(): Promise<number | null> {
  if (!initialVisitPromise) {
    initialVisitPromise = fetch("/api/visit", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as VisitorApiResponse;
        return typeof data.count === "number" && Number.isFinite(data.count)
          ? data.count
          : null;
      })
      .catch(() => null);
  }
  return initialVisitPromise;
}

export function WtfExperience() {
  const [clicks, setClicks] = useState(0);
  const [nudgeKey, setNudgeKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  const siteOrigin = useSyncExternalStore(
    noopSubscribe,
    getOriginSnapshot,
    () => "https://wtfdidiclick.com"
  );

  const reaction = getReaction(clicks);

  useEffect(() => {
    const defaultTitle =
      "WTFDidIClick — You clicked. We don't know why either.";

    const onVisibilityChange = () => {
      document.title = document.hidden ? "Still judging you." : defaultTitle;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.title = defaultTitle;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const abortController = new AbortController();

    void registerHomeVisitOnce().then((count) => {
      if (active) {
        setVisitorCount(count);
      }
    });

    const intervalId = window.setInterval(async () => {
      try {
        const res = await fetch("/api/visitor-count", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
          signal: abortController.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as VisitorApiResponse;
        if (!active) return;
        setVisitorCount(
          typeof data.count === "number" && Number.isFinite(data.count)
            ? data.count
            : null
        );
      } catch {
        // Ignore abort and transient network errors cleanly
      }
    }, VISITOR_REFRESH_INTERVAL_MS);

    return () => {
      active = false;
      abortController.abort();
      window.clearInterval(intervalId);
    };
  }, []);

  const formattedVisitors =
    visitorCount !== null ? visitorNumberFormatter.format(visitorCount) : "—";

  function handlePrimaryClick() {
    setClicks((prev) => prev + 1);
    setNudgeKey((prev) => prev + 1);
  }

  function handleMemeTap() {
    setNudgeKey((prev) => prev + 1);
  }

  async function handleCopy() {
    const ok = await copyToClipboard(siteOrigin);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  const xShareUrl = buildXShareIntentUrl(
    "Click this. Do not ask why.",
    siteOrigin
  );

  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip">
      {/* Subtle ambient focus gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_32%,rgba(216,255,62,0.06),transparent_70%)]"
      />

      {/* Quiet Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <div className="flex items-center gap-2.5">
          <BrandMark className="h-6 w-6 text-ink" />
          <span className="font-display text-base font-bold tracking-tight text-ink">
            WTFDidIClick
          </span>
        </div>

        <div
          aria-label="Unique visitors"
          className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-3.5 py-1.5 text-xs"
        >
          <UsersIcon className="h-3.5 w-3.5 text-lime" />
          <span className="text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
            VISITORS
          </span>
          <span className="font-semibold leading-none text-lime tabular-nums">
            {formattedVisitors}
          </span>
        </div>
      </header>

      {/* Centerpiece Prank Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 pb-6 pt-1 text-center">
        {/* Leonardo DiCaprio Reaction Frame */}
        <button
          type="button"
          onClick={handleMemeTap}
          aria-label="Leonardo DiCaprio laughing reaction"
          key={nudgeKey}
          className="animate-meme-nudge group relative h-44 w-44 sm:h-60 sm:w-60 md:h-68 md:w-68 overflow-hidden rounded-2xl border border-white/15 bg-surface p-1.5 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-canvas">
            <Image
              src={leoReactionImg}
              alt="Leonardo DiCaprio holding a drink and laughing at you"
              preload={true}
              placeholder="blur"
              sizes="(max-width: 640px) 176px, (max-width: 768px) 240px, 272px"
              className={`h-full w-full object-cover transition-transform duration-500 ease-out ${reaction.imageClass}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(9,9,11,0.45)_100%)]"
            />
          </div>
        </button>

        {/* Punchline Copy */}
        <div key={`copy-${clicks}`} className="animate-reveal-up mt-6 sm:mt-7">
          <h1 className="font-display text-[2rem] leading-[1.06] sm:text-5xl md:text-[3.35rem] font-extrabold tracking-[-0.03em] text-ink">
            <span className="block">{reaction.headline}</span>
            <span className="mt-0.5 block font-serif italic font-normal text-lime">
              {reaction.italicPunchline}
            </span>
          </h1>

          <p className="mx-auto mt-3 sm:mt-4 max-w-md text-sm sm:text-base md:text-lg leading-relaxed text-ink-muted">
            {reaction.subline}
          </p>
        </div>

        {/* Single Primary Interaction */}
        <div className="mt-6 sm:mt-7">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="rounded-full bg-lime px-8 py-3.5 sm:px-9 sm:py-4 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#09090B] shadow-[0_12px_34px_-10px_rgba(216,255,62,0.45)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            {reaction.buttonLabel}
          </button>
        </div>

        {/* Unobtrusive Share Strip */}
        <div className="mt-5 flex items-center justify-center gap-4 text-xs sm:text-sm text-ink-muted">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-lime" />
                <span className="text-lime">Copied link</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                <span>Copy link</span>
              </>
            )}
          </button>

          <span aria-hidden="true" className="text-white/20">
            ·
          </span>

          <a
            href={xShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <XLogoIcon className="h-3.5 w-3.5" />
            <span>Post on X</span>
          </a>
        </div>
      </main>

      {/* Whisper-Quiet Footer */}
      <footer className="relative z-10 px-5 pb-4 pt-2 text-center text-[11px] text-ink-muted/60">
        No cookies. No point.
      </footer>
    </div>
  );
}
