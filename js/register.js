$(document).ready(function () {
    $(".slide-down").addClass("show");

    $("#registerForm").on("submit", function (e) {
    e.preventDefault();

    const username = $("#username").val();
    const password = $("#password").val();
    const confirm = $("#confirm").val();

    if (password !== confirm) {
        $("#message").html(
            '<div class="text-danger">Passwords do not match.</div>'
        );
        return;
    }

    $.ajax({
        url: "https://www.fulek.com/data/api/user/register",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({
            username: username,
            password: password
        }),
        success: function () {
            $("#message").html(
                '<div class="text-success">Registration successful. Redirecting...</div>'
            );
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        },
        error: function () {
            $("#message").html(
                '<div class="text-danger">Registration failed. Username may already exist.</div>'
            );
        }
    });
});
});
