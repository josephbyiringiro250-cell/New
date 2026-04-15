// Debug version of theme toggle
console.log('Debug script loaded');

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
console.log('Theme toggle element:', themeToggle);

if (themeToggle) {
    console.log('Theme toggle found, setting up event listener');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    console.log('Saved theme:', savedTheme);
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        console.log('Applied light mode');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        console.log('Applied dark mode');
    }

    themeToggle.addEventListener('click', () => {
        console.log('Theme toggle clicked');
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            console.log('Switched to light mode');
        } else {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            console.log('Switched to dark mode');
        }
    });
} else {
    console.error('Theme toggle element not found!');
}
