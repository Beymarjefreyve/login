 document.getElementById("formulario").addEventListener("submit", function(e) {
      e.preventDefault(); // Evita que recargue la página

      var user = document.getElementById("email").value;
      var pass = document.getElementById("password").value;

      if (user === "admin@gmail.com" && pass === "1234") {
        window.location.href = "main.html"; 
      } else {
        alert("No eres admin bro :(");
        window.location.href = "index.html";
      }
    });