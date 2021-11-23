

$(function(){

    $('.menu').click(function() {
        var overlay_navigation = $('.menuBox'),
        nav_item_1 = $('.header .nav .menuBox li');  
      
        overlay_navigation.toggleClass('overlay-active');
        if (overlay_navigation.hasClass('overlay-active')) {
      
          overlay_navigation.removeClass('overlay-slide-up').addClass('overlay-slide-down')
          nav_item_1.removeClass('reverse').addClass('action');
        } else {
          overlay_navigation.removeClass('overlay-slide-down').addClass('overlay-slide-up')
          nav_item_1.removeClass('action').addClass('reverse');
        }
      });
});
