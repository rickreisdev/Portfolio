import { useLayoutEffect, useRef, useState } from "react";
import staticLogo from "../assets/SVGs/logo-rickreis.svg";
import logoSvg from "../assets/SVGs/logo-rickreis-illustrator-final-curvas.svg?raw";

const logoWithManualAnimation = logoSvg
    .replace(/begin="0s"/g, 'begin="indefinite"')
    .replace(/repeatCount="indefinite"/g, 'repeatCount="1"');

const LogoAnimated = () => {
    const logoRef = useRef<HTMLDivElement>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useLayoutEffect(() => {
        const svg = logoRef.current?.querySelector("svg");
        if (!svg) return;

        const animations = svg.querySelectorAll<SVGAnimationElement>(
            "animate, animateTransform",
        );
        svg.pauseAnimations();
        svg.setCurrentTime(0);

        const resetAnimation = () => {
            svg.pauseAnimations();
            svg.setCurrentTime(1);
            setIsAnimating(false);
        };
        animations[0]?.addEventListener(
            "endEvent",
            resetAnimation,
        );

        setIsReady(true);
        setIsAnimating(true);
        svg.unpauseAnimations();
        animations.forEach((animation) =>
            animation.beginElement(),
        );

        return () => {
            svg.pauseAnimations();
            animations[0]?.removeEventListener(
                "endEvent",
                resetAnimation,
            );
        };
    }, []);

    const playAnimation = () => {
        const svg = logoRef.current?.querySelector("svg");
        if (!svg || !isReady || isAnimating) return;

        setIsAnimating(true);
        svg.setCurrentTime(0);
        svg.unpauseAnimations();
        svg.querySelectorAll<SVGAnimationElement>(
            "animate, animateTransform",
        ).forEach((animation) => animation.beginElement());
    };

    return (
        <a href="/">
            <span
                className={`portfolio-logo${isReady ? " is-ready" : ""}${isAnimating ? " is-animating" : ""}`}
                onMouseEnter={playAnimation}
            >
                <img
                    className="portfolio-logo-static"
                    src={staticLogo}
                    alt="Site de RickReis"
                />
                <span
                    ref={logoRef}
                    className="portfolio-logo-animation"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{
                        __html: logoWithManualAnimation,
                    }}
                />
            </span>
        </a>
    );
};

export default LogoAnimated;
