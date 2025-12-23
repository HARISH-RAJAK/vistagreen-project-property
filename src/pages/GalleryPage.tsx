"use client"

import {
    motion,
    MotionValue,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion"
import { useRef } from "react"
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const allGalleryImages = [
  { src: '/propertyImg/club.png', alt: 'Luxury Clubhouse' },
  { src: '/propertyImg/swimming.png', alt: 'Swimming Pool' },
  { src: '/propertyImg/gym.png', alt: 'Open-Air Gym' },
  { src: '/propertyImg/basketball.png', alt: 'Basketball Court' },
  { src: '/propertyImg/kidsplay.png', alt: 'Kids Play Area' },
  {src: '/propertyImg/tennis.png' , alt : 'tennis zone'},
  { src: '/propertyImg/temple.png', alt: 'Temple' },
  { src: '/propertyImg/petgarden.png', alt: 'Pet Garden' },
  { src: '/propertyImg/yogaarea.png', alt: 'Yoga & Meditation Area' },
];


function useParallax(value: MotionValue<number>, distance: number) {
    return useTransform(value, [0, 1], [-distance, distance])
}

function Image({ image }: { image: { src: string; alt: string } }) {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
    const y = useParallax(scrollYProgress, 200)

    return (
        <section 
            ref={ref} 
            className="img-container" 
            style={{ backgroundImage: `url(${image.src})` }}
        >
            <motion.h2 style={{ y }}>{image.alt}</motion.h2>
        </section>
    )
}

export default function GalleryPage() {
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    return (
        <div id="example">
             <Link to="/" className="back-button">
                <ArrowLeft size={20} />
                <span>Back to Home</span>
            </Link>
            {allGalleryImages.map((image, index) => (
                <Image key={index} image={image} />
            ))}
            <motion.div className="progress" style={{ scaleX }} />
            <StyleSheet />
        </div>
    )
}

function StyleSheet() {
    return (
        <style>{`
        html {
            scroll-snap-type: y mandatory;
        }

        #example {
            background-color: #1a1a1a;
        }
        
        .back-button {
            position: fixed;
            top: 40px;
            left: 40px;
            z-index: 100;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 24px;
            background-color: rgba(255, 255, 255, 0.1);
            color: #fff;
            text-decoration: none;
            border-radius: 50px;
            font-family: sans-serif;
            font-weight: 600;
            transition: all 0.3s ease;
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .back-button:hover {
            background-color: rgba(255, 255, 255, 0.2);
            transform: scale(1.05);
        }

        .img-container {
            height: 100vh;
            width: 100%;
            scroll-snap-align: start;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            background-size: cover;
            background-position: center;
        }
        
        .img-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.4);
        }

        .img-container h2 {
            color: #fff;
            margin: 0;
            font-family: "serif";
            font-size: 5rem;
            font-weight: 700;
            letter-spacing: -2px;
            line-height: 1.2;
            position: relative;
            z-index: 1;
            text-align: center;
            text-shadow: 0 4px 15px rgba(0,0,0,0.5);
        }
        
        @media (max-width: 768px) {
             .back-button {
                top: 20px;
                left: 20px;
                padding: 10px 18px;
                font-size: 14px;
            }
            .img-container h2 {
                font-size: 3.5rem;
            }
        }

        @media (max-width: 500px) {
            .back-button span {
                 display: none;
            }
             .back-button {
                padding: 10px;
            }
            .img-container h2 {
                font-size: 2.5rem;
                padding: 0 20px;
            }
        }

        .progress {
            position: fixed;
            left: 0;
            right: 0;
            height: 5px;
            background: #fff;
            bottom: 0px;
            transform-origin: 0%;
        }
    `}</style>
    )
}