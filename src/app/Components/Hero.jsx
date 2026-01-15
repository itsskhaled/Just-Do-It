"use client";

import Image from "next/image";
import imageHero from "@/app/Image/cartonHero.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);
export default function HeroSection() {
    const heroTextRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        const textSplit = new SplitText(heroTextRef.current, {
            type: "chars",
        })
        const tl = gsap.timeline();
        tl.from(textSplit.chars, {
            scale: 0,
            y: "random(-100,100)",
            opacity: 0,
            rotate: "random(-20,20)",
            duration: 2,
            ease: "elastic",
            stagger: { each: 0.1, from: "random" }
        })
            .from(imageRef.current, {
                scale: 0,
                opacity: 0,
                y: 200,
                ease: "back"
            }, "<20%")
    })

    return (
        <section className="w-full h-screen relative bg-blue-200 overflow-hidden">
            <div className="flex flex-col h-full items-center py-50">
                <h1 ref={heroTextRef} className="uppercase text-black text-7xl lg:text-9xl relative">just <span className="dontText py-2 px-2">don`t</span> do <span className="itText py-2 px-2">it</span></h1>
                <div ref={imageRef} className="w-130 h-130">
                    <Image src={imageHero} alt="imageHero" className="w-full h-full object-cover" />
                </div>
            </div>
        </section>
    );
}