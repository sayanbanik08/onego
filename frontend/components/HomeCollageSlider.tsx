"use client";

import CircularCarousel from "./sliders/components/HeroCarousel";

const baseItems = [
  { src: "/collage/1.avif", alt: "Create Typography Poster" },
  { src: "/collage/2.avif", alt: "Your Typography Poster" },
  { src: "/collage/3.avif", alt: "Portfolio Typography Poster" },
  { src: "/collage/4.avif", alt: "In Typography Poster" },
  { src: "/collage/5.avif", alt: "OneGo Typography Poster" },
  
];

const items = [...baseItems, ...baseItems];

export default function HomeCollageSlider() {
  return (
    <div id="home-section" className="-mt-5 relative h-dvh max-h-dvh w-full overflow-hidden">
      <div className="w-[120vh] sm:w-[210vh] max-w-[1831px] h-[45dvh] sm:h-[120dvh] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 absolute">
        <CircularCarousel
          items={items}
          preset="panorama"
          intro="rise"
          cardWidth={540}
          aspectRatio={540 / 780}
          speed={14}
          captions={false}
          gap={30}
          tilt={0}
          curve={1}
          perspective={1600}
          autoplay="drift"
          interval={3}
          direction="right"
          momentum={0.6}
          snap
          pauseOnHover
          focusOnClick
          draggable
          parallax={1}
          stretch={1}
          depthFade={0.45}
          innerShade={0.6}
          cornerRadius={0}
        />
      </div>
    </div>
  );
}
