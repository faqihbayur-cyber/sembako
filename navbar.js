document.querySelectorAll(".nav-item").forEach(item=>{
  item.addEventListener("click", function(){

    document.querySelectorAll(".nav-item")
      .forEach(n => n.classList.remove("active"));

    this.classList.add("active");

  });
});