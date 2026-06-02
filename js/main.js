// Navigation hover animation

$("nav a").hover(
    function(){
        $(this).animate({paddingLeft: "10px"}, 200);
    },
    function(){
        $(this).animate({paddingLeft: "0px"}, 200);
    }
);