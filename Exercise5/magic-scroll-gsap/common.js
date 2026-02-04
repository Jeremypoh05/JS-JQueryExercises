$(document).ready(function () {
  const controller = new ScrollMagic.Controller();

  // GSAP timeline with defaults (BEST PRACTICE)
  const timeline = gsap.timeline({
    defaults: {
      ease: "power1.inOut",
    },
  });

  //1. Moon moves down smoothly
  timeline.to(".moon", {
    y: 130, //
    duration: 1.2,
  });

 //2. Moon phase transition (soft cross-fade)
  timeline.to(
    ".moon-full",
    {
      opacity: 0,
      duration: 0.6,
    },
    "-=0.4",
  ); // slight overlap, not instant

  timeline.to(
    ".moon-crescent",
    {
      opacity: 1,
      duration: 0.6,
    },
    "<",
  );

  //3 Clouds move AFTER moon starts (not same frame)

  // Right cloud → left
  timeline.to(
    ".cloud-right",
    {
      x: -420, // reduced distance
      duration: 1.4,
    },
    "-=0.6",
  );

  // Left cloud → right
  timeline.to(
    ".cloud-left",
    {
      x: 420, // reduced distance
      duration: 1.4,
    },
    "<",
  );

  //4 ScrollMagic Scene
  new ScrollMagic.Scene({
    triggerElement: "#scene",
    triggerHook: 0,
    duration: 1200, // longer scroll = smoother feel
  })
    .setPin("#scene")
    .setTween(timeline)
    .addIndicators({
      name: "Moon Animation",
      colorStart: "yellow",
      colorEnd: "red",
      colorTrigger: "blue",
    })
    .addTo(controller);
});
