document.addEventListener('DOMContentLoaded', function() {
    // Video Modal Elements
    const modal = document.getElementById('videoModal');
    const closeBtn = document.querySelector('.close-modal');
    const videoPlayer = document.getElementById('projectVideo');
    
    // Get all project view buttons
    const viewButtons = document.querySelectorAll('.view-project');
    
    // Add click event to all view buttons
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const videoSrc = this.getAttribute('data-video');
            if (videoSrc) {
                // Set video source and play
                videoPlayer.src = videoSrc;
                videoPlayer.load();
                
                // Show modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Play video after a short delay to ensure it loads
                setTimeout(() => {
                    videoPlayer.play().catch(error => {
                        console.error('Error playing video:', error);
                    });
                }, 300);
            }
        });
    });
    
    // Close modal when clicking the close button
    closeBtn.addEventListener('click', function() {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close modal when clicking outside the video
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
