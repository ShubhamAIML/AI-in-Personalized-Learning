// Physics Progress Tracking Functions
const PhysicsProgress = {
    // Chapter definitions with topics
    chapters: {
        light: {
            name: 'Light - Reflection & Refraction',
            totalTopics: 5,
            topics: ['Reflection of Light', 'Spherical Mirrors', 'Refraction of Light', 'Lenses', 'Power of Lens']
        },
        eye: {
            name: 'Human Eye & Colorful World',
            totalTopics: 4,
            topics: ['Human Eye', 'Vision Defects', 'Refraction Through Prism', 'Atmospheric Effects']
        },
        electricity: {
            name: 'Electricity',
            totalTopics: 6,
            topics: ['Electric Current', 'Potential Difference', "Ohm's Law", 'Resistance', 'Circuit Diagrams', 'Power']
        },
        magnetism: {
            name: 'Magnetic Effects',
            totalTopics: 5,
            topics: ['Magnetic Field', 'Force on Conductor', 'Electric Motor', 'Electromagnetic Induction', 'Domestic Circuits']
        }
    },

    // Update progress for a specific chapter
    updateChapterProgress(chapterId, percentage, completedTopics, quizCount) {
        const progressBar = document.getElementById(`${chapterId}ProgressBar`);
        const progressText = document.getElementById(`${chapterId}Progress`);
        const topicsCount = document.getElementById(`${chapterId}TopicsCount`);
        const quizCounter = document.getElementById(`${chapterId}QuizCount`);
        
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
            // Update progress bar color based on progress
            progressBar.className = `progress-bar progress-bar-striped progress-bar-animated ${
                percentage >= 80 ? 'bg-success' :
                percentage >= 60 ? 'bg-primary' :
                percentage >= 40 ? 'bg-warning' : 'bg-danger'
            }`;
        }

        if (progressText) progressText.textContent = `${percentage}%`;
        if (topicsCount) topicsCount.textContent = `${completedTopics}/${this.chapters[chapterId].totalTopics}`;
        if (quizCounter) quizCounter.textContent = quizCount;

        // Save to storage
        const progress = {
            percentage,
            completedTopics,
            quizCount,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem(`progress_${chapterId}`, JSON.stringify(progress));

        // Update overall progress
        this.updateOverallProgress();
    },

    // Mark a random topic as complete
    markTopicComplete() {
        const chapterIds = Object.keys(this.chapters);
        const randomChapter = chapterIds[Math.floor(Math.random() * chapterIds.length)];
        const chapter = this.chapters[randomChapter];
        
        // Get current progress
        const stored = JSON.parse(localStorage.getItem(`progress_${randomChapter}`) || '{"completedTopics":0,"quizCount":0}');
        
        // Update progress
        const newTopicsCompleted = Math.min(stored.completedTopics + 1, chapter.totalTopics);
        const newPercentage = Math.round((newTopicsCompleted / chapter.totalTopics) * 100);
        
        this.updateChapterProgress(
            randomChapter,
            newPercentage,
            newTopicsCompleted,
            stored.quizCount
        );

        // Show notification
        const remainingTopics = chapter.totalTopics - newTopicsCompleted;
        if (newPercentage === 100) {
            showToast(`🏆 Congratulations! You've mastered ${chapter.name}!`, 'success');
        } else {
            showToast(`✅ Topic completed! ${remainingTopics} topics remaining in ${chapter.name}`, 'success');
        }

        // Update last updated time
        document.getElementById('lastUpdated').textContent = 'Just now';
    },

    // Update progress for all chapters
    refreshProgress() {
        Object.keys(this.chapters).forEach(chapterId => {
            const stored = JSON.parse(localStorage.getItem(`progress_${chapterId}`) || '{"percentage":0,"completedTopics":0,"quizCount":0}');
            
            // For demo: Add some random progress if none exists
            if (stored.percentage === 0) {
                const randomProgress = Math.floor(Math.random() * 40) + 10; // 10-50%
                const totalTopics = this.chapters[chapterId].totalTopics;
                const completedTopics = Math.floor((randomProgress / 100) * totalTopics);
                const randomQuizzes = Math.floor(Math.random() * 3) + 1;
                
                this.updateChapterProgress(
                    chapterId,
                    randomProgress,
                    completedTopics,
                    randomQuizzes
                );
            } else {
                this.updateChapterProgress(
                    chapterId,
                    stored.percentage,
                    stored.completedTopics,
                    stored.quizCount
                );
            }
        });

        document.getElementById('lastUpdated').textContent = 'Just now';
    },

    // Calculate and update overall progress
    updateOverallProgress() {
        let totalPercentage = 0;
        let totalChapters = Object.keys(this.chapters).length;
        
        Object.keys(this.chapters).forEach(chapterId => {
            const stored = JSON.parse(localStorage.getItem(`progress_${chapterId}`) || '{"percentage":0}');
            totalPercentage += stored.percentage;
        });
        
        const overallPercentage = Math.round(totalPercentage / totalChapters);
        
        // Update overall progress badge
        const overallBadge = document.getElementById('overallProgress');
        if (overallBadge) {
            overallBadge.textContent = `${overallPercentage}%`;
            overallBadge.className = `badge ${
                overallPercentage >= 80 ? 'bg-success' :
                overallPercentage >= 60 ? 'bg-primary' :
                overallPercentage >= 40 ? 'bg-warning' : 'bg-danger'
            }`;
        }
        
        // Update total progress bar
        const totalBar = document.getElementById('totalProgressBar');
        if (totalBar) {
            totalBar.style.width = `${overallPercentage}%`;
        }
    },

    // Initialize progress tracking
    init() {
        // Load and display saved progress
        this.refreshProgress();
        
        // Add event listeners
        document.querySelector('button[onclick="markTopicComplete()"]')
            ?.addEventListener('click', () => this.markTopicComplete());
        
        document.querySelector('button[onclick="updateProgress()"]')
            ?.addEventListener('click', () => this.refreshProgress());
    }
};

// Initialize when the document is ready
document.addEventListener('DOMContentLoaded', () => {
    PhysicsProgress.init();
});
