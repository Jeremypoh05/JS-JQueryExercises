// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Create GSAP timeline
const timeline = gsap.timeline({
  defaults: {
    ease: "power1.inOut",
  },
  scrollTrigger: {
    trigger: "#scene",
    start: "top top", // when scene hits top of viewport
    end: "+=1200", // scroll distance
    scrub: true, // 🔥 scroll controls animation progress
    pin: true, // pin the scene
    markers: true, // DEBUG (remove later)
  },
});

 //  3 Moon movement
timeline.to(".moon", {
  y: 160,
  duration: 1.2,
});

  // 4 Moon phase change (cross-fade)

timeline.to(
  ".moon-full",
  {
    opacity: 0,
    duration: 0.6,
  },
  "-=0.4",
);

timeline.to(
  ".moon-crescent",
  {
    opacity: 1,
    duration: 0.6,
  },
  "<",
);

  //5  Clouds movement
timeline.to(
  ".cloud-right",
  {
    x: -420,
    duration: 1.4,
  },
  "-=0.6",
);

timeline.to(
  ".cloud-left",
  {
    x: 420,
    duration: 1.4,
  },
  "<",
);
