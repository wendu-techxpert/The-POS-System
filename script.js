let posSideBarNavButtons = document.querySelectorAll(".pos-sidenav-link-btn");
let posSideBarNavButtonsHolder = document.getElementById(
  "pos-sidenav-link-btn-holder"
);
let posPages = document.querySelectorAll(".pos-main");
let loader = document.querySelector(".loader");

// This is where all the logic that handles the changing of the pages and the nav that is presently handled is done

posSideBarNavButtonsHolder.addEventListener("click", function () {
  posSideBarNavButtons.forEach((element) => {
    element.addEventListener("click", () => {
      posSideBarNavButtons.forEach((btn) => btn.classList.remove("active"));
      element.classList.add("active");
      loader.style.display = "flex";
      const targetType = element.getAttribute("data-type");
      setTimeout(() => {
        posPages.forEach((page) => page.classList.remove("active-page"));
        const activePage = document.querySelector(
          `.pos-main[data-type="${targetType}"]`
        );
        if (activePage) activePage.classList.add("active-page");
        loader.style.display = "none";
      }, 800);
    });
  });
  handleResponsiveSidebar();
});

// these functions handle the side bar visibility
let sidebar = document.getElementById("pos-aside-bar");
let sidebarListWords = document.querySelectorAll(".side-bar-list-words");
let cancelButton = document.getElementById("pos-aside-header-cancel-icon");
let sidebarUserProfile = document.getElementById(
  "pos-user-profile-username-and-email"
);
let sidebarUserProfileHolder = document.getElementById("pos-user-profile");

cancelButton.addEventListener("click", () => {
  // this is to remove all this classes to items on th side bar when the cancel button is clicked
  sidebarListWords.forEach((el) => {
    el.classList.add("no-display");
  });
  sidebar.classList.add("aside-width");
  cancelButton.classList.add("no-display");
  sidebarUserProfile.classList.add("no-display");
  sidebarUserProfileHolder.classList.add("no-background-color");
});

sidebar.addEventListener("mouseenter", () => {
  // this is to add all this classes to items on th side bar when the mouse hovers over the side bar
  sidebarListWords.forEach((el) => {
    el.classList.remove("no-display");
  });
  sidebar.classList.remove("aside-width");
  cancelButton.classList.remove("no-display");
  sidebarUserProfile.classList.remove("no-display");
  sidebarUserProfileHolder.classList.remove("no-background-color");
});

function handleResponsiveSidebar() {
  // this is the function that acts as a media query for the sidebar and the main it is triggered on on load and resize
  if (window.innerWidth <= 900) {
    sidebarListWords.forEach((el) => {
      el.classList.add("no-display");
    });
    sidebar.classList.add("aside-width");
    cancelButton.classList.add("no-display");
    sidebarUserProfile.classList.add("no-display");
    sidebarUserProfileHolder.classList.add("no-background-color");
  } else {
    sidebarListWords.forEach((el) => {
      el.classList.remove("no-display");
    });
    sidebar.classList.remove("aside-width");
    cancelButton.classList.remove("no-display");
    sidebarUserProfile.classList.remove("no-display");
    sidebarUserProfileHolder.classList.remove("no-background-color");
  }
}

// Run once on load
window.addEventListener("load", handleResponsiveSidebar());

// Run again on resize
window.addEventListener("resize", handleResponsiveSidebar());

// this is the function that handles page change
const dashboardPage = document.getElementById("dashboard-page");
const salesPage = document.getElementById("sales-page");

// this function handles all about the product page
const addProductBtn = document.getElementById("addProductBtn");
const modal = document.getElementById("addProductModal");
const closeModal = document.getElementById("closeModal");
const form = document.getElementById("addProductForm");
const productBody = document.getElementById("productBody");

addProductBtn.onclick = () => (modal.style.display = "flex");
closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};
