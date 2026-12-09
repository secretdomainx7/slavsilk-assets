(function($){ //create closure so we can safely use $ as alias for jQuery

    $(document).ready(function(){

        "use strict";

        /*-----------------------------------------------------------------------------------*/
        /*  Video Content
        /*-----------------------------------------------------------------------------------*/
        var $firstVideo = $('.entry-content iframe').eq(0).addClass('first-video');
        var videoHeight = $firstVideo.height();
        $('article.has-embed').css('padding-top', videoHeight + 20);

        $(window).on('resize', function() {
            var videoHeightR = $firstVideo.height();
            $('article.has-embed').css('padding-top', videoHeightR + 20);
        });

        /*-----------------------------------------------------------------------------------*/
        /*  Back to Top
        /*-----------------------------------------------------------------------------------*/
        // hide #back-top first
        // Back to Top
        var $backTop = $("#back-top").hide();

        $(window).on('scroll', function() {
            $backTop.toggle($(this).scrollTop() > 100);
        });

        $backTop.find('a').on('click', function() {
            $('html, body').animate({ scrollTop: 0 }, 400);
            return false;
        });

    });

})(jQuery);
