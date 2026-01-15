"use client";

import Image from "next/image";
import MonstersImage from "@/app/Image/Monsters.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);
export default function Monsters() {
    const textRef = useRef(null);

    useGSAP(() => {
        const textSplit = new SplitText(textRef.current, {
            type: "lines",
            mask: "lines",
            autoSplit: true
        })

        gsap.from(textSplit.lines, {
            yPercent: 200,
            opacity: 0,
            stagger: .1,
            scrollTrigger: {
                trigger: textRef.current,
                start: "top 80%",
                end: "+=200px",
                scrub: 1,
            }
        })
    })
    return (
        <section className="w-full py-30 bg-amber-200">
            <div className="flex items-center justify-between px-30">
                <div className="text-black">
                    <h1 className="py-20 text-9xl">Monsters!</h1>
                    <p ref={textRef} className="pr-100">Currently, our monsters are attending a giggle seminar to enhance their laugh-inducing skills. Get ready for some serious chuckles! Hold onto your hats! Our monsters are on a rollercoaster ride through the candy mountains. They'll return with tales of sweet adventures</p>
                </div>
                <div className="">
                    <div className="w-150 h-150">
                        <Image src={MonstersImage} alt="Monsters" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
}