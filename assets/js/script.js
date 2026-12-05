'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };


// sidebar toggle (mobile)
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
    const label = sidebarBtn.querySelector("span");
    if (label) label.textContent = sidebar.classList.contains("active") ? "Hide Contacts" : "Show Contacts";
  });
}


// publication filter (by year)
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtns = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (value) {
  filterItems.forEach(function (item) {
    if (value === "all" || value === item.dataset.category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

const setActiveFilterBtn = function (value) {
  filterBtns.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.filterBtn === value);
  });
};

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

selectItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const value = this.dataset.selectItem;
    if (selectValue) selectValue.innerText = this.innerText;
    if (select) elementToggleFunc(select);
    filterFunc(value);
    setActiveFilterBtn(value);
  });
});

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const value = this.dataset.filterBtn;
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(value);
    setActiveFilterBtn(value);
  });
});


// contact form -> opens the visitor's email client
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const CONTACT_EMAIL = "biplobhossain.ph@gmail.com";

if (form && formBtn) {
  formInputs.forEach(function (input) {
    input.addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.elements.fullname.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = "Website enquiry from " + name;
    const body = message + "\n\n— " + name + " (" + email + ")";
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });
}


// page navigation (with URL hash so pages can be linked directly)
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const showPage = function (name, scroll) {
  let found = false;
  pages.forEach(function (page) {
    const match = page.dataset.page === name;
    page.classList.toggle("active", match);
    if (match) found = true;
  });
  if (!found) return false;
  navigationLinks.forEach(function (link) {
    link.classList.toggle("active", link.dataset.navLink === name);
  });
  if (scroll) window.scrollTo(0, 0);
  return true;
};

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const name = this.dataset.navLink;
    showPage(name, true);
    if (history.replaceState) history.replaceState(null, "", "#" + name);
  });
});

const initialPage = window.location.hash.replace("#", "");
if (initialPage) showPage(initialPage, false);

window.addEventListener("hashchange", function () {
  showPage(window.location.hash.replace("#", ""), true);
});


// footer year
const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();
