import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProductIcon } from "@/components/ProductIcon";
import { TiltProductCard } from "@/components/TiltProductCard";
import { ProductItem } from "@/data/aotmsData";

interface MobileProductStackProps {
  products: ProductItem[];
}

const STEP_SCROLL_PX = 380;

interface StackedCardContentProps {
  product: ProductItem;
}

function StackedCardContent({ product }: StackedCardContentProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Accent Laser Line */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full shrink-0"
        style={{
          background: `linear-gradient(90deg, ${product.accentFrom}, ${product.accentTo})`,
        }}
      />

      {/* Sharp Product Screenshot inside Apple Liquid Glass Bezel */}
      <div className="p-2 pb-0">
        <Link to={`/products/${product.id}`} className="lg-image-frame block">
          <div className="lg-image-stage aspect-[16/10]">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="size-full object-contain"
            />
            <div className="lg-badge-over-image absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#040711]/82 px-2.5 py-0.5 backdrop-blur-md">
              <span className="lg-type-numeric font-mono text-[10px] font-semibold text-[#38BDF8]">
                {product.number}
              </span>
              <span className="lg-type-label text-[10px] font-medium text-slate-200">
                {product.categoryLabel}
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0066FF]/15 text-[#38BDF8]">
            <ProductIcon id={product.id} className="size-4.5" />
          </span>
          <div className="min-w-0">
            <h3 className="lg-type-heading truncate text-lg font-bold tracking-tight text-white">
              {product.name}
            </h3>
            <p className="truncate font-mono text-[10px] text-slate-400">{product.tagline}</p>
          </div>
        </div>

        <p className="mt-2.5 line-clamp-3 text-[13px] leading-snug text-slate-300">
          {product.description}
        </p>

        {/* Compact 2-Column Feature List */}
        <ul className="mt-2.5 grid grid-cols-2 gap-1.5">
          {product.highlights.map((h) => (
            <li
              key={h}
              className="lg-surface-sub flex items-center gap-1.5 rounded-lg border border-transparent bg-white/[0.03] px-2 py-1 text-[11px] text-slate-300"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
              <span className="truncate">{h}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-3">
          <Link
            to={`/products/${product.id}`}
            data-testid={`stack-explore-${product.id}`}
            className="lg-type-label inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-white"
          >
            Explore Details
            <ArrowRight className="size-3.5" />
          </Link>

          <a
            href={product.url}
            target="_blank"
            rel="noreferrer noopener"
            data-testid={`stack-live-${product.id}`}
            className="lg-surface-pill lg-type-label inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#FF5A1F]/45 hover:bg-[#FF5A1F]/15 hover:text-white"
          >
            Live Platform
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface StackedCardItemProps {
  product: ProductItem;
  index: number;
  activeFloat: MotionValue<number>;
  isActive: boolean;
}

function StackedCardItem({ product, index, activeFloat, isActive }: StackedCardItemProps) {
  const inputs = [
    index - 3,
    index - 2,
    index - 1,
    index - 0.5,
    index,
    index + 0.5,
    index + 0.9,
    index + 1.15,
  ];

  const y = useTransform(activeFloat, inputs, [68, 52, 28, 12, 0, -24, -46, -58]);
  const scale = useTransform(activeFloat, inputs, [0.83, 0.88, 0.94, 0.975, 1, 0.955, 0.91, 0.88]);
  const opacity = useTransform(activeFloat, inputs, [0, 0.45, 0.82, 0.95, 1, 0.55, 0.08, 0]);
  const rotateX = useTransform(activeFloat, inputs, [-4, -3.2, -1.8, -0.8, 0, 1.6, 3.2, 4]);
  const zIndex = useTransform(activeFloat, (p) => Math.max(1, 50 - Math.round(Math.abs(index - p) * 14)));

  return (
    <motion.article
      data-testid={`mobile-stack-card-${product.id}`}
      data-active={isActive ? "true" : "false"}
      aria-hidden={!isActive}
      style={{
        y,
        scale,
        opacity,
        rotateX,
        zIndex,
        transformOrigin: "center top",
      }}
      className={`lg-stack-card absolute inset-x-0 top-0 h-[488px] overflow-hidden rounded-3xl ${
        isActive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <StackedCardContent product={product} />
    </motion.article>
  );
}

function InteractiveProductDeck({ products }: { products: ProductItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = products.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.25,
  });

  const activeFloat = useTransform(smoothProgress, [0, 1], [0, Math.max(0, total - 1)]);

  useMotionValueEvent(activeFloat, "change", (latest) => {
    const clamped = Math.max(0, Math.min(total - 1, Math.round(latest)));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  });

  const jumpToCard = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track || total <= 1) return;
    const trackTopAbs = track.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    const ratio = targetIdx / (total - 1);
    window.scrollTo({ top: trackTopAbs + ratio * maxScroll, behavior: "smooth" });
  };

  const activeProduct = products[activeIndex] ?? products[0];

  return (
    <div
      ref={trackRef}
      data-testid="mobile-product-stack"
      style={{ height: `calc(${(total - 1) * STEP_SCROLL_PX}px + 100vh)` }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="sticky top-[4.5rem] flex flex-col pt-1">
        {/* Compact Deck Progress & Direct Jump Bar */}
        <div className="lg-surface-pill flex items-center justify-between gap-2 rounded-full border border-[#38BDF8]/25 bg-[#060E24]/70 px-3 py-1.5 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
            <span className="lg-type-numeric truncate font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200">
              {activeProduct.number} / 0{total} · {activeProduct.shortName}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1" role="tablist" aria-label="Product deck steps">
            {products.map((prod, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={prod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Jump to ${prod.name}`}
                  onClick={() => jumpToCard(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-5 bg-gradient-to-r from-[#0066FF] to-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
                      : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* 3D Layered Glass Card Deck */}
        <div
          style={{ perspective: "1200px" }}
          className="relative mt-2.5 h-[548px] w-full"
        >
          {products.map((product, idx) => (
            <StackedCardItem
              key={product.id}
              product={product}
              index={idx}
              activeFloat={activeFloat}
              isActive={idx === activeIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function MobileProductStack({ products }: MobileProductStackProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion || products.length <= 1) {
    return (
      <div data-testid="mobile-product-stack" className="mx-auto max-w-md space-y-5">
        {products.map((product) => (
          <TiltProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <InteractiveProductDeck
      key={products.map((p) => p.id).join("-")}
      products={products}
    />
  );
}
