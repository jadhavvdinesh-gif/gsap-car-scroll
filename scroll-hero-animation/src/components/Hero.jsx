import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImg from "../assets/car.png";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const trailRef = useRef(null);
  const valueRef = useRef(null);

useEffect(() => {
  const letters = gsap.utils.toArray(".value-letter");

  const roadWidth = window.innerWidth;
  const carWidth = carRef.current.offsetWidth;
  const endX = roadWidth - carWidth;

  let targetProgress = 0;  // where user wants to go
  let currentProgress = 0; // animated smooth value

  /* Master timeline */
  const tl = gsap.timeline({ paused: true });

  tl.to(carRef.current, {
    x: endX,
    ease: "none",
    duration: 1,
    onUpdate: () => {
      const carX =
        gsap.getProperty(carRef.current, "x") + carWidth / 2;

      letters.forEach((letter) => {
        const letterX = letter.offsetLeft;
        letter.style.opacity = carX >= letterX ? 1 : 0;
      });

      gsap.set(trailRef.current, { width: carX });
    },
  });

  tl.to("#box1", { opacity: 1, y: -40 }, 0.2);
  tl.to("#box2", { opacity: 1, y: -40 }, 0.4);
  tl.to("#box3", { opacity: 1, y: -40 }, 0.6);
  tl.to("#box4", { opacity: 1, y: -40 }, 0.8);

  /* Wheel Input (ONLY updates target) */
  const onWheel = (e) => {
    e.preventDefault();

    targetProgress += e.deltaY * 0.0006;
    targetProgress = gsap.utils.clamp(0, 1, targetProgress);
  };

  window.addEventListener("wheel", onWheel, { passive: false });

  /* Smooth animation loop (this is the magic) */
  const smooth = () => {
    // LERP — controls smoothness (lower = smoother)
    currentProgress += (targetProgress - currentProgress) * 0.08;

    tl.progress(currentProgress);

    requestAnimationFrame(smooth);
  };

  smooth();

  return () => window.removeEventListener("wheel", onWheel);
}, []);
  return (
    <div className="section" ref={sectionRef}>
      <div className="track">
        <div className="road">
          <img src={carImg} alt="car" className="car" ref={carRef} />
          <div className="trail" ref={trailRef}></div>

          <div className="value-add" ref={valueRef}>
            {"WELCOME ITZFIZZ".split("").map((letter, i) => (
              <span key={i} className="value-letter">
                {letter}
              </span>
            ))}
          </div>
        </div>

        <div className="text-box" id="box1" style={{ top: "5%", right: "30%" }}>
          <span className="num-box">58%</span> Increase in pick up point use
        </div>

        <div className="text-box" id="box2" style={{ bottom: "5%", right: "35%" }}>
          <span className="num-box">23%</span> Decreased in customer phone calls
        </div>

        <div className="text-box" id="box3" style={{ top: "5%", right: "10%" }}>
          <span className="num-box">27%</span> Increase in pick up point use
        </div>

        <div className="text-box" id="box4" style={{ bottom: "5%", right: "12.5%" }}>
          <span className="num-box">40%</span> Decreased in customer phone calls
        </div>
      </div>
    </div>
  );
}