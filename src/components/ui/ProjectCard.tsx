import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export interface ProjectCardProps {
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  image: string;
  images?: string[];
  demoLink: string;
  githubLink?: string;
  featured?: boolean;
  role?: string;
  highlights?: string[];
}

export function ProjectCard(props: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const [modalApi, setModalApi] = useState<CarouselApi>();
  const [compactApi, setCompactApi] = useState<CarouselApi>();
  const { title, subtitle, description, tags, image, featured } = props;

  // Auto-play for modal carousel
  useEffect(() => {
    if (!modalApi) return;
    const interval = setInterval(() => {
      if (modalApi.canScrollNext()) modalApi.scrollNext();
      else modalApi.scrollTo(0);
    }, 2000);
    return () => clearInterval(interval);
  }, [modalApi]);

  // Auto-play for compact carousel
  useEffect(() => {
    if (!compactApi) return;
    const interval = setInterval(() => {
      if (compactApi.canScrollNext()) compactApi.scrollNext();
      else compactApi.scrollTo(0);
    }, 2500);
    return () => clearInterval(interval);
  }, [compactApi]);

  // Tell CursorFollower a modal is open so it elevates its z-index
  useEffect(() => {
    if (open) {
      document.body.setAttribute("data-modal-open", "true");
    } else {
      document.body.removeAttribute("data-modal-open");
    }
    return () => document.body.removeAttribute("data-modal-open");
  }, [open]);

  return (
    <>
      {/* ── Compact card ─────────────────────────────────────────── */}
      <motion.div
        className="group relative bg-card border border-border rounded-sm overflow-hidden flex flex-col h-full"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.25 }}
      >
        {/* Live badge */}
        {featured && (
          <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest rounded-sm shadow">
            Live
          </div>
        )}

        {/* Image */}
        <div className="relative h-48 overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
          {props.images && props.images.length > 1 ? (
            <Carousel setApi={setCompactApi} className="w-full h-full">
              <CarouselContent>
                {props.images.map((img, idx) => (
                  <CarouselItem key={idx}>
                    <div className="relative h-48 w-full">
                      <img
                        src={img}
                        alt={`${props.title} - image ${idx + 1}`}
                        className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          ) : (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
            />
          )}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-card to-transparent z-10 pointer-events-none" />
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="mb-2">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider mt-0.5 font-medium">
                {subtitle}
              </p>
            )}
          </div>

          {/* 2-line clamped description */}
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
            {description}
          </p>

          {/* Tags — max 3 visible */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="text-[10px] tracking-wider uppercase bg-background border border-border px-2 py-0.5 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-[10px] tracking-wider uppercase bg-background border border-border px-2 py-0.5 text-muted-foreground">
                +{tags.length - 3}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/50">
            <button
              onClick={() => setOpen(true)}
              className="flex-1 text-xs font-bold uppercase tracking-widest py-2 border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-sm"
            >
              See More
            </button>
            {props.demoLink !== "#" && (
              <a
                href={props.demoLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <FaExternalLinkAlt /> Live
              </a>
            )}
            {props.githubLink && (
              <a
                href={props.githubLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <FaGithub />
              </a>
            )}
          </div>
        </div>

        {/* Hover glow border */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 pointer-events-none transition-colors duration-500 rounded-sm" />
      </motion.div>

      {/* ── Detail modal ─────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              data-modal-backdrop="true"
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Modal panel */}
            <motion.div
              key="modal"
              className="fixed inset-0 z-[201] flex items-center justify-center p-4 sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative bg-card border border-border rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
                initial={{ scale: 0.92, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 24 }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button
                  data-modal-close="true"
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-card transition-colors"
                  aria-label="Close"
                >
                  <FaTimes />
                </button>

                {/* Hero image */}
                <div className="relative h-56 overflow-hidden rounded-t-sm shrink-0">
                  {props.images && props.images.length > 1 ? (
                    <Carousel setApi={setModalApi} className="w-full h-full">
                      <CarouselContent>
                        {props.images.map((img, idx) => (
                          <CarouselItem key={idx}>
                            <div className="relative h-56 w-full">
                              <img
                                src={img}
                                alt={`${props.title} - image ${idx + 1}`}
                                className="w-full h-full object-contain object-center"
                              />
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2 bg-background/50 border-none hover:bg-background/80" />
                      <CarouselNext className="right-2 bg-background/50 border-none hover:bg-background/80" />
                    </Carousel>
                  ) : (
                    <img
                      src={props.image}
                      alt={props.title}
                      className="w-full h-full object-contain object-center"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  {featured && (
                    <div className="absolute top-4 left-4 px-2.5 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest rounded-sm">
                      Live Production
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-7">
                  {/* Title */}
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-foreground">{props.title}</h2>
                    {props.subtitle && (
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1 font-medium">
                        {props.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Role badge */}
                  {props.role && (
                    <div className="mb-5">
                      <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                        {props.role}
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {props.description}
                  </p>

                  {/* Long description */}
                  {props.longDescription && (
                    <p className="text-muted-foreground/70 text-sm leading-relaxed border-l-2 border-primary/30 pl-4 italic mb-5">
                      {props.longDescription}
                    </p>
                  )}

                  {/* Highlights */}
                  {props.highlights && props.highlights.length > 0 && (
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                        What I built
                      </p>
                      <ul className="space-y-2">
                        {props.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                            <span className="text-primary mt-0.5 shrink-0">▸</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* All tags */}
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {props.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] tracking-wider uppercase bg-background border border-border px-2.5 py-1 text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA links */}
                  <div className="flex gap-4 pt-5 border-t border-border/50">
                    {props.demoLink !== "#" && (
                      <a
                        href={props.demoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors rounded-sm"
                      >
                        <FaExternalLinkAlt className="text-xs" /> Live Demo
                      </a>
                    )}
                    {props.githubLink && (
                      <a
                        href={props.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 border border-border text-sm font-bold uppercase tracking-widest hover:border-primary/50 hover:text-primary transition-colors rounded-sm"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
