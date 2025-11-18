$(window).on("scroll", function() {
  var s = $(window).scrollTop();

  $(".layer-sky").css("top", -(s * 0.1) + "px");
  $(".layer-far").css("top", -(s * 0.3) + "px");
  $(".layer-mid").css("top", -(s * 0.5) + "px");
  $(".layer-near").css("top", -(s * 0.7) + "px");

  $(".object1").css("top", 300 - s * 0.4 + "px");
  $(".object2").css("top", 600 - s * 0.3 + "px");
});
