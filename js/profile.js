$(document).ready(function(){

    const user = JSON.parse(localStorage.getItem("user"));

    if(user){

        $("#profileName").text(user.fullName);
        $("#profileStudent").text(user.studentNumber);
        $("#profileCampus").text(user.campus);
        $("#profileEmail").text(user.email);
        $("#profileInterests").text(user.interests);
        $("#profileBio").text(user.bio);
    }

    // Slide toggle effect

    $("#toggleProfile").click(function(){
        $("#profileDetails").slideToggle();
    });

});