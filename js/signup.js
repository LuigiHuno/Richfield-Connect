$(document).ready(function(){

    // LIVE PROFILE PREVIEW

    $("#fullName").on("keyup", function(){
        $("#previewName").text($(this).val());
    });

    $("#bio").on("keyup", function(){
        $("#previewBio").text($(this).val());
    });

    $("#interests").on("keyup", function(){

        let interests = $(this).val().split(",");

        $("#previewInterests").html("");

        interests.forEach(function(item){

            $("#previewInterests").append(
                `<span class="tag">${item.trim()}</span>`
            );

        });

    });

    // FORM SUBMISSION

    $("#signupForm").submit(function(event){

        event.preventDefault();

        let valid = true;

        // GET VALUES

        const fullName = $("#fullName").val().trim();
        const studentNumber = $("#studentNumber").val().trim();
        const campus = $("#campus").val().trim();
        const email = $("#email").val().trim();
        const password = $("#password").val();
        const confirmPassword = $("#confirmPassword").val();
        const interests = $("#interests").val();
        const bio = $("#bio").val();

        // CLEAR ERRORS

        $(".error").text("");
        $("input, textarea").removeClass("invalid");

        // NAME VALIDATION

        if(fullName === ""){
            valid = false;
            $("#nameError").text("Full name is required");
            $("#fullName").addClass("invalid");
        }

        // STUDENT NUMBER VALIDATION

        if(studentNumber === "" || isNaN(studentNumber)){
            valid = false;
            $("#studentError").text("Student number must be numeric");
            $("#studentNumber").addClass("invalid");
        }

        // CAMPUS VALIDATION

        if(campus === ""){
            valid = false;
            $("#campusError").text("Campus is required");
            $("#campus").addClass("invalid");
        }

        // EMAIL VALIDATION

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(!email.match(emailPattern)){
            valid = false;
            $("#emailError").text("Enter a valid email");
            $("#email").addClass("invalid");
        }

        // PASSWORD VALIDATION

        if(password.length < 8){
            valid = false;
            $("#passwordError").text("Password must be at least 8 characters");
            $("#password").addClass("invalid");
        }

        // CONFIRM PASSWORD VALIDATION

        if(password !== confirmPassword){
            valid = false;
            $("#confirmError").text("Passwords do not match");
            $("#confirmPassword").addClass("invalid");
        }

        // BIO VALIDATION

        if(bio === ""){
            valid = false;
            $("#bioError").text("Bio is required");
            $("#bio").addClass("invalid");
        }

        // SAVE DATA

        if(valid){

            const user = {
                fullName,
                studentNumber,
                campus,
                email,
                interests,
                bio
            };

            localStorage.setItem("user", JSON.stringify(user));

            window.location.href = "profile.html";
        }

    });

});