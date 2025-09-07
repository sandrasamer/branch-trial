

    document.getElementById("addBtn").addEventListener("click", function() {
      let input = document.getElementById("itemInput");
      let newItemText = input.value.trim();

      if(newItemText !== "") {
        let newItem = document.createElement("li");
        newItem.innerText = newItemText;
        document.getElementById("todo").appendChild(newItem);

        input.value = ""; 
        input.focus();
      }
    });

    document.getElementById("darkBtn").addEventListener("click", function() {
      document.body.classList.toggle("dark");
    });
  