document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Tab Routing Sistem
    // ==========================================
    const tabBtns = document.querySelectorAll('.settings-tab-btn');
    const tabContents = document.querySelectorAll('.settings-tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active to current
            btn.classList.add('active');
            const targetTab = document.getElementById(btn.dataset.tab);
            if (targetTab) {
                targetTab.classList.add('active');
            }
        });
    });

    // ==========================================
    // 2. Teme Culoare (Aspect Cromatic)
    // ==========================================
    const DEFAULT_ACCENT = '#ffffff';
    const savedAccent = localStorage.getItem('brandAccent') || DEFAULT_ACCENT;

    const accentColorBtn = document.getElementById('accentColorBtn');
    const accentColorSelectWrapper = document.getElementById('accentColorSelectWrapper');
    const accentColorDropdown = document.getElementById('accentColorDropdown');
    const colorOptions = accentColorDropdown ? accentColorDropdown.querySelectorAll('.color-option') : [];
    
    const activeColorCircle = document.getElementById('activeColorCircle');
    const accentColorLabel = document.getElementById('accentColorLabel');

    function updateCustomSelectUI(optionElement) {
        if (!activeColorCircle || !accentColorLabel) return;
        activeColorCircle.style.background = optionElement.dataset.color;
        accentColorLabel.textContent = optionElement.dataset.name;
    }

    // Initialize state
    if (colorOptions.length > 0) {
        let found = false;
        colorOptions.forEach(opt => {
            if (opt.dataset.color === savedAccent) {
                updateCustomSelectUI(opt);
                opt.classList.add('active');
                found = true;
            } else {
                opt.classList.remove('active');
            }
        });
        if (!found) {
            updateCustomSelectUI(colorOptions[0]);
            colorOptions[0].classList.add('active');
        }
    }

    // Toggle Dropdown
    if (accentColorBtn && accentColorSelectWrapper) {
        accentColorBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            accentColorSelectWrapper.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!accentColorSelectWrapper.contains(e.target)) {
                accentColorSelectWrapper.classList.remove('show');
            }
        });
    }

    // Save Selection
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            colorOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            updateCustomSelectUI(option);
            const newColor = option.dataset.color;
            
            // App-wide change trigger
            document.documentElement.style.setProperty('--brand-accent', newColor);
            localStorage.setItem('brandAccent', newColor);
            
            accentColorSelectWrapper.classList.remove('show');
        });
    });

    // ==========================================
    // 3. Date Profil (Nume Utilizator)
    // ==========================================
    const userNameInput = document.getElementById('userNameInput');
    const saveNameBtn = document.getElementById('saveNameBtn');

    if (userNameInput && saveNameBtn) {
        const savedName = localStorage.getItem('sparkUserName');
        if (savedName) userNameInput.value = savedName;

        saveNameBtn.addEventListener('click', () => {
            const newName = userNameInput.value.trim();
            if (newName) {
                localStorage.setItem('sparkUserName', newName);
                
                // Efect de Success
                const originalText = saveNameBtn.textContent;
                saveNameBtn.textContent = 'Salvat!';
                saveNameBtn.style.background = 'var(--brand-accent)';
                setTimeout(() => {
                    saveNameBtn.textContent = originalText;
                    saveNameBtn.style.background = 'var(--text-inverse)';
                }, 2000);
            }
        });
    }

    // ==========================================
    // 4. Resetare Totală
    // ==========================================
    const wipeDataBtn = document.getElementById('wipeDataBtn');
    if (wipeDataBtn) {
        wipeDataBtn.addEventListener('click', () => {
            const confirmed = confirm('Ești sigur? Această acțiune va șterge ireversibil istoricul de chat și toate preferințele.');
            if (confirmed) {
                localStorage.clear();
                window.location.reload(); // Reload pentru a reseta interfața
            }
        });
    }

});
