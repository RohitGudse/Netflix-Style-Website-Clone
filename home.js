// Home Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Populate content rows
    populateContentRow('trending', generateMockContent(10));
    populateContentRow('popular', generateMockContent(10, 10));
    populateContentRow('newReleases', generateMockContent(10, 20));
    populateContentRow('action', generateMockContent(10, 30));
    populateContentRow('comedy', generateMockContent(10, 40));
    populateContentRow('documentaries', generateMockContent(10, 50));
});

// Generate mock content
function generateMockContent(count, startSeed = 0) {
    const titles = [
        "Stranger Things", "The Witcher", "Dark", "Money Heist", "Breaking Bad",
        "The Crown", "Ozark", "Narcos", "Lucifer", "Vikings",
        "Peaky Blinders", "Black Mirror", "Sherlock", "The Mandalorian", "The Boys",
        "Westworld", "Succession", "The Last of Us", "House of Cards", "Mindhunter"
    ];

    const content = [];
    for (let i = 0; i < count; i++) {
        content.push({
            id: startSeed + i,
            title: titles[i % titles.length],
            image: getRandomImage(250, 140, startSeed + i),
            match: Math.floor(Math.random() * 30) + 70,
            year: 2020 + Math.floor(Math.random() * 4)
        });
    }
    return content;
}

// Populate content row
function populateContentRow(rowId, content) {
    const container = document.getElementById(rowId);
    if (!container) return;

    container.innerHTML = content.map(item => `
        <div class="content-card" onclick="window.location.href='player.html'">
            <img src="${item.image}" alt="${item.title}">
            <div class="content-card-hover">
                <h5>${item.title}</h5>
                <div class="d-flex gap-2 mb-2">
                    <span class="badge bg-danger">${item.match}% Match</span>
                    <span class="badge bg-secondary">${item.year}</span>
                </div>
                <div class="card-actions">
                    <button class="btn btn-light" onclick="event.stopPropagation(); window.location.href='player.html'">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="btn btn-outline-light" onclick="event.stopPropagation(); addToWatchlist(${item.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="btn btn-outline-light" onclick="event.stopPropagation(); likeContent()">
                        <i class="fas fa-thumbs-up"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}
