"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-screen overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-8 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            className="relative w-[85vw] max-w-md shrink-0 rounded-xl border border-black-300/20 bg-gradient-to-br from-black-100/80 via-black-200/60 to-black-100/90 backdrop-blur-sm p-6 md:p-8 shadow-2xl hover:shadow-emerald-300/10 transition-all duration-300 group"
            key={idx}
          >
            {/* Efecto de brillo sutil */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-emerald-300/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <blockquote className="relative z-10">
              {/* Quote con mejor tipografía */}
              <div className="relative mb-6">
                <div className="text-emerald-300/30 text-6xl leading-none absolute -top-2 -left-1 font-serif">
                  &quot;
                </div>
                <p className="relative z-10 text-white-100 text-lg md:text-xl leading-relaxed font-medium italic pl-6">
                  {item.quote}
                </p>
              </div>

              {/* Línea separadora elegante */}
              <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-300 to-transparent mb-6"></div>

              {/* Info del autor mejorada */}
              <div className="flex items-center gap-4">
                {/* Avatar con gradiente */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-400 p-0.5 flex-shrink-0">
                  <div className="w-full h-full rounded-full bg-black-100 flex items-center justify-center">
                    <span className="text-emerald-300 font-bold text-lg">
                      A
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg leading-tight">
                    {item.name}
                  </span>
                  <span className="text-emerald-300 text-sm font-medium">
                    {item.title}
                  </span>
                </div>
              </div>
            </blockquote>

            {/* Decoración esquina */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-300/40"></div>
          </li>
        ))}
      </ul>
    </div>
  );
};
