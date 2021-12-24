

$(function(){
    $(window).on('resize',function(){
        windowWidth = $(window).width();
        subNav();
        listH();
        channelList();
    });

    $(document).ready(function() {
        $("nav").removeAttr("style");   
        $(".mainContent div.mvPopup ul li.close").prev().addClass("last")
        scroll();
    });

    
    function scroll(){
        if($("div").hasClass("scroll")){
            $(".scroll").mCustomScrollbar();
        };        
    }
    
    

    var windowWidth = $(window).width();
    var mySwiper = undefined;
    function subNav(){
        if($("div").hasClass("subNav")){
            if(windowWidth < 1023 && mySwiper == undefined){
                mySwiper = new Swiper ('.subNav', { 
                    pagination: '.swiper-pagination',
                    slidesPerView: 'auto',
                    paginationClickable: true,
                    spaceBetween: 0,
                    freeMode: true,
                    pagination: false
                });
            } else if (windowWidth >= 1024 && mySwiper != undefined){
                mySwiper.destroy();
                mySwiper = undefined;
            }
        };
    }
    subNav();
    
    var channelListSwiper = undefined;
    function channelList(){
        if($("div").hasClass("channelList")){
            if(windowWidth < 769 && channelListSwiper == undefined){
                channelListSwiper = new Swiper ('.channelList', { 
                    pagination: '.swiper-pagination',
                    slidesPerView: 'auto',
                    paginationClickable: true,
                    spaceBetween: 0,
                    freeMode: true,
                    pagination: false
                });
            } else if (windowWidth >= 768 && channelListSwiper != undefined){
                channelListSwiper.destroy();
                channelListSwiper = undefined;
                $(".channelListBox").removeAttr("style");
            }
        };
    }
    channelList();


    $(document.body).on('click', '.subBn .snsLink', function(){
        $(".subBn").addClass("action");
    }).on('click', '.albumTop .right ul.tracklistBox li.listItem .btnMvlist', function(){
        $(this).parents(".listItem").toggleClass("action");
    }).on('click', '.noticeContent dd .noticeTop', function(){
        $(this).parent().children("div.noticeBox").slideToggle();
    }).on('click', '.hover_effect .btnClose', function(){
        $(".hover_effect").removeClass("action")
    }).on('click', '.navBtn, header .btnClose', function(){
        $("nav").toggleClass("action").removeAttr("style");
    }).on('click', '.hover_effect .cardBg img', function(){
        $(this).parents(".hover_effect").addClass("action")
    }).hover(function() {
    }, function() {
        $(this).removeClass("action")
    }).on('click', '.mainContent div.sns ul li a.youtube', function(){
        if($(this).parent().parent("ul").next().hasClass("mvPopup")){
            $(".swiper-slide-active, .mainContent").addClass("action");      
            $('.swiper-wrapper').on('scroll touchmove mousewheel', function(event) {
                event.preventDefault();
                event.stopPropagation();
                return false;
              });      
        }     
    }).on('click', '.mainContent div.mvPopup ul li a.btnClose' ,function(){
        $(".swiper-slide, .mainContent").removeClass("action");
        $('.swiper-wrapper').off('scroll touchmove mousewheel');
    })

    function listH(){
        var mainMv = $(".mainMv").height();
        $(".subMv").height(mainMv);
        if(windowWidth < 1025){
            $(".subMv").removeAttr("style");
        } else if (windowWidth > 1024){
            var mainMv = $(".mainMv").height();
            $(".subMv").height(mainMv);
        }
    }
    listH();

    var $sportAll = $('#all');
    $sportAll.change(function () {
        var $this = $(this);
        var checked = $this.prop('checked');
        $("input[name='checkboxList']").prop('checked', checked);

    });

    var boxes = $("input[name='checkboxList']");
    boxes.change(function () {
        var boxLength = boxes.length;
        var checkedLength = $("input[name='checkboxList']:checked").length;
        var selectAll = (boxLength == checkedLength);

        $sportAll.prop('checked', selectAll);
    });

    

});
