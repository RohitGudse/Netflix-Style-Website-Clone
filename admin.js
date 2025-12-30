// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize admin dashboard
    loadAdminStats();
});

// Load admin statistics
function loadAdminStats() {
    // Stats would be loaded from backend in real implementation
    console.log('Admin stats loaded');
}

// Edit content
function editContent(contentId) {
    showToast('Opening editor for content #' + contentId, 'info');
    // In real implementation, this would open an edit modal
}

// Delete content
function deleteContent(contentId) {
    if (confirm('Are you sure you want to delete this content?')) {
        const row = event.target.closest('tr');
        row.style.opacity = '0.5';
        
        setTimeout(() => {
            row.remove();
            showToast('Content deleted successfully!', 'success');
        }, 300);
    }
}

// Upload content
function uploadContent() {
    showToast('Uploading content...', 'info');
    
    setTimeout(() => {
        // Add new row to table
        const tableBody = document.getElementById('moviesTableBody');
        const newId = tableBody.children.length + 1;
        
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>#${String(newId).padStart(3, '0')}</td>
            <td>New Content</td>
            <td>Drama</td>
            <td>2024</td>
            <td>-</td>
            <td>0</td>
            <td><span class="badge bg-warning">Pending</span></td>
            <td>
                <button class="btn btn-sm btn-outline-light" onclick="editContent(${newId})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteContent(${newId})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        tableBody.appendChild(newRow);
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('uploadModal'));
        modal.hide();
        
        showToast('Content uploaded successfully!', 'success');
    }, 1500);
}
