$(document).ready(function () {
  // 2a. Show overlay (b) first, then popup (d)
  $("#trigger-btn").on("click", function () {
    // First show the overlay and fade it in
    $("#overlay")
      .css({
        "display": "flex",
        "opacity": 0
      })
      .animate({opacity: 1}, 500, function() {
        // After overlay fades in completely, show the popup
        $("#popup-box").show();
      });
  });
  // 2b. Hide popup (d) first, then overlay (b)
  $("#close-x").on("click", function (e) {
    e.stopPropagation();
    // Hide popup instantly (0ms)
    $("#popup-box").hide(0, function () {
      // Then fade out the overlay over 2 seconds
      $("#overlay").fadeOut(500);
    });
  });

  // 2c. Click overlay 
  $("#overlay").on("click", function () {
    $("#popup-box").hide(0, function () {
      $("#overlay").fadeOut(500);
    });
  });

  $("#popup-box").on("click", function (e) {
    e.stopPropagation();
  });
});
