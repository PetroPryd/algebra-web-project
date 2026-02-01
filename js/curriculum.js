$(document).ready(function () {
    const token = localStorage.getItem("token");
    let allCourses = [];
    let selectedCourses = [];

    if (!token) {
        alert("You are not logged in.");
        window.location.href = "/html/login.html";
    }

    $.ajax({
        url: "https://www.fulek.com/data/api/supit/curriculum-list/en",
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        },
        success: function (response) {
            console.log(response.data[0]);
            allCourses = response.data;
            initAutocomplete();
        },
        error: function (xhr) {
            console.error("Status:", xhr.status);
            console.error("Response:", xhr.responseText);
            alert("Failed to load courses.");
        }
    });


    function initAutocomplete() {
        $("#courseSearch").autocomplete({
            minLength: 1,
            source: allCourses.map(c => ({
                label: c.course,
                value: c.id
            })),
            select: function (event, ui) {
                getCourse(ui.item.value);
                //console.log("initauto: " + ui.item.value);
                $(this).val("");
                return false;
            }
        });
        //console.log("course 0: " + allCourses[0].course);
    }

    function getCourse(id) {
        if (selectedCourses.find(c => c.id === id)) return;

        $.ajax({
            url: "https://www.fulek.com/data/api/supit/get-curriculum/" + id,
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            },
            success: function (response) {
                const course = response.data;

                const courseEn = {
                    id: course.id,
                    course: course.kolegij,
                    ects: course.ects,
                    hours: course.sati,
                    lectures: course.predavanja,
                    exercises: course.vjezbe,
                    type: course.tip,
                    semester: course.semestar
                };

                console.log("getCourse course:", courseEn);

                selectedCourses.push(courseEn);
                addRow(courseEn);
                updateTotals();
            },
            error: function () {
                alert("Failed to load course details.");
            }
        });
    }


    function addRow(course) {
        $("#courseTable").append(`
            <tr data-id="${course.id}">
                <td>${course.course}</td>
                <td>${course.ects}</td>
                <td>${course.hours}</td>
                <td>${course.lectures}</td>
                <td>${course.exercises}</td>
                <td>${course.type}</td>
                <td>${course.semester}</td>
                <td>
                    <button class="btn btn-danger btn-sm remove-btn">X</button>
                </td>
            </tr>
        `);
        // console.log("add row: ");
        // console.log(course.course);
        // console.log(course.kolegij);
    }

    $("#courseTable").on("click", ".remove-btn", function () {
        const row = $(this).closest("tr");
        const id = parseInt(row.data("id"));

        selectedCourses = selectedCourses.filter(c => c.id !== id);
        row.remove();
        updateTotals();
    });

    function updateTotals() {
        let ects = 0, hours = 0, lectures = 0, exercises = 0;

        selectedCourses.forEach(c => {
            ects += c.ects;
            hours += c.hours;
            lectures += c.lectures;
            exercises += c.exercises;
        });

        $("#totalEcts").text(ects);
        $("#totalHours").text(hours);
        $("#totalLectures").text(lectures);
        $("#totalExercises").text(exercises);
    }
});