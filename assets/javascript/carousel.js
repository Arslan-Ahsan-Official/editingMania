       $('.owl-carousel').owlCarousel({
  autoplay: true,
  center: true,
  loop: true,
  nav: false,
  items:4,
  autoplayHoverPause:true,
  autoplayTimeout:1000,
  responsive : {
    // breakpoint from 0 up
    0 : {
        items:1
        
    },
    // breakpoint from 768 up
      480 : {
        items:3
    },
    768 : {
        items:4
    }
}
});