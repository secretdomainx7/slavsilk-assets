jQuery(document).ready(function($) {
    $(document).on('click', '.light-like-btn', function(e) {
        e.preventDefault();
        var $btn = $(this);
        if ($btn.hasClass('loading')) return;

        var postId = $btn.data('post-id');
        var isLiked = $btn.hasClass('is-liked');
        var actionType = isLiked ? 'unlike' : 'like';

        $btn.addClass('loading');

        $.ajax({
            url: lightLikeAjax.ajaxurl, // 透過在地化帶入
            type: 'POST',
            data: {
                action: 'light_like_action',
                post_id: postId,
                action_type: actionType
            },
            success: function(response) {
                $btn.removeClass('loading');
                if (response.success) {
                    $btn.find('.like-count').text(response.data.likes);
                    if (response.data.liked) {
                        $btn.addClass('is-liked');
                        $btn.find('.material-icons').text('favorite');
                    } else {
                        $btn.removeClass('is-liked');
                        $btn.find('.material-icons').text('favorite_border');
                    }
                } else {
                    if (response.data && response.data.message) {
                        alert(response.data.message);
                    }
                }
            },
            error: function(xhr, status, error) {
                $btn.removeClass('loading');
                console.error('AJAX Error:', error);
            }
        });
    });
});