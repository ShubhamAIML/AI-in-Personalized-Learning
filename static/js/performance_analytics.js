// Performance Analytics
const PerformanceAnalytics = {
    init() {
        if (window.quizPerformanceData && window.quizPerformanceData.length > 0) {
            this.initCharts();
        }
    },

    initCharts() {
        this.initProgressChart();
        this.initTopicDistributionChart();
    },

    getTopicColor(topic) {
        if (topic.includes('Light')) return '#ffc107';
        if (topic.includes('Electric')) return '#007bff';
        if (topic.includes('Magnetic')) return '#dc3545';
        return '#17a2b8';
    },

    initProgressChart() {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;

        const performanceData = this.getPerformanceData();
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: performanceData.labels,
                datasets: [{
                    label: 'Performance Score',
                    data: performanceData.scores,
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#007bff',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        titleFont: {
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13
                        },
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `Score: ${context.raw}%`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(0,0,0,0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            callback: value => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    },

    initTopicDistributionChart() {
        const ctx = document.getElementById('topicChart');
        if (!ctx) return;

        const topicData = this.getTopicData();
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: topicData.labels,
                datasets: [{
                    data: topicData.attempts,
                    backgroundColor: topicData.colors,
                    borderColor: 'white',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            boxWidth: 12,
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        titleFont: {
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13
                        },
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw} attempts`;
                            }
                        }
                    }
                }
            }
        });
    },

    getPerformanceData() {
        const data = window.quizPerformanceData || [];
        return {
            labels: data.map(item => item.topic),
            scores: data.map(item => item.score)
        };
    },

    getTopicData() {
        const data = window.quizPerformanceData || [];
        return {
            labels: data.map(item => item.topic),
            attempts: data.map(item => item.attempts),
            colors: data.map(item => this.getTopicColor(item.topic))
        };
    }
};

// Initialize when document is ready and data is available
document.addEventListener('DOMContentLoaded', () => {
    PerformanceAnalytics.init();
});
