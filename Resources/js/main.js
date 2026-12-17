const VALID_USERNAME = "admin";
const VALID_PASSWORD = "mobiwash123";
const SIDEBAR_CLOSED = "50px";
const SIDEBAR_OPEN = "272px";

const loginForm = document.querySelector("#login-form");
const modal = document.querySelector(".modal");
const toggleButton = document.querySelector(".btn-toggle-nav");
const sidebar = document.querySelector(".nav-sidebar");
const sidebarList = document.querySelector(".nav-sidebar ul");

let sidebarIsOpen = false;

function showModal() {
  modal.style.display = "block";
}

function hideModal() {
  modal.style.display = "none";
}

function dismissModal() {
  hideModal();

  document.querySelector("#pwd").value = "";
  document.querySelector("#uname").focus();
}

function checkCredentials(username, password) {
  return username === VALID_USERNAME && password === VALID_PASSWORD;
}

function validateLogin() {
  const username = document.querySelector("#uname").value.trim();
  const password = document.querySelector("#pwd").value;

  if (checkCredentials(username, password)) {
    window.location.href = "index.html";
  } else {
    showModal();
  }
}

function toggleNav() {
  sidebarIsOpen = !sidebarIsOpen;

  if (sidebarIsOpen) {
    sidebar.style.width = SIDEBAR_OPEN;
    toggleButton.style.transform = "rotate(90deg)";
    sidebarList.style.visibility = "visible";
    sidebarList.style.opacity = "1";
  } else {
    sidebar.style.width = SIDEBAR_CLOSED;
    toggleButton.style.transform = "rotate(0deg)";
    sidebarList.style.visibility = "hidden";
    sidebarList.style.opacity = "0";
  }
}

if (loginForm) {
  hideModal();

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}

if (sidebarList) {
  sidebarList.style.opacity = "0";
  sidebarList.style.transition = "opacity 0.5s ease-in-out, visibility 0.5s";
}
