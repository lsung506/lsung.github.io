$(function(){
     
    $("header .nav .depth1").hover(function(){
        if(!$(".hamNav").hasClass("on")){
            $(this).addClass("action");
            $("header").addClass("action");
        }
    }, function() {
        if($(".hamNav").hasClass("on")){
            $("header").addClass("action");
        } else {
            $(this).removeClass("action");
            $("header").removeClass("action");
        }
    });   
    /*
    $(".main #content .contentNav ul li").click(function(){
            $(".main #content .contentNav ul li").removeClass("open");
            $(this).addClass("open");
            $(".main #content .contentNav ul li span").removeClass("action");
            $(this).find("span").addClass("action");
                        
            $(".main #content .contentNav").addClass("action");        
            
            
            var id_check = $(this).attr("id");
            $("#contentBg").removeClass();
            $("#contentBg").addClass(id_check);

            $(this).stop().animate({
                width: "570"
            }, 500)
                $("span.action").stop().animate({
                    left: "0",
                    display: "block",
                    opacity: 1
                }, 800)
                    $(".open .btnBox").stop().animate({
                        left: "30",
                        display: "block",
                        opacity: 1
                    }, 1000);
            
            $(".main #content .contentNav ul li").not($(this)).stop().animate({
                width:"190"
            }, 500);  
            $(".main #content .contentNav ul li span").not($("span.action")).stop().animate({
                left: "-20%",
                display: "none",
                opacity: 0
            }, 0);
            $(".main #content .contentNav ul li").not($(this)).find(".btnBox").stop().animate({
                left: "-10%",
                display: "none",
                opacity: 0
            }, 0);
            
            
    });*/

    $(".main #content .contentNav ul li").hover(function(){
        $(this).addClass("open");
        $(".main #content .contentNav").addClass("action");    
        $(".main #content .contentNav ul li span").removeClass("action") 
        $(this).find("span").addClass("action");   
        $(".main #content .contentNav ul li").not($(this)).stop().animate({
            width:"190"
        });        
        $(this).stop().animate({
            width: "570"
        });

            $("span.action").stop().animate({
                left: "30",
                opacity: 1
            }, 800)
                $(".open .btnBox").stop().animate({
                    left: "30",
                    opacity: 1
                }, 1000);
        var id_check = $(this).attr("id");
            $("#contentBg").removeClass();
            $("#contentBg").addClass(id_check);
    }, function() {
        
        $("#contentBg").removeClass();        
        $("#contentBg").addClass("mcon");
        $(".main #content .contentNav ul li span").removeClass("action") 

        $(this).removeClass("open"); 
        if(!$(".main #content .contentNav ul li").hasClass("open")){
            $(".main #content .contentNav").removeClass("action");
           
            $(".main #content .contentNav ul li:nth-child(3),.main #content .contentNav ul li:nth-child(4)").stop().animate({
              width: "190"
            },500);
            $(".main #content .contentNav ul li:nth-child(1),.main #content .contentNav ul li:nth-child(2)").stop().animate({
                width: "380"
              },500);

            $(".main #content .contentNav ul li span").not($("span.action")).stop().animate({
                left: "-20%",
                opacity: 0
            }, 0);
            $(".main #content .contentNav ul li").not($(this)).find(".btnBox").stop().animate({
                left: "-10%",
                opacity: 0
            }, 0);
        }
    });  
     

    $(".hamNav").on({"click" : function(e){
		$(".allMenu").slideToggle();
		$(this).toggleClass("on");
        if($(".hamNav").hasClass("on")){
            $("header").addClass("action");
            $(".allMenu").slideDown("slow")
        } else if($(".allMenu").is(":visible")) {
            $(".allMenu").slideUp("slow", function(){
                $("header").removeClass("action");

             });
            }
    	}
	});

    $(".tab button").on({
		"click" : function(){
			$(".tab>li").removeClass();
			$(this).parent().parent().parent().addClass("on");
		}
	});
    
});
