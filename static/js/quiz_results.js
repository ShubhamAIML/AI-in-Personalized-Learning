document.addEventListener('DOMContentLoaded', function() {
    // Initialize score circle
    const scoreElement = document.getElementById('score-value');
    if (scoreElement) {
        const score = parseFloat(scoreElement.textContent);
        const scoreCircle = document.querySelector('.score-circle');
        if (scoreCircle && !isNaN(score)) {
            const degrees = (score / 100) * 360;
            scoreCircle.style.background = `conic-gradient(var(--bs-success) ${degrees}deg, #e9ecef ${degrees}deg)`;
        }
    }

    // Initialize explanation buttons
    document.querySelectorAll('[data-question-index]').forEach(button => {
        button.addEventListener('click', function() {
            const questionIndex = this.getAttribute('data-question-index');
            showDetailedExplanation(questionIndex);
        });
    });
});

function showDetailedExplanation(questionIndex) {
    const modal = new bootstrap.Modal(document.getElementById('explanationModal'));
    const contentDiv = document.getElementById('detailedExplanationContent');
    
    // Show loading state
    contentDiv.innerHTML = `
        <div class="text-center py-4">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-2">Generating detailed explanation...</p>
        </div>
    `;
    
    modal.show();
    
    // Fetch detailed explanation
    fetch(`/get_detailed_explanation/${questionIndex}`)
        .then(response => response.json())
        .then(data => {
            contentDiv.innerHTML = `
                <div class="detailed-explanation">
                    ${data.explanation}
                </div>
            `;
        })
        .catch(error => {
            contentDiv.innerHTML = `
                <div class="alert alert-danger">
                    Failed to load detailed explanation. Please try again.
                </div>
            `;
        });
}
