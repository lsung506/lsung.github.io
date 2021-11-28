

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
        $(".wrap,body").toggleClass("action")
      });

      $(".mainContent .mainBottom ul li").hover(function(){
        $(this).find("i").stop().animate({
          left: "0",
          opacity: 1
        }, 800)
      }, function() {
        $(this).find("i").stop().animate({
          left: "-20%",
          opacity: 0
        }, 800)
      });
			window.onload = function () {
        var elm = ".mainContentBox";
        $(elm).each(function (index) {
            $(this).on("mousewheel DOMMouseScroll", function (e) {
                e.preventDefault();
                var delta = 0;
                if (!event) event = window.event;
                if (event.wheelDelta) {
                    delta = event.wheelDelta / 120;
                    if (window.opera) delta = -delta;
                } 
                else if (event.detail)
                    delta = -event.detail / 3;
                var moveTop = $(window).scrollTop();
                var elmSelecter = $(elm).eq(index);

                var boxArr = [];
                $(".mainContentBox").each(function () {
                    boxArr.push($(this).offset().top);
                });

                if (delta < 0) {
                    for (var i = 0; i < boxArr.length; i++) {
                        if (boxArr[i] > moveTop + 1) {
                            moveTop = boxArr[i];
                            i = boxArr.length;
                        }
                    }
                } else if (delta > 0) {
                    for (var i = boxArr.length - 1; i >= 0; i--) {
                        if (boxArr[i] < moveTop - 1) {
                            moveTop = boxArr[i];
                            i = -1;
                        }
                    }
                }

                $("html,body").stop().animate({
                    scrollTop: moveTop + 'px'
                }, {
                    duration: 800, complete: function () {
                    }
                });
      
              var div_top = $('.mainBottom').offset().top;
                 if (div_top = moveTop){
                $(".mainBottom").addClass("active");
              } else if (moveTop == 0) {
                setTimeout(function() {
                  //$(".mainBottom").removeClass("active");
                },1000)

              }	
            });
        });
    }	  	/*
    setTimeout(function(){
      $('html, body').scrollTop(0);
    }, 100);*/
    

    $(".select").each(function(i) {
      $(this).find(".s_default").click(function(e) {
        e.preventDefault();
        $(".select:not(:eq(" + i + "))").removeClass("show");
        $(this).parent().toggleClass("show");
      })
    });
    $(".select li a").click(function(e) {
      e.preventDefault();
      $(this).parents(".select").removeClass("show").find(".s_default").text($(this).text());
      if($(this).hasClass("kr")){
        $(this).parents(".select").find(".s_default").addClass("kr").removeClass("eng");
      } else {
        $(this).parents(".select").find(".s_default").addClass("eng").removeClass("kr");
      }
      
    })
    $(".select").keydown(function(event) {
     if (event.keyCode == 27) {
        //ESC
        $(this).removeClass("show");
      }
    })
});
