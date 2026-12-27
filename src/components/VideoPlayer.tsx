"use client";

import { Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { type MouseEvent, useState } from "react";

type Props = { id: string; title: string; poster: StaticImageData };

// YouTube's player is heavy, so it only loads once the visitor presses play.
// Without JavaScript the poster is a normal link to the video.
export function VideoPlayer({ id, title, poster }: Props) {
  const [playing, setPlaying] = useState(false);

  function play(event: MouseEvent) {
    // Leave "open in a new tab" clicks alone.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(true);
  }

  return (
    <div className="video">
      {playing ? (
        <iframe
          ref={(frame) => frame?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&hl=bn`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <a href={`https://www.youtube.com/watch?v=${id}`} onClick={play}>
          <Image src={poster} alt={title} sizes="(min-width: 960px) 780px, 100vw" />
          <span className="video-play">
            <Play size={18} fill="currentColor" aria-hidden="true" />
            <span className="video-play-text">ভিডিও দেখুন</span>
          </span>
        </a>
      )}
    </div>
  );
}
