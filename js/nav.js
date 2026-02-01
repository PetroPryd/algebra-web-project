$(document).ready(function () {
    const checktoken = localStorage.getItem("token");
    console.log(checktoken);
    if (!checktoken) {
        $("#curriculumNav").hide();
        $("#userNav").hide();
        $("#logoutBtn").hide();
    }

    if (checktoken) {
        $("#loginBtn").hide();
    }

    const username = localStorage.getItem("username");
    $("#usernameid").text(username);

    $("#logoutBtn").on("click", function () {
        localStorage.removeItem("token");
        window.location.href = "/html/login.html";
    });

});