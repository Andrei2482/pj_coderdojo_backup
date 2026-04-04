function initModelSwitcher() {
    const btn = document.getElementById('modelSwitcherBtn');
    const dropdown = document.getElementById('modelDropdown');
    const items = dropdown.querySelectorAll('.model-item');
    
    // Elements to update inside the button
    const currentIcon = document.getElementById('currentModelIcon');
    const currentName = document.getElementById('currentModelName');
    const currentBadgeObj = document.getElementById('currentModelBadge');

    // Load from local storage
    const savedModel = localStorage.getItem('selectedModel') || 'smart';
    let found = false;
    items.forEach(item => {
        if (item.dataset.model === savedModel) {
            updateUI(item);
            item.classList.add('active');
            found = true;
        } else {
            item.classList.remove('active');
        }
    });

    // Fallback if local storage has an invalid value
    if (!found && items.length > 0) {
        items[3].classList.add('active'); // Smart is default
        updateUI(items[3]);
    }

    // Toggle dropdown
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !isExpanded);
        dropdown.classList.toggle('show');
        dropdown.setAttribute('aria-hidden', isExpanded);
    });

    // Item click
    items.forEach(item => {
        item.addEventListener('click', () => {
            // Update active class
            items.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            updateUI(item);
            
            // Save state
            localStorage.setItem('selectedModel', item.dataset.model);
            
            // Close dropdown
            dropdown.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('aria-hidden', 'true');
        });
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
            dropdown.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('aria-hidden', 'true');
        }
    });

    function updateUI(itemNode) {
        const attrIcon = itemNode.dataset.icon;
        const attrName = itemNode.dataset.name;
        const attrBadge = itemNode.dataset.badge;

        currentIcon.innerHTML = `<i class="fa-solid ${attrIcon}"></i>`;
        currentName.textContent = attrName;
        
        if (attrBadge) {
            currentBadgeObj.textContent = attrBadge;
            currentBadgeObj.style.display = 'inline-block';
        } else {
            currentBadgeObj.style.display = 'none';
        }
    }
}
