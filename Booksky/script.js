var addbutton = document.getElementById("addbutton");
var bookpage = document.querySelector(".bookpage");
var overlay = document.querySelector(".overlay");

addbutton.addEventListener("click", function () {
  bookpage.style.display = "block";
  overlay.style.display = "block";
})

var cancel = document.getElementById("cancel");
var add = document.getElementById("add");
cancel.addEventListener("click", function (event) {
  event.preventDefault();
  bookpage.style.display = "none";
  overlay.style.display = "none";
})

var bookname = document.getElementById("bookname");
var authorname = document.getElementById("authorname");
var text = document.getElementById("text");
var container = document.querySelector(".container");

add.addEventListener("click", function (event) {
  event.preventDefault();
  var div = document.createElement("div");
  div.setAttribute("class", "bookcontainer");
  div.innerHTML = `<h2>${bookname.value}</h2>
      <h5>${authorname.value}</h5>
      <p>${text.value}</p>
      <button onclick="fun(event)">remove</button>`
  container.append(div);
  bookpage.style.display = "none";
  overlay.style.display = "none";
  bookname.value = "";
  authorname.value = "";
  text.value = "";
})
function fun(event) {
  event.target.parentElement.remove();
}
