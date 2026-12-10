$(function () {
  // Update the footer year automatically.
  $("#year").text(new Date().getFullYear());

  // Smooth-scroll to sections and close the mobile menu after selection.
  $(".nav-link, .navbar-brand, .nav-cta").on("click", function () {
    const target = $(this).attr("href");
    if (target && target.startsWith("#") && $(target).length) {
      $("html, body").animate({ scrollTop: $(target).offset().top - 75 }, 550);
    }
    $(".navbar-collapse").collapse("hide");
  });

  // Highlight the navigation link for the section currently in view.
  const sections = $("main section[id]");
  $(window).on("scroll", function () {
    const position = $(window).scrollTop() + 140;
    sections.each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      if (position >= top && position < bottom) {
        const id = $(this).attr("id");
        $(".nav-link").removeClass("active");
        $('.nav-link[href="#' + id + '"]').addClass("active");
      }
    });

    $("#backToTop").toggleClass("show", $(window).scrollTop() > 450);
    $(".site-nav").toggleClass("nav-scrolled", $(window).scrollTop() > 30);
  });

  $("#backToTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 550);
  });
});
