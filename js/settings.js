// Extracted Theme Engine to purely handle cross-page CSS loading
document.addEventListener('DOMContentLoaded', () => {
    const DEFAULT_ACCENT = '#ffffff'; 
    const savedAccent = localStorage.getItem('brandAccent') || DEFAULT_ACCENT;
    document.documentElement.style.setProperty('--brand-accent', savedAccent);
});
