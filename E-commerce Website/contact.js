function clicksubmit() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var msg = document.getElementById("msg").value;

    
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        alert("Please enter your name");
        document.getElementById("name").focus();
        return false;
    }

    if (email === "") {
        alert("Please enter your email");
        document.getElementById("email").focus();
        return false;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address (e.g., example@gmail.com)");
        document.getElementById("email").focus();
        return false;
    }

    if (msg === "") {
        alert("Please enter your message");
        document.getElementById("msg").focus();
        return false;
    }

    alert("Successfully submitted");
    return true; 
}
