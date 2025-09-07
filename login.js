 
    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;

      // Just a fake check for example
      if(user && pass){
        // Store username in sessionStorage
        sessionStorage.setItem("username", user);

        // Redirect to dashboard
        window.location.href = "/trial_project/dashboard.html";
;

      } else {
        alert("Please enter username and password.");
      }
    });
  