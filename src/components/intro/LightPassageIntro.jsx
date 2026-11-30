import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './LightPassage.css';
import { BRAND } from '../../data/content';

/**
 * THE LIGHT PASSAGE (v2) — Architectural Threshold Sequence
 *
 * Closely follows the 4-scene progression:
 *  01. The First Light — pitch-dark space pierced at center by a vertical white beam
 *  02. The Opening     — vertical beam widens horizontally into a luminous doorway
 *                        casting a realistic perspective light cone onto the floor
 *  03. Brand Reveal    — InteractUp logo + ACCELERATING POTENTIAL appear cleanly
 *                        inside the luminous threshold above warm sill glow
 *  04. Enter InteractUp — the glowing passage zooms outward to fill the screen,
 *                         blending seamlessly into the mounted Homepage (Hero + Rail)
 */
export default function LightPassageIntro({ active = true, onRevealHome, onComplete }) {
  const overlayRef = useRef(null);
  const beamRef = useRef(null);
  const portalRef = useRef(null);
  const bloomRef = useRef(null);
  const floorConeRef = useRef(null);
  const thresholdGlowRef = useRef(null);
  const jambLeftRef = useRef(null);
  const jambRightRef = useRef(null);
  const logoStageRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const washRef = useRef(null);
  const skipRef = useRef(null);

  const tlRef = useRef(null);
  const finishedRef = useRef(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    if (!active) return undefined;

    finishedRef.current = false;
    revealedRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const triggerRevealHome = () => {
      if (revealedRef.current) return;
      revealedRef.current = true;
      onRevealHome?.();
    };

    const finishIntro = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      triggerRevealHome();
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      triggerRevealHome();
      const timer = setTimeout(finishIntro, 420);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        tlRef.current?.kill();
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      // Establish baseline transform states
      gsap.set(overlayRef.current, { autoAlpha: 1 });
      gsap.set(beamRef.current, { autoAlpha: 0, scaleY: 0.04, scaleX: 1 });
      gsap.set(portalRef.current, { autoAlpha: 0, scaleX: 0.008, scaleY: 1 });
      gsap.set(bloomRef.current, { autoAlpha: 0, scaleX: 0.08, scaleY: 0.92 });
      gsap.set(floorConeRef.current, { autoAlpha: 0, scaleX: 0.08, scaleY: 0.72 });
      gsap.set(thresholdGlowRef.current, { autoAlpha: 0, scale: 0.72 });
      gsap.set([jambLeftRef.current, jambRightRef.current], { autoAlpha: 0 });
      gsap.set(logoStageRef.current, { autoAlpha: 0, y: 12, scale: 0.94 });
      gsap.set(titleRef.current, { autoAlpha: 0, y: 10 });
      gsap.set(taglineRef.current, { autoAlpha: 0, y: 8 });
      gsap.set(washRef.current, { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: finishIntro,
      });
      tlRef.current = tl;

      // ── 01. THE FIRST LIGHT (0.30s – 1.65s) ────────────────────────────────
      // Calm darkness holds first, then a razor-thin vertical beam opens slowly
      tl.to(
        beamRef.current,
        {
          autoAlpha: 1,
          scaleY: 1,
          duration: 1.22,
          ease: 'power2.out',
        },
        0.30
      );

      // ── 02. THE OPENING (1.65s – 3.30s) ────────────────────────────────────
      // Solitary beam widens gradually into an architectural doorway casting floor light
      tl.to(
        portalRef.current,
        {
          autoAlpha: 1,
          scaleX: 1,
          duration: 1.48,
          ease: 'power3.inOut',
        },
        1.65
      )
        .to(
          beamRef.current,
          {
            autoAlpha: 0,
            scaleX: 4,
            duration: 0.72,
            ease: 'power2.in',
          },
          1.72
        )
        .to(
          bloomRef.current,
          {
            autoAlpha: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 1.48,
            ease: 'power3.out',
          },
          1.70
        )
        .to(
          floorConeRef.current,
          {
            autoAlpha: 0.92,
            scaleX: 1,
            scaleY: 1,
            duration: 1.52,
            ease: 'power2.out',
          },
          1.82
        )
        .to(
          [jambLeftRef.current, jambRightRef.current],
          {
            autoAlpha: 0.72,
            duration: 0.95,
            ease: 'power2.out',
          },
          2.25
        );

      // ── 03. BRAND REVEAL (2.85s – 5.05s) ───────────────────────────────────
      // Threshold glow warms gently; InteractUp emblem + ACCELERATING POTENTIAL settle cleanly
      tl.to(
        thresholdGlowRef.current,
        {
          autoAlpha: 0.9,
          scale: 1,
          duration: 1.10,
          ease: 'power2.out',
        },
        2.75
      )
        .to(
          logoStageRef.current,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.78,
            ease: 'power3.out',
          },
          2.92
        )
        .to(
          titleRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
          },
          3.34
        )
        .to(
          taglineRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.70,
            ease: 'power2.out',
          },
          3.74
        );

      // Hold gently so the emblem & tagline register cleanly before entering the homepage
      tl.call(triggerRevealHome, null, 5.05);

      // ── 04. ENTER INTERACTUP (5.05s – 6.45s) ───────────────────────────────
      // Brand steps away calmly while the luminous passage expands across the full viewport
      tl.to(
        [logoStageRef.current, titleRef.current, taglineRef.current, skipRef.current],
        {
          autoAlpha: 0,
          y: -8,
          duration: 0.48,
          ease: 'power2.in',
        },
        5.05
      )
        .to(
          [jambLeftRef.current, jambRightRef.current, floorConeRef.current, thresholdGlowRef.current],
          {
            autoAlpha: 0,
            scaleY: 1.25,
            duration: 0.68,
            ease: 'power2.in',
          },
          5.12
        )
        .to(
          portalRef.current,
          {
            scaleX: 7.4,
            scaleY: 3.1,
            duration: 1.12,
            ease: 'expo.inOut',
          },
          5.18
        )
        .to(
          bloomRef.current,
          {
            scaleX: 6.5,
            scaleY: 2.8,
            autoAlpha: 0,
            duration: 1.05,
            ease: 'expo.inOut',
          },
          5.18
        )
        .to(
          washRef.current,
          {
            autoAlpha: 1,
            duration: 0.52,
            ease: 'power1.inOut',
          },
          5.72
        )
        .to(
          overlayRef.current,
          {
            autoAlpha: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          5.95
        );
    }, overlayRef);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, [active, onRevealHome, onComplete]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      className="lp-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="The Light Passage welcome sequence"
    >
      {/* Architectural dark chamber walls & receding floor plane */}
      <div className="lp-wall" aria-hidden="true" />
      <div className="lp-floor" aria-hidden="true" />

      {/* Scene 2: Floor perspective light trapezoid + doorway halo */}
      <div ref={floorConeRef} className="lp-floor-cone" aria-hidden="true" />
      <div ref={thresholdGlowRef} className="lp-threshold-glow" aria-hidden="true" />
      <div ref={bloomRef} className="lp-portal-bloom" aria-hidden="true" />

      {/* Scene 1: Razor-thin vertical center beam */}
      <div ref={beamRef} className="lp-first-beam" aria-hidden="true" />

      {/* Scene 2–4: Blazing architectural light portal & side jambs */}
      <div ref={portalRef} className="lp-portal" aria-hidden="true" />
      <div ref={jambLeftRef} className="lp-jamb-left" aria-hidden="true" />
      <div ref={jambRightRef} className="lp-jamb-right" aria-hidden="true" />

      {/* Scene 3: InteractUp Emblem + ACCELERATING POTENTIAL inside the light */}
      <div className="lp-brand">
        <div ref={logoStageRef} className="lp-logo-stage">
          <img
            src={BRAND.logo}
            alt="InteractUp emblem"
            className="lp-logo-img"
          />
        </div>
        <h2 ref={titleRef} className="lp-title">
          InteractUp
        </h2>
        <div ref={taglineRef} className="lp-tagline-wrap">
          <span className="lp-tagline">{BRAND.motto}</span>
        </div>
      </div>

      {/* Scene 4: Smooth canvas handoff wash */}
      <div ref={washRef} className="lp-handoff-wash" aria-hidden="true" />

      <button
        ref={skipRef}
        type="button"
        className="lp-skip"
        onClick={() => {
          tlRef.current?.kill();
          finishedRef.current = true;
          revealedRef.current = true;
          document.body.style.overflow = '';
          onRevealHome?.();
          onComplete?.();
        }}
      >
        Skip Passage <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
