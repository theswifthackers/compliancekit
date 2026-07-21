"use client"

import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } })
    intro
      .from(".hero-title-line > span", { opacity: 0, yPercent: 105, rotate: 1.5, duration: .85, stagger: .08 })

    ScrollTrigger.batch(".reveal-item", {
      start: "top 86%",
      once: true,
      onEnter: (items) => gsap.from(items, { opacity: 0, y: 36, duration: .7, stagger: .08, ease: "power2.out" }),
    })

    const media = gsap.matchMedia()
    media.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".workflow-card")
      const copy = gsap.utils.toArray<HTMLElement>(".workflow-copy")
      gsap.set(cards[0], { x: 0, y: 0, scale: 1, opacity: 1, zIndex: 3 })
      gsap.set(cards.slice(1), { xPercent: 108, opacity: 0, zIndex: 3 })
      gsap.set(copy, { opacity: .2 })
      gsap.set(copy[0], { opacity: 1 })

      const story = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".workflow-section",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      })

      cards.slice(1).forEach((card, index) => {
        const previous = cards[index]
        const older = index > 0 ? cards[index - 1] : undefined
        story
          .set(previous, { attr: { "data-depth": "1" }, zIndex: 2 })
          .set(card, { attr: { "data-depth": "0" }, zIndex: 3 }, "<")
        if (older) story.set(older, { attr: { "data-depth": "2" }, zIndex: 1 }, "<")
        if (older) story.to(older, { x: -20, y: -14, scale: .984, opacity: 1, duration: .7 }, "<")
        story
          .to(previous, { x: -10, y: -7, scale: .992, opacity: 1, duration: .7 }, "<")
          .to(card, { xPercent: 0, x: 0, y: 0, scale: 1, opacity: 1, duration: .7 }, "<")
          .to(copy[index], { opacity: .2, duration: .35 }, "<")
          .to(copy[index + 1], { opacity: 1, duration: .35 }, "<")
      })
    })

    gsap.fromTo(".cta-wordmark", { scale: .82 }, {
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: ".closing-cta", start: "top bottom", end: "center center", scrub: true },
    })

    return () => media.revert()
  }, { scope: root })

  return <div ref={root}>{children}</div>
}
