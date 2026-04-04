document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Sidebar Rename (Inline Mode) & Delete
    // ==========================================
    const historyList = document.querySelector('.history-list');

    if (historyList) {
        historyList.addEventListener('click', (e) => {
            
            // Delete Logic
            const deleteBtn = e.target.closest('.sidebar-delete-btn');
            if (deleteBtn) {
                e.stopPropagation();
                const historyItem = deleteBtn.closest('.history-item');
                if (historyItem) {
                    historyItem.style.opacity = '0';
                    historyItem.style.transform = 'scale(0.9)';
                    setTimeout(() => historyItem.remove(), 250);
                }
                return;
            }

            // Rename Logic (Inline Edit specific for Sidebar)
            const renameBtn = e.target.closest('.sidebar-rename-btn');
            if (renameBtn) {
                e.stopPropagation();
                const historyItem = renameBtn.closest('.history-item');
                const titleSpan = historyItem.querySelector('.history-title');
                
                if (titleSpan) {
                    initiateInlineEdit(titleSpan, (newText) => {
                        if (titleSpan.id === 'sidebarChatTitle') {
                            const headerTitle = document.getElementById('headerChatTitle');
                            if (headerTitle) headerTitle.textContent = newText;
                        }
                    });
                }
            }
        });
    }


    // ==========================================
    // 2. Navbar Rename (Modal Mode)
    // ==========================================
    const headerRenameBtn = document.getElementById('headerRenameBtn');
    const renameModal = document.getElementById('renameModal');
    const renameModalInput = document.getElementById('renameModalInput');
    const saveRenameModalBtn = document.getElementById('saveRenameModalBtn');
    const closeRenameModalBtn = document.getElementById('closeRenameModal');
    const headerTitle = document.getElementById('headerChatTitle');

    if (headerRenameBtn && renameModal) {
        // Open Modal
        headerRenameBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Close the options dropdown manually
            const optionsDropdown = document.getElementById('optionsDropdown');
            const optionsMenuBtn = document.getElementById('optionsMenuBtn');
            if (optionsDropdown && optionsDropdown.classList.contains('show')) {
                optionsDropdown.classList.remove('show');
                optionsMenuBtn.setAttribute('aria-expanded', 'false');
                optionsDropdown.setAttribute('aria-hidden', 'true');
            }

            // Populate text & Show modal
            if (headerTitle) {
                renameModalInput.value = headerTitle.textContent.trim();
            }
            renameModal.classList.add('show');
            renameModal.setAttribute('aria-hidden', 'false');
            
            // Auto focus
            setTimeout(() => {
                renameModalInput.focus();
                renameModalInput.select();
            }, 100);
        });

        // Close Modal Handlers
        const closeModal = () => {
            renameModal.classList.remove('show');
            renameModal.setAttribute('aria-hidden', 'true');
        };

        if (closeRenameModalBtn) {
            closeRenameModalBtn.addEventListener('click', closeModal);
        }

        renameModal.addEventListener('click', (e) => {
            if (e.target === renameModal) closeModal();
        });

        // Save Logic
        const saveModalTitle = () => {
            const newText = renameModalInput.value.trim();
            if (newText && headerTitle) {
                headerTitle.textContent = newText;
                
                // Sync with sidebar
                const sidebarTitle = document.getElementById('sidebarChatTitle');
                if (sidebarTitle) sidebarTitle.textContent = newText;
            }
            closeModal();
        };

        saveRenameModalBtn.addEventListener('click', saveModalTitle);
        renameModalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveModalTitle();
            } else if (e.key === 'Escape') {
                closeModal();
            }
        });
    }

    // ==========================================
    // 3. Core Universal Inline Edit Function
    // ==========================================
    function initiateInlineEdit(spanElement, onSaveCallback) {
        if (spanElement.querySelector('input')) return;

        const currentText = spanElement.textContent.trim();
        
        const input = document.createElement('input');
        input.type = 'text';
        input.classList.add('inline-rename-input');
        input.value = currentText;

        spanElement.textContent = '';
        spanElement.appendChild(input);

        input.focus();
        input.select();

        let isFinalized = false;
        function finalizeEdit() {
            if (isFinalized) return;
            isFinalized = true;

            const newText = input.value.trim() || currentText; 
            spanElement.innerHTML = ''; 
            spanElement.textContent = newText; 

            if (newText !== currentText && onSaveCallback) {
                onSaveCallback(newText);
            }
        }

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                finalizeEdit();
            } else if (e.key === 'Escape') {
                isFinalized = true;
                spanElement.innerHTML = '';
                spanElement.textContent = currentText;
            }
        });

        input.addEventListener('blur', finalizeEdit);
        input.addEventListener('click', (e) => e.stopPropagation());
    }

});
