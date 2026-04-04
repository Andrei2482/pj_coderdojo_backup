function initShareModal() {
    const shareBtn = document.getElementById('shareBtn');
    const shareModal = document.getElementById('shareModal');
    const closeShareModal = document.getElementById('closeShareModal');
    const shareLinkInput = document.getElementById('shareLinkInput');
    const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');

    // Social Buttons
    const shareWhatsApp = document.getElementById('shareWhatsApp');
    const shareFacebook = document.getElementById('shareFacebook');
    const shareInstagram = document.getElementById('shareInstagram');
    const shareNative = document.getElementById('shareNative');

    // Deschiderea modalului
    shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        shareModal.classList.add('show');
        shareModal.setAttribute('aria-hidden', 'false');
    });

    // Închiderea modalului
    function closeModal() {
        shareModal.classList.remove('show');
        shareModal.setAttribute('aria-hidden', 'true');
    }

    closeShareModal.addEventListener('click', closeModal);

    // Închidere la click pe exterior
    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            closeModal();
        }
    });

    // Închidere la Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && shareModal.classList.contains('show')) {
            closeModal();
        }
    });

    // Copy to Clipboard logic
    copyShareLinkBtn.addEventListener('click', () => {
        shareLinkInput.select();
        shareLinkInput.setSelectionRange(0, 99999); // Pt mobile

        navigator.clipboard.writeText(shareLinkInput.value).then(() => {
            const originalHTML = copyShareLinkBtn.innerHTML;
            copyShareLinkBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #44bd32;"></i>';
            setTimeout(() => {
                copyShareLinkBtn.innerHTML = originalHTML;
            }, 2000);
        }).catch(err => {
            console.error('Eroare la copiere: ', err);
        });
    });

    // Intent: WhatsApp
    shareWhatsApp.addEventListener('click', () => {
        const text = encodeURIComponent(`Uite această conversație de la Spark AI: ${shareLinkInput.value}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
    });

    // Intent: Facebook
    shareFacebook.addEventListener('click', () => {
        const url = encodeURIComponent(shareLinkInput.value);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
    });

    // Intent: Instagram
    shareInstagram.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Spark AI Chat',
                url: shareLinkInput.value
            }).catch(console.error);
        } else {
            alert('Te rugăm să folosești opțiunea Copy Link pentru Instagram pe Desktop.');
        }
    });

    // Native Share
    shareNative.addEventListener('click', async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Conversație Spark AI',
                    text: 'Vezi discuția mea cu asistentul AI:',
                    url: shareLinkInput.value,
                });
            } catch (err) {
                console.log('Share nativ anulat sau failed.', err);
            }
        } else {
            alert('Browserul tău nu suportă funcția de Native Share.');
        }
    });
}
