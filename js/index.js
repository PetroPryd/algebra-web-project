
$(window).on("scroll", function () {
    $(".fade-in").each(function () {
        let position = $(this).offset().top;
        let scroll = $(window).scrollTop() + $(window).height();

        if (scroll > position) {
            $(this).addClass("show");
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const title = document.getElementById("typingTitle");
    if (!title) return;

    const text = "Algebra University College";
    let index = 0;

    function typeTitle() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(typeTitle, 200);
        }
    }

    typeTitle();
});