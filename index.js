
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const drawer = document.querySelector('.drawer');
    let drawerTimeout;

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            drawer.classList.toggle('open');

            // Clear any existing timer
            clearTimeout(drawerTimeout);

            // If the drawer is open, set a timer to close it
            if (drawer.classList.contains('open')) {
                drawerTimeout = setTimeout(() => {
                    drawer.classList.remove('open');
                }, 3000); // 3000 milliseconds = 3 seconds
            }
        });
    }

    const introImages = document.querySelectorAll('.intro-images img');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.5
    });

    introImages.forEach(img => {
        observer.observe(img);
    });

    const chatElements = document.querySelectorAll('.chat1, .chat2, .chat3');
    chatElements.forEach(el => {
        observer.observe(el);
    });


    const sheetId = '1WWipqOsFrscrngCbqn1L_LZdwLL6rZIrM-XSjOiO_j4';
    const sheetName = 'rules';
    const rulesContent = document.querySelector('.rules-content');

    function fetchRules() {
        if (rulesContent) {
            fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${sheetName}`)
                .then(response => response.text())
                .then(csvText => {
                    rulesContent.innerHTML = ''; // Clear existing rules
                    const rows = csvText.split('\n').map(row => row.replace(/"/g, ''));
                    rows.shift(); // Remove header row
                    rows.forEach(row => {
                        if (row.trim() !== '') {
                            const p = document.createElement('li');
                            p.textContent = row;
                            rulesContent.appendChild(p);
                        }
                    });
                })
                .catch(error => {
                    console.error('Error fetching Google Sheet data:', error);
                    rulesContent.textContent = 'Failed to load rules. Please try again later.';
                });
        }
    }

    if (rulesContent) {
        fetchRules(); // Initial fetch
        setInterval(fetchRules, 5000); // Refresh every 5 seconds
    }
});
