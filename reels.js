// Reels/Social Feed JavaScript

let postIdCounter = 6;

document.addEventListener('DOMContentLoaded', () => {
    setupPostCreation();
});

// Setup post creation
function setupPostCreation() {
    const imageUpload = document.getElementById('imageUpload');
    const videoUpload = document.getElementById('videoUpload');
    
    if (imageUpload) {
        imageUpload.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                showToast('Image selected: ' + e.target.files[0].name, 'info');
            }
        });
    }
    
    if (videoUpload) {
        videoUpload.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                showToast('Video selected: ' + e.target.files[0].name, 'info');
            }
        });
    }
}

// Create post
function createPost() {
    const content = document.getElementById('newPostContent').value.trim();
    
    if (!content) {
        showToast('Please write something to post', 'warning');
        return;
    }
    
    const feedContainer = document.getElementById('feedContainer');
    const newPost = document.createElement('div');
    newPost.className = 'feed-post';
    newPost.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/150?img=10" alt="User" class="post-avatar">
            <div class="post-user-info flex-grow-1">
                <h5>You</h5>
                <small>Just now</small>
            </div>
        </div>
        <div class="post-content">
            <p>${content}</p>
        </div>
        <div class="post-actions">
            <button onclick="toggleLike(this)">
                <i class="far fa-heart"></i>
                <span>0</span>
            </button>
            <button onclick="toggleComments(${postIdCounter})">
                <i class="far fa-comment"></i>
                <span>0</span>
            </button>
            <button onclick="sharePost(${postIdCounter})">
                <i class="fas fa-share"></i>
                <span>0</span>
            </button>
            <button onclick="savePost(${postIdCounter})">
                <i class="far fa-bookmark"></i>
            </button>
        </div>
        <div class="comments-section" id="comments-${postIdCounter}" style="display: none;">
            <div class="d-flex gap-2 mt-3">
                <img src="https://i.pravatar.cc/150?img=10" alt="Your Avatar" class="comment-avatar">
                <input type="text" class="form-control" placeholder="Write a comment...">
                <button class="btn btn-danger btn-sm">Post</button>
            </div>
        </div>
    `;
    
    feedContainer.insertBefore(newPost, feedContainer.firstChild);
    document.getElementById('newPostContent').value = '';
    postIdCounter++;
    
    showToast('Post created successfully!');
}

// Toggle like
function toggleLike(button) {
    const icon = button.querySelector('i');
    const count = button.querySelector('span');
    
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        button.classList.add('liked');
        count.textContent = parseInt(count.textContent) + 1;
        showToast('Post liked!', 'success');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        button.classList.remove('liked');
        count.textContent = parseInt(count.textContent) - 1;
        showToast('Like removed', 'info');
    }
}

// Toggle comments
function toggleComments(postId) {
    const commentsSection = document.getElementById(`comments-${postId}`);
    if (commentsSection) {
        if (commentsSection.style.display === 'none') {
            commentsSection.style.display = 'block';
        } else {
            commentsSection.style.display = 'none';
        }
    }
}

// Share post
function sharePost(postId) {
    showToast('Post link copied to clipboard!', 'info');
}

// Save post
function savePost(postId) {
    showToast('Post saved!', 'success');
}

// Follow user
function followUser(userId) {
    const button = event.target.closest('button');
    if (button.textContent.includes('Follow')) {
        button.innerHTML = '<i class="fas fa-check me-1"></i>Following';
        button.classList.remove('btn-outline-light');
        button.classList.add('btn-light');
        showToast('Now following this user!', 'success');
    } else {
        button.innerHTML = '<i class="fas fa-user-plus me-1"></i>Follow';
        button.classList.remove('btn-light');
        button.classList.add('btn-outline-light');
        showToast('Unfollowed', 'info');
    }
}

// Load more posts
function loadMorePosts() {
    showToast('Loading more posts...', 'info');
    setTimeout(() => {
        showToast('No more posts to load', 'warning');
    }, 1000);
}
