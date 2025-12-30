// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Load user data
    loadUserProfile();
    
    // Avatar selection
    setupAvatarSelection();
});

// Load user profile
function loadUserProfile() {
    const user = getCurrentUser();
    // Profile data would be populated here
}

// Setup avatar selection
function setupAvatarSelection() {
    const avatarOptions = document.querySelectorAll('.avatar-option');
    
    avatarOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all
            avatarOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            option.classList.add('selected');
            
            // Update profile avatar
            const selectedAvatar = option.querySelector('img').src;
            document.querySelectorAll('.profile-avatar-large, .profile-icon').forEach(img => {
                img.src = selectedAvatar;
            });
            
            showToast('Avatar updated!');
        });
    });
}

// Save profile changes
function saveProfileChanges() {
    showToast('Profile updated successfully!');
}
