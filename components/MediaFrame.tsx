"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Tooltip } from "@base-ui/react/tooltip";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import type { MediaAsset } from "@/content/projects";
import { ExpandIcon, PauseIcon, PlayIcon } from "./Icons";

function ControlTip({
  label,
  children,
}: {
  label: string;
  children: React.ReactElement;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner side="top" sideOffset={8}>
          <Tooltip.Popup className="ui-tooltip">{label}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export function MediaFrame({
  asset,
  priority = false,
}: {
  asset: MediaAsset;
  priority?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSlowMo, setIsSlowMo] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasVideo = Boolean(asset.videoWebm || asset.videoMp4);
  const hasImage = Boolean(asset.imageSrc);
  const hasEmbed = Boolean(asset.embedUrl);
  const ratio = asset.aspectRatio ?? "16 / 9";

  // Auto-pause off-screen videos and honor prefers-reduced-motion
  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage || !hasVideo) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [hasVideo, userPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleSlowMo = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !isSlowMo;
    video.playbackRate = next ? 0.5 : 1;
    setIsSlowMo(next);
  };

  return (
    <figure className="media-figure">
      <div
        ref={stageRef}
        className={clsx(
          "media-stage",
          asset.tone === "light" && "media-stage--light"
        )}
        style={{ aspectRatio: ratio }}
      >
        {hasEmbed ? (
          <iframe
            src={asset.embedUrl}
            title={asset.label}
            className="media-element"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : hasVideo ? (
          <>
            <video
              ref={videoRef}
              className="media-element"
              loop
              muted
              playsInline
              preload={priority ? "auto" : "metadata"}
              poster={asset.imageSrc}
              aria-label={asset.alt}
            >
              {asset.videoWebm && (
                <source src={asset.videoWebm} type="video/webm" />
              )}
              {asset.videoMp4 && (
                <source src={asset.videoMp4} type="video/mp4" />
              )}
            </video>

            <div className="media-controls" role="group" aria-label="Reel controls">
              <ControlTip label={isPlaying ? "Pause reel" : "Play reel"}>
                <button
                  type="button"
                  className="media-ctrl-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause reel" : "Play reel"}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>
              </ControlTip>

              <ControlTip label={isSlowMo ? "Return to 1× speed" : "Inspect motion at 0.5×"}>
                <button
                  type="button"
                  className="media-ctrl-btn"
                  data-active={isSlowMo}
                  onClick={toggleSlowMo}
                  aria-pressed={isSlowMo}
                >
                  {isSlowMo ? "0.5×" : "1×"}
                </button>
              </ControlTip>

              <ControlTip label="Expand fullscreen">
                <button
                  type="button"
                  className="media-ctrl-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Expand media"
                >
                  <ExpandIcon />
                </button>
              </ControlTip>
            </div>
          </>
        ) : hasImage ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset.imageSrc}
              alt={asset.alt}
              className="media-element"
              loading={priority ? "eager" : "lazy"}
            />
            <div className="media-controls">
              <ControlTip label="Expand image">
                <button
                  type="button"
                  className="media-ctrl-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Expand image"
                >
                  <ExpandIcon />
                </button>
              </ControlTip>
            </div>
          </>
        ) : (
          <div
            className={clsx(
              "stage-placeholder",
              asset.tone === "light" && "stage-placeholder--light"
            )}
          >
            <div className="stage-placeholder-top">
              <span>Media Stage</span>
              <span>{ratio.replace(/\s+/g, "")}</span>
            </div>
            <div className="stage-placeholder-center">
              <span className="stage-placeholder-title">{asset.label}</span>
              {asset.caption && (
                <span className="stage-placeholder-sub">{asset.caption}</span>
              )}
            </div>
            <div className="stage-placeholder-foot">
              <span>slot: {asset.id}</span>
              <span>MP4 / WebM + poster ready</span>
            </div>
          </div>
        )}
      </div>

      {asset.caption && (
        <figcaption className="media-caption">
          <span>{asset.caption}</span>
          {hasVideo && (
            <span className="mono">{isSlowMo ? "0.5× CURVE INSPECT" : "REEL"}</span>
          )}
        </figcaption>
      )}

      {(hasVideo || hasImage) && (
        <Dialog.Root open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <Dialog.Portal>
            <Dialog.Backdrop className="dialog-backdrop" />
            <Dialog.Popup className="dialog-popup">
              <div className="dialog-top-bar">
                <span>{asset.label}</span>
                <Dialog.Close className="dialog-close">Close · Esc</Dialog.Close>
              </div>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: ratio,
                  maxHeight: "calc(88dvh - 54px)",
                  background: "#0d0e0e",
                }}
              >
                {hasVideo ? (
                  <video
                    src={asset.videoMp4 || asset.videoWebm}
                    poster={asset.imageSrc}
                    controls
                    autoPlay
                    loop
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={asset.imageSrc}
                    alt={asset.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                )}
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </figure>
  );
}
