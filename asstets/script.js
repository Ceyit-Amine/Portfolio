// sidebar toggle variables
const menuToggler = document.querySelector('.menu-toggler');
const sideBar = document.querySelector('.side-bar');

// page navigation variables
const navItemLinks = document.querySelectorAll('.nav li a');
const pages = document.querySelectorAll('.page');

// variables for filtering
const filterBtn = document.querySelectorAll('.filter-item');
const itemCategory = document.querySelectorAll('.item-category');

// theme toggle variables
const themeToggleSidebar = document.getElementById('theme-toggle-sidebar');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';

// Ensure dark mode is default - remove light-mode class if present
document.body.classList.remove('light-mode');

// Apply the theme on page load
if (currentTheme === 'light') {
  document.body.classList.add('light-mode');
  updateThemeIcons('light');
} else {
  // Explicitly ensure dark mode
  document.body.classList.remove('light-mode');
  updateThemeIcons('dark');
}

// Theme toggle function
function toggleTheme() {
  document.body.classList.toggle('light-mode');

  // Determine the current theme
  const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';

  // Save theme preference
  localStorage.setItem('theme', theme);

  // Update icons
  updateThemeIcons(theme);
}

// Update theme icons
function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('.theme-icon');
  const themeTexts = document.querySelectorAll('.theme-text');

  icons.forEach(icon => {
    if (theme === 'light') {
      icon.setAttribute('name', 'sunny-outline');
    } else {
      icon.setAttribute('name', 'moon-outline');
    }
  });

  themeTexts.forEach(text => {
    text.textContent = theme === 'light' ? '' : '';
  });
}

// Add event listeners to theme toggle buttons
themeToggleSidebar.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);

// toggling sidebar in mobile
menuToggler.addEventListener('click', function(e){
  e.stopPropagation(); // Prevent click from bubbling to document
  sideBar.classList.toggle('active');
});

// Close sidebar when clicking outside
document.addEventListener('click', function(e){
  // Check if sidebar is active and click is outside sidebar and menu button
  if (sideBar.classList.contains('active') &&
      !sideBar.contains(e.target) &&
      !menuToggler.contains(e.target)) {
    sideBar.classList.remove('active');
  }
});

// Prevent clicks inside sidebar from closing it
sideBar.addEventListener('click', function(e){
  e.stopPropagation();
});

// page navigation functionality
for (let i = 0; i < navItemLinks.length; i++) {
  // added onclick event in nav links
  navItemLinks[i].addEventListener('click', function(){

    // collected nav links innertext
    const itemLinkText = this.textContent.toLowerCase();

    // Close sidebar after clicking a nav link (mobile)
    sideBar.classList.remove('active');

    // defined page and add active class
    for (let i = 0; i < pages.length; i++) {

      // defining page condition
      if (pages[i].classList.contains(itemLinkText)) {
        // add active class on current page
        pages[i].classList.add('active');
        // add active class on clicked nav link
        navItemLinks[i].classList.add('active');
      } else {
        // remove active class from other pages
        pages[i].classList.remove('active');
        // remove active class from other nav links
        navItemLinks[i].classList.remove('active');
      }

    }

  });
}

// added eventListener in filter buttons
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener('click', function(){

    // remove all active class from filter button
    for (let i = 0; i < filterBtn.length; i++) {
      filterBtn[i].classList.remove('active');
    }
    // added active class on filter button clicked
    this.classList.add('active');

    // show item, based on filter button click
    for (let i = 0; i < itemCategory.length; i++) {
      const itemCategoryText = itemCategory[i].textContent;
      console.log(itemCategoryText);
      switch (this.textContent) {
        case itemCategoryText:
          itemCategory[i].parentElement.classList.add('active');
          break;
        case 'All':
          itemCategory[i].parentElement.classList.add('active');
          break;
        default:
          itemCategory[i].parentElement.classList.remove('active');
      }
    }
  });
}