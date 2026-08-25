import { useState, useEffect, useRef, useLayoutEffect } from "react";
import Typed from "typed.js";
import gsap from "gsap";
import Button from "../Button/Button";
import Profiles from "../Profiles/Profiles";
import styles from "./Hero.module.scss";
import { MENULINKS, METADATA, TYPED_STRINGS, RESUME_URL } from "../../constants";

const options = {
  strings: TYPED_STRINGS,
  typeSpeed: 50,
  startDelay: 1500,
  backSpeed: 50,
  backDelay: 8000,
  loop: true,
};

const Hero = () => {
  const [lottie, setLottie] = useState(null);

  const sectionRef = useRef(null);
  const typedElementRef = useRef(null);
  const lottieRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" } })
        .to(sectionRef.current, { opacity: 1, duration: 2 })
        .from(
          sectionRef.current.querySelectorAll(".staggered-reveal"),
          { opacity: 0, duration: 0.5, stagger: 0.5 },
          "<"
        );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const typed = new Typed(typedElementRef.current, options);

    return () => typed.destroy();
  }, [typedElementRef]);

  useEffect(() => {
    import("lottie-web").then((Lottie) => setLottie(Lottie.default));
  }, []);

  useEffect(() => {
    if (lottie && lottieRef.current) {
      const animation = lottie.loadAnimation({
        container: lottieRef.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: require("../../public/lottie/lottie.json"),
      });

      return () => animation.destroy();
    }
  }, [lottie]);

  return (
    <section
      ref={sectionRef}
      id={MENULINKS[0].ref}
      aria-label="Introduction"
      className="w-full min-h-[calc(100vh-80px)] flex items-center section-container relative pt-24 pb-12 mb-12"
      style={{ opacity: 0 }}
    >
      <style global jsx>
        {`
          .typed-cursor {
            font-size: 2rem;
          }
        `}
      </style>
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[320px] h-[320px] bg-blue/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 select-none z-10">
        <div className="flex flex-col lg:w-3/5 w-full">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-light text-xs sm:text-sm font-mono mb-4 w-fit staggered-reveal">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse"></span>
            Full Stack Developer &amp; DevOps Engineer
          </div>
          <h5
            className={`${styles.intro} font-mono font-medium text-gray-light-2 text-lg sm:text-xl mb-1 staggered-reveal`}
          >
            Hi, my name is
          </h5>
          <h1 className={`${styles.heroName} text-white text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-3`}>
            <span className={`relative ${styles.emphasize} staggered-reveal`}>
              {METADATA.author}
            </span>
          </h1>
          <p className="min-h-[3.5rem] mb-4">
            <span
              ref={typedElementRef}
              className="staggered-reveal text-2xl sm:text-3xl text-gray-light-3 font-mono leading-relaxed"
            />
          </p>
          <div className="staggered-reveal mb-6">
            <Profiles />
          </div>
          <div className="staggered-reveal flex items-center gap-4 flex-wrap">
            <Button href={`#${MENULINKS[4].ref}`} classes="link" type="primary">
              Let&apos;s Talk
            </Button>
            <Button
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              classes="link"
              type="secondary"
            >
              Resume
            </Button>
          </div>
        </div>
        <div
          className="lg:w-2/5 w-full max-w-md flex justify-center items-center h-[300px] sm:h-[380px] lg:h-[450px]"
          ref={lottieRef}
        />
      </div>
    </section>
  );
};

export default Hero;
