"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export default function Hero() {
const heroRef = useRef(null);

const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

const centerRef = useRef<HTMLDivElement | null>(null);

const images = [
"/images/Avaia bakery creatives.png",
"/images/ChatGPT Image May 16, 2025, 03_43_44 PM.png",
"/images/ChatGPT Image May 16, 2025, 11_34_34 PM.png",
"/images/ChatGPT Image May 16, 2025, 11_45_56 PM.png",
"/images/IMG 1.png",
"/images/IMG 3png.png",
"/images/IMG2.png",
"/images/Kalila and Jewels PNG.png"
];

const positions = [
"top-[5%] left-[5%] w-[15vw] h-[40vh]",
"top-[8%] left-[25%] w-[25vw] h-[25vh]",
"top-[10%] right-[10%] w-[18vw] h-[40vh]",
"top-[5%] right-[3%] w-[15vw] h-[35vh]",

"bottom-[5%] left-[5%] w-[18vw] h-[35vh]",
"bottom-[15%] left-[25%] w-[20vw] h-[28vh]",
"bottom-[10%] right-[20%] w-[25vw] h-[25vh]",
"bottom-[5%] right-[3%] w-[16vw] h-[40vh]"
];

const frames = [
{
    img: "/images/Tiramisu .png",
    className: "top-[8%] left-[0%] w-[17vw] h-[42vh]"
},
{
    img: "/images/DSC00172.jpg",
    className: "top-[8%] left-[20%] w-[20vw] h-[36vh]"
},
{
    img: "/images/ChatGPT Image May 16, 2025, 03_43_44 PM.png",
    className: "top-[7%] left-[42%] w-[40vw] h-[34vh]"
},
{
    img: "/images/DSC00235.jpg",
    className: "top-[7%] right-[2%] w-[14vw] h-[39vh]"
},

{
    img: "/images/DSC00369.jpg",
    className: "bottom-[5%] left-[-2%] w-[12vw] h-[43vh]"
},
{
    img: "/images/DSC00038.jpg",
    className: "bottom-[4%] left-[12%] w-[41vw] h-[30vh]"
},
{
    img: "/images/DSC09699.jpg",
    className: "bottom-[4%] left-[56%] w-[19vw] h-[30vh]"
},
{
    img: "/images/IMG 1.png",
    className: "bottom-[4%] right-[2%] w-[21vw] h-[43vh]"
}
];

useLayoutEffect(() => {

const startPositions = [
  { x: -2000, y: -1000, rotation: -12 },
  { x: -1000, y: -1000, rotation: 8 },
  { x: 0, y: -1200, rotation: -5 },
  { x: 1500, y: -1000, rotation: 10 },

  { x: -1800, y: 1000, rotation: 7 },
  { x: -1000, y: 800, rotation: -8 },
  { x: 800, y: 1000, rotation: 5 },
  { x: 1800, y: 1000, rotation: 12 },
];

imageRefs.current.forEach((img, i) => {
  if (!img) return;

  gsap.set(img, {
    x: startPositions[i].x,
    y: startPositions[i].y,
    rotation: startPositions[i].rotation,
  });
});
const tl = gsap.timeline({
    scrollTrigger: {
      trigger: heroRef.current,
      start: "top top",
      end: "+=2000",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });

  // Step 4: Bring images into place
  tl.to(
    imageRefs.current,
    {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 1.5,
      stagger: 0.1,
      ease: "power3.out",
    },
    0
  );

  // Step 5: Shrink center
  tl.to(
    centerRef.current,
    {
      scale: 0.7,
      duration: 1,
      ease: "power2.out",
    },
    1
  );

  return () => {
    tl.kill();
  };

}, []);

return (

<section
ref={heroRef}
  className="relative h-screen overflow-hidden"
>

<div className="fixed inset-0 overflow-hidden bg-black">

<div className="absolute inset-0">

{
frames.map((frame,i)=>(

<div
key={i}
ref={el=>{imageRefs.current[i]=el}}
className={`absolute overflow-hidden rounded-xl ${frame.className}`}
>

<Image
fill
src={frame.img}
alt=""
className="object-cover"
/>

</div>

))
}

</div>

<div
ref={centerRef}
className="
absolute
left-1/2
top-2/3
-translate-x-1/2
-translate-y-[115%]
overflow-hidden
z-50
text-center
"
>
  <h1 className="text-7xl text-ivory tracking-[0.2em] font-light">
FORREAL FILMS
</h1>
<h4 className="text-2xl text-ivory tracking-[0.2em] font-light mt-3">
  WE BRING CHANGE FOR REAL
</h4>

</div>

</div>

</section>

)
}