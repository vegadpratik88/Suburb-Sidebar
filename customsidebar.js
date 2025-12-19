jQuery(document).ready(function ($) {
    let isSidebarInitialized = !1;
    $(window).on('scroll', function () {
        if (!isSidebarInitialized) {
            initializeSidebar()
        } else {
            handlePageScroll()
            var topPos = $(this).scrollTop();
            if (topPos > 600) {
                $('.sidebar-toggle-button').css("opacity", "1")
            } else {
                $('.sidebar-toggle-button').css("opacity", "0")
            }
        }
    });
    $(document).on("click", "#custom-sidebar ul a", function (event) {
        event.preventDefault();
        let offset = 165;
        let target = $($.attr(this, 'href'));
        $('html, body').animate({
            scrollTop: target.offset().top - offset
        }, 0);
        $(this).parent().siblings().removeClass('active');
        $(this).parent().addClass('active')
    });
    function handlePageScroll() {
        isSidebarInitialized = !0;
        let window_height = $(window).outerHeight();
        $(document).on('click', '.sidebar-close', function () {
            if (!$('.sidebar-toggle-button').length) {
                $("header").after('<button class="sidebar-toggle-button btn-theme">Table of Contents <i class="fa fa-angle-up"></i></button>')
            }
            $(".custom-sidebar").removeClass('sidebar-active')
        });
        $(document).on('click', '.sidebar-toggle-button', function () {
            $(this).remove();
            $(".custom-sidebar").addClass('sidebar-active')
        });
        $('h2').each(function () {
            let offset_top_top = $(this).offset().top;
            let offset_top_btm = $(this).offset().top + $(this).outerHeight();
            let top_break = $(document).scrollTop() + window_height / 4;
            if (top_break > offset_top_top && top_break < offset_top_btm) {
                $('#custom-sidebar ul li').removeClass('active');
                const id = $(this).attr('id');
                $(`#custom-sidebar ul li a[href="#${id}"]`).parent().addClass('active')
            }
        })
    }
    function initializeSidebar() {
        if (isSidebarInitialized) return;
        let output = "";
        let h2Count = 1;
        let scrollPosition = $(window).scrollTop();
        let scrollThreshold = 200;
        if (scrollPosition > scrollThreshold) {
            $("h2").not(".resp-accordion , .woocommerce-loop-category__title").each(function () {
                let h2 = $(this);
                let h2Id = `section-${h2Count}`;
                h2.attr('id', h2Id);
                output += `<li><a href="#${h2Id}">${h2.text().trim()}</a></li>`;
                let h3Count = 1;
                h2.nextUntil("h2").not(".resp-accordion , .woocommerce-loop-category__title").each(function () { });
                h2Count++
            });
            $("header").after('<div class="custom-sidebar" id="custom-sidebar"><div class="table-content"><div class="heading-32">Table of Contents</div><ul></ul><div class="sidebar-close"></div></div></div>');
            $("header").after('<button class="sidebar-toggle-button btn-theme">Table of Contents <i class="fa fa-angle-up"></i></button>');
            $("#custom-sidebar ul").html(output);
            handlePageScroll()
        }
    }
    $(window).trigger('scroll')
})