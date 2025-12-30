// Search Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Get search query from URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (query) {
        document.getElementById('searchInput').value = query;
        performSearch(query);
    }
});

// Perform search
function performSearch(query) {
    const searchHeader = document.querySelector('.search-header h2');
    const resultCount = document.querySelector('.search-header p');
    
    searchHeader.textContent = `Search Results for "${query}"`;
    
    // In real implementation, this would fetch from backend
    // For now, we'll filter the existing content
    const allCards = document.querySelectorAll('.browse-card');
    let visibleCount = 0;
    
    allCards.forEach(card => {
        const title = card.querySelector('h6').textContent.toLowerCase();
        if (title.includes(query.toLowerCase())) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    resultCount.textContent = `Found ${visibleCount} results`;
    
    // Show no results message if needed
    const noResults = document.getElementById('noResults');
    const searchResults = document.getElementById('searchResults');
    
    if (visibleCount === 0) {
        searchResults.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        searchResults.style.display = 'grid';
        noResults.style.display = 'none';
    }
}

// Filter search results
function filterSearchResults(type) {
    // Update button states
    document.querySelectorAll('.filter-buttons .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    const allCards = document.querySelectorAll('.browse-card');
    let visibleCount = 0;
    
    allCards.forEach(card => {
        if (card.style.display === 'none') return; // Skip already hidden cards
        
        const category = card.getAttribute('data-category');
        
        if (type === 'all' || category === type) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    const resultCount = document.querySelector('.search-header p');
    resultCount.textContent = `Found ${visibleCount} results`;
}

// Search input event listener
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
