/*
  Main JavaScript file for City Events Guide
  This file handles all client-side interactivity.
*/

document.addEventListener('DOMContentLoaded', function() {

    // --- Global Elements & Functions ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const body = document.body;

    // --- Dark Mode Logic ---
    // This logic is global and applies to all pages.
    if (darkModeToggle) {
        // Function to apply or remove dark mode class and save preference
        function setDarkMode(isDark) {
            if (isDark) {
                body.classList.add('dark-mode');
                darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('darkMode', 'enabled');
            } else {
                body.classList.remove('dark-mode');
                darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.removeItem('darkMode');
            }
        }

        // Check for saved preference on page load
        const isDarkModeSaved = localStorage.getItem('darkMode') === 'enabled';
        setDarkMode(isDarkModeSaved);

        // Event listener for the toggle button
        darkModeToggle.addEventListener('click', () => {
            setDarkMode(!body.classList.contains('dark-mode'));
        });
    }

    // --- Scroll to Top Button Logic ---
    // This is also global for all pages.
    if (scrollTopBtn) {
        window.onscroll = function() {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                scrollTopBtn.style.display = "block";
            } else {
                scrollTopBtn.style.display = "none";
            }
        };

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    }

    // --- Page-Specific Logic ---
    // We check if the specific elements for a page exist before running the code.

    // 1. Event Filtering Logic (for events.html)
    const eventsContainer = document.getElementById('eventsContainer');
    if (eventsContainer) {
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const dateFilter = document.getElementById('dateFilter');
        const eventCards = document.querySelectorAll('.event-card');
        const noResultsMessage = document.getElementById('noResults');

        function filterEvents() {
            const searchValue = searchInput.value.toLowerCase();
            const categoryValue = categoryFilter.value;
            const dateValue = dateFilter.value;
            let resultsFound = false;

            eventCards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const category = card.dataset.category;
                const eventDate = card.dataset.date;

                const searchMatch = title.includes(searchValue);
                const categoryMatch = categoryValue === 'all' || category === categoryValue;
                const dateMatch = !dateValue || eventDate === dateValue;

                if (searchMatch && categoryMatch && dateMatch) {
                    card.style.display = 'block';
                    resultsFound = true;
                } else {
                    card.style.display = 'none';
                }
            });

            if (noResultsMessage) {
                 noResultsMessage.style.display = resultsFound ? 'none' : 'block';
            }
        }
        
        // Attach event listeners to filter controls
        if(searchInput) searchInput.addEventListener('keyup', filterEvents);
        if(categoryFilter) categoryFilter.addEventListener('change', filterEvents);
        if(dateFilter) dateFilter.addEventListener('change', filterEvents);
    }

    // 2. Contact Form Validation Logic (for contact.html)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const alertPlaceholder = document.getElementById('alertPlaceholder');

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            if (alertPlaceholder) alertPlaceholder.innerHTML = '';
            
            // Validate fields and show messages
            if (contactForm.checkValidity() === false) {
                 showAlert('<strong>حدث خطأ!</strong> يرجى التحقق من الحقول المطلوبة والمحاولة مرة أخرى.', 'danger');
            } else {
                showAlert('<strong>تم الإرسال بنجاح!</strong> شكراً لتواصلك معنا، سنرد عليك قريباً.', 'success');
                contactForm.reset();
                contactForm.classList.remove('was-validated');
                return;
            }

            contactForm.classList.add('was-validated');
        });

        // Helper function to display Bootstrap alerts
        function showAlert(message, type) {
            if (!alertPlaceholder) return;
            const wrapper = document.createElement('div');
            wrapper.innerHTML = [
                `<div class="alert alert-${type} alert-dismissible" role="alert">`,
                `   <div>${message}</div>`,
                '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
                '</div>'
            ].join('');
            alertPlaceholder.append(wrapper);
        }
    }
});

