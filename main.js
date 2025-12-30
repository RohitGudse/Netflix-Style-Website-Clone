// Main JavaScript File - Global Functions and Utilities

// Mock content data
const mockContent = [
    { id: 1, title: "Stranger Things", genre: "Sci-Fi", year: 2023, rating: 9.2, type: "series" },
    { id: 2, title: "The Witcher", genre: "Fantasy", year: 2023, rating: 8.7, type: "series" },
    { id: 3, title: "Dark", genre: "Thriller", year: 2022, rating: 9.5, type: "series" },
    { id: 4, title: "Money Heist", genre: "Action", year: 2021, rating: 8.9, type: "series" },
    { id: 5, title: "Breaking Bad", genre: "Drama", year: 2013, rating: 9.8, type: "series" },
    { id: 6, title: "Inception", genre: "Sci-Fi", year: 2010, rating: 8.8, type: "movie" },
    { id: 7, title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, type: "movie" },
    { id: 8, title: "Interstellar", genre: "Sci-Fi", year: 2014, rating: 8.6, type: "movie" },
    { id: 9, title: "Pulp Fiction", genre: "Crime", year: 1994, rating: 8.9, type: "movie" },
    { id: 10, title: "The Matrix", genre: "Sci-Fi", year: 1999, rating: 8.7, type: "movie" }
];

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Scroll fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.scroll-fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// Notification dropdown toggle
document.addEventListener('DOMContentLoaded', () => {
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsDropdown = document.getElementById('notificationsDropdown');

    if (notificationIcon && notificationsDropdown) {
        notificationIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationsDropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            notificationsDropdown.classList.remove('show');
        });
    }
});

// Search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
                }
            }
        });
    }
});

// Content slider functionality
function slideContent(sliderId, direction) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const scrollAmount = 300;
    slider.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Generate random image URL
function getRandomImage(width, height, seed) {
    return `https://picsum.photos/${width}/${height}?random=${seed}`;
}

// Format duration
function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
    toast.style.zIndex = '9999';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// LocalStorage helpers
const storage = {
    get(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch {
            return null;
        }
    },
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove(key) {
        localStorage.removeItem(key);
    }
};

// Watchlist management
function addToWatchlist(contentId) {
    const watchlist = storage.get('watchlist') || [];
    if (!watchlist.includes(contentId)) {
        watchlist.push(contentId);
        storage.set('watchlist', watchlist);
        showToast('Added to your watchlist!');
    } else {
        showToast('Already in your watchlist', 'info');
    }
}

function removeFromWatchlist(contentId) {
    let watchlist = storage.get('watchlist') || [];
    watchlist = watchlist.filter(id => id !== contentId);
    storage.set('watchlist', watchlist);
    showToast('Removed from watchlist');
}

// Check if user is logged in
function isLoggedIn() {
    return storage.get('user') !== null;
}

// Get current user
function getCurrentUser() {
    return storage.get('user') || { name: 'Guest', email: '' };
}

// Logout function
function logout() {
    storage.remove('user');
    window.location.href = 'login.html';
}

// Content modal functions
function addToList() {
    showToast('Added to your list!');
}

function likeContent() {
    showToast('Added to liked content!', 'success');
}

function shareContent() {
    showToast('Link copied to clipboard!', 'info');
}
