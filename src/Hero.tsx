import { animate } from "motion";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useEffect } from "react";
const colors = ['#13FFAA', '#1E67C6', '#CE84CF', '#DD335C'];
export default function Hero() {
    const color = useMotionValue(colors[0])
    const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%,#020617 50%,${color})`
    const border = useMotionTemplate`1px solid ${color}`
    const boxShadow = useMotionTemplate`0px 4px 2px ${color}`
    useEffect(() => {

        animate(color, colors, {
            ease: 'easeInOut',
            duration: 10,
            repeat: Infinity,
            repeatType: 'mirror'
        });


    }, [])
    return (
        <>
            <motion.section
                style={{
                    backgroundImage
                }}
                className="relative grid min-h-screen place-content-center overflow-hidden bg-gray-950 px-4 py-24 text-gray-200"
            >

                <div className="relative z-10 flex flex-col items-center">
                   
                    <p className="my-6 max-w-xl text-center text-base leading-relaxed font-mono md:text-lg md:leading-relaxed">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae, et,
                        distinctio eum impedit nihil ipsum modi.
                    </p>
                    <motion.button
                        style={{
                            border,
                            boxShadow,
                        }}
                        whileHover={{
                            scale: 1.015,
                        }}
                        whileTap={{
                            scale: 0.98,
                        }}
                        className=" w-fit gap-1.5 rounded-sm bg-gray-950/10 px-4 py-2 text-gray-50 transition-colors hover:bg-gray-950/50"
                    >
                        Start free trial
                    </motion.button>
                </div>

            </motion.section>
        </>
    )
}