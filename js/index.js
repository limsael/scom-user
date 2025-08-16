const profilebtn = document.getElementById("profile-btn");
const profileDropdown = document.getElementById("profile-dropdown");

profilebtn.addEventListener("click", function (e) {
  e.stopPropagation();
  profileDropdown.classList.toggle("show");
});

document.addEventListener("click", function (e) {
  if (!profilebtn.contains(e.target) && !profileDropdown.contains(e.target)) {
    profileDropdown.classList.remove("show");
  }
});

/* Sidebar */
const searchField = document.querySelector(".sidebar__search");
const searchIcon = document.querySelector(".sidebar-search-icon");
const searchInput = document.querySelector(".search-input");

searchIcon.addEventListener("click", function (e) {
  searchField.classList.toggle("active");
  if (searchField.classList.contains("active")) {
    searchInput.focus();
  }
});

// Edit Profile Dropdown
document.addEventListener("DOMContentLoaded", function () {
  const editProfileBtn = document.getElementById("editProfileBtn");
  const editProfileDropdown = document.getElementById("editProfileDropdown");

  editProfileBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    editProfileDropdown.classList.toggle("show");

    // Position the dropdown next to the button
    const buttonRect = editProfileBtn.getBoundingClientRect();
    editProfileDropdown.style.top = `${buttonRect.bottom + 5}px`;
    editProfileDropdown.style.left = `${buttonRect.left}px`;
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    if (
      !editProfileDropdown.contains(e.target) &&
      !editProfileBtn.contains(e.target)
    ) {
      editProfileDropdown.classList.remove("show");
    }
  });
});
