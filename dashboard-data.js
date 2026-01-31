// Dashboard Dynamic Data Configuration
// Remove this file's data and connect to your backend API

const dashboardData = {
    user: {
        name: "User", // Replace with actual user name from auth
        avatar: "U", // First letter of username
        rank: "#0",
        points: 0
    },

    streak: {
        current: 0,
        longest: 0,
        thisMonth: 0,
        total: 0,
        consistency: 0
    },

    progress: {
        weeklyStudyHours: 0,
        coursesInProgress: 0,
        coursesCompleted: 0,
        labsCompleted: 0,
        achievements: 0
    },

    currentCourse: {
        title: "No active course",
        description: "Start a course to begin your journey",
        progress: 0,
        level: "beginner",
        status: "not-started",
        lessons: {
            completed: 0,
            total: 0
        }
    },

    courses: [],
    labs: [],
    activities: [],
    recommendations: [],
    leaderboard: [],
    skills: {
        webSecurity: 0,
        networkSecurity: 0,
        cryptography: 0,
        osint: 0,
        forensics: 0,
        malware: 0
    }
};

// Function to update dashboard with real data
function updateDashboard(data) {
    // Update welcome message
    document.querySelector('.welcome-section h2 .gradient-text').textContent = data.user.name;

    // Update streak
    if (data.streak.current > 0) {
        document.querySelector('.streak-number').textContent = `${data.streak.current} Days`;
        document.querySelectorAll('.streak-stat-number')[0].textContent = `${data.streak.longest} Days`;
        document.querySelectorAll('.streak-stat-number')[1].textContent = `${data.streak.thisMonth}/30`;
        document.querySelectorAll('.streak-stat-number')[2].textContent = `${data.streak.consistency}%`;
    }

    // Update current course
    if (data.currentCourse.title !== "No active course") {
        document.querySelector('.current-learning-card h4').textContent = data.currentCourse.title;
        document.querySelector('.current-learning-card p').textContent = data.currentCourse.description;
        document.querySelector('.progress-bar').style.width = `${data.currentCourse.progress}%`;
        document.querySelector('.progress-text').textContent =
            `${data.currentCourse.progress}% • ${data.currentCourse.lessons.completed}/${data.currentCourse.lessons.total} lessons`;
    }

    // Update rank and points
    if (data.user.rank) {
        document.querySelector('.rank-number').textContent = data.user.rank;
        document.querySelector('.points-number').textContent = `${data.user.points} XP`;
    }

    // Update courses list
    if (data.courses && data.courses.length > 0) {
        renderCourses(data.courses);
    }

    // Update labs list
    if (data.labs && data.labs.length > 0) {
        renderLabs(data.labs);
    }

    // Update activity feed
    if (data.activities && data.activities.length > 0) {
        renderActivities(data.activities);
    }

    // Update recommendations
    if (data.recommendations && data.recommendations.length > 0) {
        renderRecommendations(data.recommendations);
    }

    // Update leaderboard
    if (data.leaderboard && data.leaderboard.length > 0) {
        renderLeaderboard(data.leaderboard);
    }

    // Update skills radar chart
    if (data.skills) {
        updateSkillsChart(data.skills);
    }
}

// Render functions (implement based on your needs)
function renderCourses(courses) {
    // Implement course cards rendering
}

function renderLabs(labs) {
    // Implement lab cards rendering
}

function renderActivities(activities) {
    // Implement activity feed rendering
}

function renderRecommendations(recommendations) {
    // Implement recommendations rendering
}

function renderLeaderboard(leaderboard) {
    // Implement leaderboard rendering
}

function updateSkillsChart(skills) {
    // Update radar chart with skills data
}

// Example: Fetch data from API
async function loadDashboardData() {
    try {
        // Replace with your actual API endpoint
        // const response = await fetch('/api/dashboard/user-data');
        // const data = await response.json();
        // updateDashboard(data);

        // For now, using default empty data
        updateDashboard(dashboardData);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Show error message to user
    }
}

// Load data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dashboardData, updateDashboard };
}
