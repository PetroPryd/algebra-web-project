$(document).ready(function () {
    $(".slide-down").addClass("show");

    $("#loginForm").on("submit", function (e) {
        e.preventDefault();

        const username = $("#username").val();
        const password = $("#password").val();

        $("#errorMsg").empty();

        $.ajax({
            url: "https://www.fulek.com/data/api/user/login",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({
                username: username,
                password: password
            }),
            success: function (response) {
                if (!response.isSuccess) {
                    $("#errorMsg").html(
                        '<div class="text-danger">Something wrong with your username or password, buddy</div>'
                    );
                    return;
                }
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("username", response.data.username);
                window.location.href = "/html/curriculum.html";
            },
            error: function () {
                $("#errorMsg").html(
                    '<div class="text-danger">Wrong username or password.</div>'
                );
            }
        });
    });
});
