    
$(function() {
    var $meters = $(".meter > span");
    var $section = $('#third');
    var $queue = $({});
    
    function loadDaBars() {
        $meters.each(function() {
            var $el = $(this);
            var origWidth = $el.width();
            $el.width(0);
            $queue.queue(function(next) {
                $el.animate({width: origWidth}, 600, next);
            });
        });
    }
    $(document).bind('scroll load', function(ev) {
        var scrollOffset = $(document).scrollTop();
        var containerOffset = $section.offset().top - window.innerHeight;
        if (scrollOffset > containerOffset) {
            loadDaBars();
            // unbind event not to load scrolsl again
            $(document).unbind('scroll load'); 
        }
    });
    
});
$(document).ready(function() {
            $('#auto-response').fadeOut(12000);
        });
$(window).scroll(function () {
    var scrollPos = $(window).scrollTop();
    if (scrollPos > 120) {
        $('#sticky_header').addClass('sticky');
    }
    else {
        $('#sticky_header').removeClass('sticky');
    }
});