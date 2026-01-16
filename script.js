function showMessage() {
    document.getElementById("message").innerHTML =
        "Email us at: info@mysmallbusiness.com";
}

function toggleMenu() {
  var nav = document.getElementById("leftSideNav);
  if (nav.style.display === "block") {
   nav.style.display = "none";
 } else {
   nav.style.display = "block";
 }
}