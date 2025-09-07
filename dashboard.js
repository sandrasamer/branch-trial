
    // check if logged in
    let user = sessionStorage.getItem("loggedInUser");

    if(!user) {
      alert("You must login first!");
      window.location.href = "login.html";
    } else {
      document.getElementById("welcomeMsg").textContent = "Welcome, " + user + "!";
    }


    document.getElementById("logoutBtn").addEventListener("click", function() {
      sessionStorage.removeItem("loggedInUser");
      window.location.href = "login.html";
    });
