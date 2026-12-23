const params = new URLSearchParams(window.location.search);
const name = params.get("name");

// INTENTIONALLY VULNERABLE: DOM-based XSS
document.getElementById("welcome").innerHTML =
    "Welcome " + name;
