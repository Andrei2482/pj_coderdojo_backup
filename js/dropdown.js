function initDropdown() {
const optionsMenuBtn = document.getElementById('optionsMenuBtn');
const optionsDropdown = document.getElementById('optionsDropdown');
optionsMenuBtn.addEventListener('click', (e) => {
e.stopPropagation();
const isExpanded = optionsMenuBtn.getAttribute('aria-expanded') === 'true';
optionsMenuBtn.setAttribute('aria-expanded', !isExpanded);
optionsDropdown.classList.toggle('show');
optionsDropdown.setAttribute('aria-hidden', isExpanded);
});
document.addEventListener('click', (e) => {
if (!optionsDropdown.contains(e.target) && !optionsMenuBtn.contains(e.target)) {
optionsDropdown.classList.remove('show');
optionsMenuBtn.setAttribute('aria-expanded', 'false');
optionsDropdown.setAttribute('aria-hidden', 'true');
}
});
const dropdownItems = optionsDropdown.querySelectorAll('.dropdown-item');
dropdownItems.forEach(item => {
item.addEventListener('click', () => {
optionsDropdown.classList.remove('show');
optionsMenuBtn.setAttribute('aria-expanded', 'false');
optionsDropdown.setAttribute('aria-hidden', 'true');
});
});
}
