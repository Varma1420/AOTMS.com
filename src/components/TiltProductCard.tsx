import { ArrowRight, ExternalLink } from "lucide-react";
import { MouseEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProductIcon } from "@/components/ProductIcon";
import { ProductItem } from "@/data/aotmsData";

interface TiltProductCardProps {
  product: ProductItem;
}

export function TiltProductCard({ product }: TiltProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 768) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 10,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="product-card-gsap glass-panel group relative flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-200 ease-out hover:border-[#38BDF8]/40"
    >
      {/* Dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.14), transparent 65%)`,
        }}
      />

      {/* Top accent laser bar */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full opacity-75 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, ${product.accentFrom}, ${product.accentTo})`,
        }}
      />

      {/* Real product preview image inside Apple Liquid Glass frame */}
      <div className="p-2 pb-0">
        <Link to={`/products/${product.id}`} className="lg-image-frame block">
          <div className="lg-image-stage aspect-[16/10]">
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              className="size-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="lg-badge-over-image absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#040711]/80 px-2.5 py-0.5 backdrop-blur-md">
              <span className="lg-type-numeric font-mono text-[10px] font-semibold text-[#38BDF8]">
                {product.number}
              </span>
              <span className="lg-type-label text-[10px] font-medium text-slate-300">
                {product.categoryLabel}
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0066FF]/15 text-[#38BDF8]">
              <ProductIcon id={product.id} className="size-5" />
            </span>
            <div>
              <h3 className="lg-type-heading text-xl font-bold tracking-tight text-white">{product.name}</h3>
              <p className="font-mono text-[11px] text-slate-400">{product.tagline}</p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{product.description}</p>

        <ul className="mt-4 grid grid-cols-2 gap-1.5 sm:mt-5 sm:gap-2">
          {product.highlights.map((h) => (
            <li
              key={h}
              className="lg-surface-sub flex items-center gap-2 rounded-lg border border-transparent bg-white/[0.025] px-2.5 py-1.5 text-xs text-slate-300"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
              <span className="truncate">{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-5 mt-6">
          <Link
            to={`/products/${product.id}`}
            className="lg-type-label inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-white"
          >
            Explore Details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <a
            href={product.url}
            target="_blank"
            rel="noreferrer noopener"
            className="lg-surface-pill lg-type-label inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-[#FF5A1F]/45 hover:bg-[#FF5A1F]/15 hover:text-white"
          >
            Live Platform
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
