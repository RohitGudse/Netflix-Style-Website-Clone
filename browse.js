// Browse Page JavaScript

let currentFilter = 'all';
let allBrowseContent = [];

document.addEventListener('DOMContentLoaded', () => {
    allBrowseContent = generateBrowseContent(24);
    displayBrowseContent(allBrowseContent);
});

// Generate browse content
function generateBrowseContent(count) {
    const titles = [
        "Stranger Things", "The Witcher", "Dark", "Money Heist", "Breaking Bad",
        "The Crown", "Ozark", "Narcos", "Lucifer", "Vikings",
        "Peaky Blinders", "Black Mirror", "Sherlock", "The Mandalorian", "The Boys",
        "Westworld", "Succession", "The Last of Us", "House of Cards", "Mindhunter",
        "Game of Thrones", "Friends", "The Office", "Squid Game"
    ];

    const genres = ['Action', 'Drama', 'Comedy', 'Sci-Fi', 'Horror', 'Thriller', 'Romance'];
    const types = ['movies', 'series', 'documentaries'];

    const content = [];
    for (let i = 0; i < count; i++) {
        content.push({
            id: i + 1,
            title: titles[i % titles.length],
            image: getRandomImage(200, 300, i + 100),
            match: Math.floor(Math.random() * 30) + 70,
            year: 2018 + Math.floor(Math.random() * 6),
            genre: genres[Math.floor(Math.random() * genres.length)],
            type: types[Math.floor(Math.random() * types.length)],
            description: "An incredible story that will keep you on the edge of your seat."
        });
    }
    return content;
}

// Display browse content
function displayBrowseContent(content) {
    const grid = document.getElementById('browseGrid');
    if (!grid) return;

    grid.innerHTML = content.map(item => `
        <div class="browse-card" data-category="${item.type}" onclick="showContentModal(${item.id})">
            <img src="${item.image}" alt="${item.title}">
            <div class="browse-card-info">
                <h6>${item.title}</h6>
                <div class="mb-2">
                    <span class="badge bg-danger me-1">${item.match}% Match</span>
                    <span class="badge bg-secondary">${item.year}</span>
                </div>
                <small>${item.genre} • ${item.type === 'series' ? '3 Seasons' : '2h 15m'}</small>
            </div>
        </div>
    `).join('');
}

// Filter content
function filterContent(type) {
    // Update button states
    document.querySelectorAll('.filter-buttons .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    currentFilter = type;

    if (type === 'all') {
        displayBrowseContent(allBrowseContent);
    } else {
        const filtered = allBrowseContent.filter(item => {
            if (type === 'action' || type === 'comedy' || type === 'drama' || 
                type === 'horror' || type === 'sci-fi' || type === 'romance') {
                return item.genre.toLowerCase() === type.toLowerCase();
            }
            return item.type === type;
        });
        displayBrowseContent(filtered);
    }
}

// Load more content
function loadMoreContent() {
    const newContent = generateBrowseContent(12);
    allBrowseContent = [...allBrowseContent, ...newContent];
    
    if (currentFilter === 'all') {
        displayBrowseContent(allBrowseContent);
    } else {
        filterContent(currentFilter);
    }
    
    showToast('Loaded more content!');
}

// Show content modal
function showContentModal(contentId) {
    const content = allBrowseContent.find(item => item.id === contentId);
    if (!content) return;

    document.getElementById('modalTitle').textContent = content.title;
    document.getElementById('modalImage').src = content.image;
    document.getElementById('modalMatch').textContent = `${content.match}% Match`;
    document.getElementById('modalYear').textContent = content.year;
    document.getElementById('modalDuration').textContent = content.type === 'series' ? '3 Seasons' : '2h 15m';
    document.getElementById('modalQuality').textContent = '4K';
    document.getElementById('modalDescription').textContent = content.description;
    document.getElementById('modalCast').textContent = 'John Doe, Jane Smith, Bob Johnson';
    document.getElementById('modalGenres').textContent = content.genre + ', Thriller, Drama';

    const modal = new bootstrap.Modal(document.getElementById('contentModal'));
    modal.show();
}
