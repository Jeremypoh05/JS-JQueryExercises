$(document).ready(function () {
  // Increase quantity
  $("#plus").on("click", function () {
    let currentVal = parseInt($("#quantity").val());
    $("#quantity").val(currentVal + 1);
  });

  // Decrease quantity (Minimum 0)
  $("#minus").on("click", function () {
    let currentVal = parseInt($("#quantity").val());
    if (currentVal > 0) {
      $("#quantity").val(currentVal - 1);
    }
  });

  // Add to cart button
  $("#btn-add").on("click", function () {
    let x = $("#quantity").val();
    // Requirement: Show "x items added to cart"
    $("#cart-result").text(x + " items added to cart");
  });

  // Buy button
  $("#btn-buy").on("click", function () {
    let x = $("#quantity").val();
    // Requirement: Show "Bought x items"
    $("#bought-result").text("Bought " + x + " items");
  });
});
