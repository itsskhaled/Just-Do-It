"use client";

import Image from "next/image";
import Beware1 from "@/app/Image/bewareL.png";
import Beware2 from "@/app/Image/bewareLT.png";
import Beware3 from "@/app/Image/bewareR.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { EasePack, ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText, EasePack, ScrollTrigger);
export default function Beware() {
    const containerRef = useRef(null);
    const containerBoxRef = useRef(null);
    const titleRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        new SplitText(titleRef.current, {
            type: "chars",
            onSplit: (self) => {
                return gsap.from(self.chars, {
                    rotate: "random(-50,50)",
                    y: "random(-10,10)",
                    x: "random(-10,10)",
                    ease: "rough",
                    stagger: {
                        amount: .5,
                        from: "center",
                        yoyo: true,
                        repeat: -1,
                    }
                })
            }
        })
        new SplitText(textRef.current, {
            type: "chars",
            smartWrap: true,
            onSplit: (self) => {
                return gsap.from(self.chars, {
                    opacity: .2,
                    stagger: .1,
                    scrollTrigger: {
                        trigger: containerBoxRef.current,
                        start: "top 70%",
                        end: "+=400px",
                        scrub: 1,
                        // markers: true
                    }
                })
            }
        })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center",
                end: "+=500px",
                scrub: 1,
            }
        });
        tl.from(".bewareL", {
            xPercent: -100,
        })
        tl.from(".bewareR", {
            xPercent: 100,
        }, "<50%")
    })
    return (
        <section ref={containerRef} className="w-full h-screen overflow-hidden bg-green-300 relative flex flex-col justify-center">
            <div ref={containerBoxRef} className="text-black px-50 text-center">
                <h1 ref={titleRef} className="font-bold capitalize text-9xl mb-20">beware</h1>
                <p ref={textRef} className="px-80">This section is currently inhabited by visible giggle monsters. They’re shy, but they promise to reveal their secrets soon. Stay tuned for monstrous fun! Hold onto your hats! Our monsters are on a rollercoaster ride through the candy mountains. They’ll return with tales of sweet adventures.</p>
            </div>
            <div className="bewareL w-120 h-120 absolute left-0 top-20">
                <Image src={Beware2} alt="BEWARE" className="h-full w-full object-cover" />
            </div>
            <div className="bewareL w-120 h-120 absolute left-0 bottom-20">
                <Image src={Beware1} alt="BEWARE" className="h-full w-full object-cover" />
            </div>
            <div className="bewareR w-120 h-120 absolute right-0 bottom-5">
                <Image src={Beware3} alt="BEWARE" className="h-full w-full object-cover" />
            </div>
        </section>
    );
}